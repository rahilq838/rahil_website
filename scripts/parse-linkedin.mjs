// One-shot parser for a saved LinkedIn profile HTML file.
// Reads the HTML, extracts structured data, writes JSON to stdout.

import { readFileSync } from "node:fs";
import { argv } from "node:process";
import { load } from "cheerio";

const file = argv[2];
if (!file) {
  console.error("usage: node parse-linkedin.mjs <path-to-html>");
  process.exit(1);
}

const html = readFileSync(file, "utf8");
const $ = load(html);

// Helper: collapse whitespace
const clean = (s) => (s || "").replace(/\s+/g, " ").trim();

// Helper: extract "visible" text from LinkedIn's aria-hidden pattern.
// LinkedIn renders text twice — once visible (aria-hidden="true") and once
// for screen readers (visually-hidden). We want the visible copy.
const visibleText = ($el) => {
  const aria = $el.find('[aria-hidden="true"]').first();
  if (aria.length) return clean(aria.text());
  return clean($el.text());
};

// Page title is the most reliable name source
const titleMatch = $("title").text().match(/^\(?\d*\)?\s*(.+?)\s*[|–-]\s*LinkedIn/i);
const titleName = titleMatch ? titleMatch[1].replace(/\s*\|\s*LinkedIn.*$/i, "").trim() : "";

// Top card — name, headline, location
const topCard = $('[class*="top-card"], [class*="pv-text-details"], section').first();

// Name: prefer <h1>
const name = clean($("h1").first().text()) || titleName;

// Headline: usually a div right after the name with class containing "text-body-medium" or similar
// Try a few selectors
let headline =
  clean($('div.text-body-medium').first().text()) ||
  clean($('[data-test-id*="headline"]').first().text()) ||
  "";

// Location: usually a span with text-body-small near the name
let location =
  clean($('span.text-body-small').filter((_, el) => {
    const t = clean($(el).text());
    return t.length < 80 && /,/.test(t) && !/connection|follower/i.test(t);
  }).first().text()) || "";

// Sections — LinkedIn uses <section> with id-bearing anchor inside (id="about", id="experience", ...)
const sectionByAnchor = (id) => {
  const anchor = $(`#${id}`).first();
  if (!anchor.length) return null;
  return anchor.closest("section");
};

// ABOUT
let about = "";
const aboutSection = sectionByAnchor("about");
if (aboutSection) {
  // The about text is usually in a div with class containing "inline-show-more-text" or "display-flex full-width"
  const aboutText =
    aboutSection.find('[class*="inline-show-more-text"]').first().text() ||
    aboutSection.find("span[aria-hidden='true']").first().text() ||
    aboutSection.find("div").last().text();
  about = clean(aboutText);
}

// EXPERIENCE
const experience = [];
const expSection = sectionByAnchor("experience");
if (expSection) {
  // Each experience entry is an <li> with nested content
  expSection.find("li").each((_, li) => {
    const $li = $(li);
    // Skip nested li (e.g., bullet lists inside descriptions)
    if ($li.parents("li").length > 0) return;

    // Role title
    const role = visibleText($li.find('div[class*="t-bold"]').first()) ||
                 visibleText($li.find("span.t-bold").first());
    if (!role) return;

    // Company name + employment type
    const companyLine = visibleText($li.find('span.t-14.t-normal').first());
    // Dates + location are usually in t-14 t-normal t-black--light
    const dateLine = visibleText($li.find('span.t-14.t-normal.t-black--light').first());
    const locationLine = visibleText($li.find('span.t-14.t-normal.t-black--light').eq(1));

    // Description bullets (the show-more inline text)
    const descNode = $li.find('[class*="inline-show-more-text"]').first();
    const description = clean(descNode.text());

    experience.push({
      role: clean(role),
      company: clean(companyLine),
      dates: clean(dateLine),
      location: clean(locationLine),
      description,
    });
  });
}

// EDUCATION
const education = [];
const eduSection = sectionByAnchor("education");
if (eduSection) {
  eduSection.find("li").each((_, li) => {
    const $li = $(li);
    if ($li.parents("li").length > 0) return;
    const school = visibleText($li.find('div[class*="t-bold"]').first()) ||
                   visibleText($li.find("span.t-bold").first());
    if (!school) return;
    const degree = visibleText($li.find('span.t-14.t-normal').first());
    const dates = visibleText($li.find('span.t-14.t-normal.t-black--light').first());
    education.push({
      school: clean(school),
      degree: clean(degree),
      dates: clean(dates),
    });
  });
}

// SKILLS
const skills = [];
const skillsSection = sectionByAnchor("skills");
if (skillsSection) {
  skillsSection.find('div[class*="t-bold"], span.t-bold').each((_, el) => {
    const t = visibleText($(el));
    if (t && t.length < 80 && !skills.includes(t)) skills.push(t);
  });
}

// CERTIFICATIONS
const certifications = [];
const certSection = sectionByAnchor("licenses_and_certifications") || sectionByAnchor("certifications");
if (certSection) {
  certSection.find("li").each((_, li) => {
    const $li = $(li);
    if ($li.parents("li").length > 0) return;
    const name = visibleText($li.find('div[class*="t-bold"]').first()) ||
                 visibleText($li.find("span.t-bold").first());
    if (!name) return;
    const issuer = visibleText($li.find('span.t-14.t-normal').first());
    const date = visibleText($li.find('span.t-14.t-normal.t-black--light').first());
    certifications.push({
      name: clean(name),
      issuer: clean(issuer),
      date: clean(date),
    });
  });
}

// PROJECTS
const projects = [];
const projectsSection = sectionByAnchor("projects");
if (projectsSection) {
  projectsSection.find("li").each((_, li) => {
    const $li = $(li);
    if ($li.parents("li").length > 0) return;
    const projName = visibleText($li.find('div[class*="t-bold"]').first()) ||
                     visibleText($li.find("span.t-bold").first());
    if (!projName) return;
    const dates = visibleText($li.find('span.t-14.t-normal').first());
    const description = clean($li.find('[class*="inline-show-more-text"]').first().text());
    projects.push({
      name: clean(projName),
      dates: clean(dates),
      description,
    });
  });
}

const out = {
  name,
  headline,
  location,
  about,
  experience,
  education,
  skills,
  certifications,
  projects,
};

console.log(JSON.stringify(out, null, 2));
