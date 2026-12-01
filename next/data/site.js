/*
  BusyBee site settings and tool list.
  Edit this file when a tool changes status or gains Revit support.

  status: "stable"        works reliably, safe for project work
          "beta"          works, but check the results and report anything odd
          "experimental"  try it on a copy of the model first

  since:  the build that added the tool. Leave it out for tools the team already has.
          While it's newer than the newest team release (data/releases.js), the tool is
          hidden on the team copy of the site and marked "Not released" on the next copy.
*/
window.BB = window.BB || {};

BB.site = {
  // Shown in the footer. Change it if the site moves.
  repoNote: "BusyBee is an internal Revit add-in. Questions and bug reports go to Sascha.",
  contactName: "Sascha",
  logFolder: "%LOCALAPPDATA%\\BusyBee\\logs",
  // "Problem with this page?" in the footer. With an address here it also offers a prefilled email;
  // without one, people copy the note and send it in Teams. Add a backup contact by listing both names.
  feedbackEmail: "",
  feedbackContact: { en: "Sascha", de: "Sascha" }
};

BB.tools = [
  // Basics: the BusyBee tab, the panel and project setups
  { slug: "project-workspace",    group: "basics",     status: "stable", revit: ["2025", "2026"], shot: "pane.webp" },
  // Automation
  { slug: "parameter-automation", group: "automation", status: "beta",   revit: ["2025", "2026"], shot: "param-automation.webp", since: "1.92.0" },
  { slug: "room-list",            group: "automation", status: "beta",   revit: ["2025", "2026"], shot: "room-list.webp", since: "1.87.0" },
  { slug: "color-by-parameter",   group: "automation", status: "stable", revit: ["2025", "2026"], shot: "color-by-param.webp" },
  { slug: "schedules-excel",      group: "automation", status: "beta",   revit: ["2025", "2026"], shot: "schedules-excel.webp" },
  { slug: "batch-export",         group: "automation", status: "beta",   revit: ["2025", "2026"], shot: "batch-export.webp" },
  { slug: "tag-tools",            group: "automation", status: "beta",   revit: ["2025", "2026"], shot: "tag-tools.webp" },
  { slug: "space-sync",           group: "automation", status: "beta",   revit: ["2025", "2026"], shot: "space-sync.webp" },
  { slug: "parameter-manager",    group: "automation", status: "beta",   revit: ["2025", "2026"], shot: "parameter-manager.webp" },
  { slug: "view-templates",       group: "automation", status: "beta",   revit: ["2025", "2026"], shot: "view-templates.webp" },
  { slug: "material-manager",     group: "automation", status: "beta",   revit: ["2025", "2026"], shot: "material-manager.webp", since: "1.70.0" },
  { slug: "views-sheets",         group: "automation", status: "beta",   revit: ["2025", "2026"], shot: "views-sheets.webp", since: "1.74.0" },
  // Audit
  { slug: "model-check",          group: "audit",      status: "beta",   revit: ["2025", "2026"], shot: "model-check.webp", since: "1.91.0" },
  { slug: "clash-detection",      group: "audit",      status: "stable", revit: ["2025", "2026"], shot: "clash.webp" },
  { slug: "model-health",         group: "audit",      status: "beta",   revit: ["2025", "2026"], shot: "health-dashboard.webp" },
  { slug: "bcf-viewer",           group: "audit",      status: "beta",   revit: ["2025", "2026"], shot: "bcf-viewer.webp" },
  { slug: "heat-load-check",      group: "audit",      status: "beta",   revit: ["2025", "2026"], shot: "heat-load.webp", since: "1.69.0" },
  { slug: "delivery-check",       group: "audit",      status: "beta",   revit: ["2025", "2026"], shot: "delivery-check.webp", since: "1.78.0" },
  // Utilities: the panel's bottom buttons, then the one-click small tools
  { slug: "select-by-id",         group: "utility",    status: "stable", revit: ["2025", "2026"], shot: "select-id.webp" },
  { slug: "inspect-categories",   group: "utility",    status: "stable", revit: ["2025", "2026"], shot: "object-categories.webp" },
  { slug: "quick-sections",       group: "utility",    status: "stable", revit: ["2025", "2026"], shot: null },
  { slug: "who-did-that",         group: "utility",    status: "stable", revit: ["2025", "2026"], shot: null },
  { slug: "copy-crop",            group: "utility",    status: "stable", revit: ["2025", "2026"], shot: null },
  { slug: "copy-levels",          group: "utility",    status: "stable", revit: ["2025", "2026"], shot: null },
  { slug: "coloured-tabs",        group: "utility",    status: "stable", revit: ["2025", "2026"], shot: null },
  { slug: "reset-overrides",      group: "utility",    status: "stable", revit: ["2025", "2026"], shot: null },
  { slug: "room-outlines",        group: "utility",    status: "stable", revit: ["2025", "2026"], shot: null },
  // clip: a screen recording in assets/clip; #t= picks the frame the tool card shows
  { slug: "connect-elements",     group: "utility",    status: "beta",   revit: ["2025", "2026"], shot: null, clip: "connect-elements-pipes.mp4#t=22.7" },
  { slug: "connect-all",          group: "utility",    status: "beta",   revit: ["2025", "2026"], shot: null, clip: "connect-elements-flex.mp4#t=4.8" },
  { slug: "open-ends",            group: "utility",    status: "beta",   revit: ["2025", "2026"], shot: null },
  { slug: "why-hidden",           group: "utility",    status: "beta",   revit: ["2025", "2026"], shot: "why-hidden.webp" },
  { slug: "detour",               group: "utility",    status: "beta",   revit: ["2025", "2026"], shot: null, since: "1.67.0" },
  { slug: "transition",           group: "utility",    status: "beta",   revit: ["2025", "2026"], shot: null, since: "1.82.0" },
  { slug: "align-elements",       group: "utility",    status: "beta",   revit: ["2025", "2026"], shot: null, since: "1.73.0" },
  { slug: "scope-boxes",          group: "utility",    status: "beta",   revit: ["2025", "2026"], shot: "scope-boxes.webp", since: "1.75.0" },
  { slug: "combine-systems",      group: "utility",    status: "beta",   revit: ["2025", "2026"], shot: "combine-systems.webp", since: "1.80.0" },
  { slug: "align-3d",             group: "utility",    status: "beta",   revit: ["2025", "2026"], shot: "align-3d.webp", since: "1.85.0" },
  { slug: "wrong-level",          group: "utility",    status: "beta",   revit: ["2025", "2026"], shot: "wrong-level.webp", since: "1.90.0" },
  { slug: "point-clouds",         group: "utility",    status: "beta",   revit: ["2025", "2026"], shot: "point-clouds.webp", since: "1.90.0" },
  // Old tools: hidden in the panel unless About > Show old tools is on. Model Check and Parameter Automation replace them.
  { slug: "parameter-automation-classic", group: "legacy", status: "beta", revit: ["2025", "2026"], shot: "param-rules.webp" },
  { slug: "spatial-parameters",   group: "legacy",     status: "stable", revit: ["2025", "2026"], shot: "spatial-room.webp" },
  { slug: "quality-control",      group: "legacy",     status: "beta",   revit: ["2025", "2026"], shot: "qc-excel.webp" },
  { slug: "loin-check",           group: "legacy",     status: "beta",   revit: ["2025", "2026"], shot: "loin-dashboard.webp" }
];
