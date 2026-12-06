/*
  English text for the BusyBee site.
  [[Label]] shows a BusyBee button or field name. `text` shows code or a path.
*/
window.BB = window.BB || {};
BB.text = BB.text || {};

BB.text.en = {
  ui: {
    skip: "Skip to content",
    nav: { home: "Overview", install: "Install", start: "Quick start", tools: "Tools", issues: "Known issues", changes: "Changelog", roadmap: "Roadmap" },
    theme: { toDark: "Dark mode", toLight: "Light mode" },
    langName: "Deutsch",
    langSwitch: "Auf Deutsch lesen",
    menu: "Menu",
    status: { stable: "Stable", beta: "Beta", experimental: "Experimental" },
    statusHelp: {
      stable: "Works reliably. Safe for project work.",
      beta: "Works, but check the results and report anything odd.",
      experimental: "Try it on a copy of the model first."
    },
    groups: { basics: "Basics", automation: "Parameter and modelling automation", audit: "Audit and quality checks", utility: "Utilities", legacy: "Old tools (hidden by default)" },
    revit: "Revit",
    teamRelease: "Release",
    released: "Released",
    search: "Search the docs",
    searchPlaceholder: "Search tools, buttons, issues…",
    searchEmpty: "No matches. Try a button name such as Approve or a Revit term such as Level.",
    footer: "BusyBee is our internal Revit add-in. Questions and bug reports go to Sascha.",
    updated: "Site updated for",
    toc: "On this page",
    eyebrow: { need: "Before you start", steps: "Step by step", help: "Troubleshooting", files: "Reference", tools: "The toolbox",
      news: "Latest release", next: "On the roadmap", model: "In action", good: "Tips" },
    whenToUse: "When to use it",
    howTo: "Step by step",
    settings: "Options explained",
    tips: "Tips",
    limits: "Known limits",
    allIssues: "All known issues",
    prev: "Previous tool",
    next: "Next tool",
    workaround: "Workaround",
    affects: "Affects",
    planned: "Fix planned",
    seeRoadmap: "on the roadmap",
    builds: "Development builds in this release",
    highlightType: { new: "New", improved: "Improved", fixed: "Fixed" },
    core: "All tools",
    rm: {
      released: "Released",
      ready: "Ready for next release",
      "in-progress": "In development",
      planned: "Planned",
      doneIn: "Done in build",
      inRelease: "In release",
      filterAll: "Everything",
      filterTool: "Tool",
      allTools: "All tools",
      legend: "Each cell is one roadmap item. Filled cells are released, outlined cells are finished but not shared yet, and half-filled cells are being worked on.",
      progress: "released"
    },
    notFound: "That page doesn't exist. Pick a tool from the list.",
    caption: "Screenshot from Revit 2026 with BusyBee set to English. Category names appear in the Revit language. Click to see it full size.",
    close: "Close",
    oldShot: "This screenshot is from version 1.18. The window now has more options, described below.",
    clipCaption: "Short clip from Revit 2026 with the Snowdon Towers sample. The yellow ring marks a click. Click to see it full size.",
    videoCaption: "Screen recording from Revit 2026. Click to see it full size.",
    // Search across the whole site (Ctrl+K)
    find: {
      button: "Search",
      label: "Search the whole site",
      placeholder: "Search tools, buttons, issues, releases…",
      hint: "Type a tool, a button or a Revit term. Both languages are searched.",
      otherLang: "German",
      kinds: { tool: "Tool", option: "Option", issue: "Known issue", install: "Install", start: "Quick start", release: "Release", roadmap: "Roadmap", task: "Task" },
      keys: "to move, Enter to open, Esc to close"
    },
    lost: {
      title: "Page not found",
      lead: "This link points to a page that doesn't exist, or that moved. Search for what you need, or start from one of these.",
      home: "Overview",
      tools: "All tools",
      issues: "Known issues"
    },
    copyLink: "Copy link to this section",
    linkCopied: "Link copied",
    newBadge: "New",
    changedBadge: "Updated",
    // The two copies of the site: the team version at the root, the next version under next/
    edition: {
      next: "Next version",
      nextShort: "Next",
      build: "Build",
      note: "Tools and changes the team doesn't have yet. Try them on a copy of the model.",
      toTeam: "Team version {version}",
      switchLabel: "Site version",
      badge: "Not released",
      badgeTip: "Not in the team's BusyBee yet",
      footerNext: "What's coming next",
      devBuild: "Development build",
      title: "next version"
    },
    updatedIn: "Last updated in",
    history: "Changes to this tool",
    historyLead: "From the release notes, newest first.",
    nextRelease: "In the next release",
    feedback: {
      button: "Problem with this page?",
      title: "Report a problem",
      lead: "Copy this note, fill in the gaps and send it to {contact}. A short screenshot helps.",
      copy: "Copy the note",
      copied: "Copied. Paste it into Teams or an email.",
      email: "Write an email",
      template: "BusyBee problem report\n\nPage: {url}\nBusyBee version (top of the panel): \nRevit version and language: \n\nWhat I did:\n1. \n\nWhat I expected:\n\nWhat happened instead:\n\nToday's log file is in %LOCALAPPDATA%\\BusyBee\\logs"
    }
  },

  // "Which tool do I need?" on the Tools page: start from the job, not the tool name
  finder: {
    eyebrow: "Start from the job",
    title: "Which tool do I need?",
    lead: "Pick what you're trying to do. The tools that help are listed in the order you'd use them.",
    tasks: [
      { id: "coordination", h: "Before a coordination meeting", p: "Clean model, current clashes, issues ready to share.",
        tools: ["model-health", "clash-detection", "bcf-viewer", "model-check"] },
      { id: "handover", h: "Handing a model over", p: "Every element carries the data the client asked for.",
        tools: ["model-check", "parameter-automation", "schedules-excel", "delivery-check"] },
      { id: "parameters", h: "Filling in parameters", p: "Values from rules, rooms, levels or a spreadsheet instead of by hand.",
        tools: ["parameter-automation", "room-list", "schedules-excel", "parameter-manager"] },
      { id: "missing", h: "Something is missing from my view", p: "An element that should show doesn't, or looks wrong.",
        tools: ["why-hidden", "reset-overrides", "point-clouds", "select-by-id", "who-did-that"] },
      { id: "connect", h: "Pipes and ducts don't connect", p: "Small gaps, loose ends and runs that need to go around something.",
        tools: ["open-ends", "connect-elements", "connect-all", "detour"] },
      { id: "messy", h: "The model feels slow or messy", p: "Warnings, unused families, duplicate materials, stray parameters.",
        tools: ["model-health", "wrong-level", "parameter-manager", "material-manager", "view-templates", "scope-boxes"] },
      { id: "drawings", h: "Views, sheets and exports", p: "Set up and name views in bulk, then send them out.",
        tools: ["views-sheets", "quick-sections", "align-3d", "copy-crop", "view-templates", "batch-export"] },
      { id: "glance", h: "Read the model at a glance", p: "Colours and outlines that show what's what.",
        tools: ["color-by-parameter", "room-outlines", "coloured-tabs", "inspect-categories"] }
    ],
    recipesTitle: "Workflow recipes",
    recipesLead: "Tools that work best one after the other.",
    recipes: [
      { id: "weekly", h: "Weekly coordination run", p: "About half an hour, every week before the coordination meeting.",
        steps: [
          { tool: "model-health", p: "Fix the worst warnings first, so the clashes come from real geometry." },
          { tool: "clash-detection", p: "Run your saved clash test. Clashes are marked new, active or resolved since last week." },
          { tool: "clash-detection", p: "Set statuses with keys 1 to 4, export the open clashes as BCF for the other trades, and place openings where they belong." },
          { tool: "model-check", p: "Check names and key parameters before the model goes out." }
        ] },
      { id: "handover", h: "Handover to the client", p: "Before a model leaves the office at the end of a phase.",
        steps: [
          { tool: "model-check", p: "Check the level of information against the client's LOIN and see what's missing." },
          { tool: "parameter-automation", p: "Fill rooms, levels and the rest from your rules, with a preview and the score after writing." },
          { tool: "model-check", p: "Fix what's left type by type, and check the IFC property set file." },
          { tool: "schedules-excel", p: "Hand over the schedules in Excel, or let others fill gaps there and read them back." },
          { tool: "delivery-check", p: "One last check: every light should be green before you send it." }
        ] }
    ]
  },

  home: {
    title: "BusyBee for Revit",
    lead: "Our Revit add-in for clash checks, parameter work and model quality. It lives in a panel next to the Project Browser and runs in Revit 2025 and 2026, in English or German.",
    ctaStart: "Quick start",
    ctaTools: "Browse the tools",
    current: "Current release",
    toolsTitle: "What BusyBee does",
    toolsLead: "Every tool and utility, by job. Open any of them from the BusyBee panel or the ribbon.",
    whatsNew: "New in this release",
    allChanges: "Full changelog",
    next: "Coming next",
    nextLead: "What Sascha is working on, straight from the roadmap.",
    fullRoadmap: "Open the roadmap",
    paneAlt: "The BusyBee panel in Revit with the tool groups expanded",
    paneLabel: "The BusyBee panel",
    shotsLabel: "Screenshots of the tools",
    model: {
      title: "See it in a model",
      lead: "A small example ceiling void with ducts, pipes and a cable tray, and what two of the tools do with it.",
      steps: [
        { h: "The model", p: "Ducts, pipes and trays from every trade, the way they come out of Revit." },
        { p: "Each system gets its own color and a legend, so you can read the model at a glance." },
        { p: "Clashes between trades are found and marked before anything gets built." }
      ],
      legend: ["Supply air", "Exhaust air", "Heating", "Cold water", "Cable tray"],
      clashes: "3 clashes found",
      hint: "Drag to turn",
      label: "Animated 3D example of a ceiling void with building services"
    }
  },

  install: {
    title: "Install and update",
    lead: "BusyBee installs for your own Windows user in about a minute. You don't need admin rights, and one installer covers Revit 2025 and 2026.",
    needTitle: "What you need",
    need: [
      "Windows with Revit 2025 or 2026.",
      "The BusyBee ZIP file, for example `BusyBee-{version}.zip`. Ask Sascha for the current one.",
      "No admin rights. BusyBee installs into your own user folder, so it doesn't affect anyone else on the PC."
    ],
    sections: [
      { id: "install", h: "Install",
        steps: [
          { h: "Close Revit", p: "Close every Revit window. While Revit runs, the installer stops and changes nothing." },
          { h: "Extract the whole ZIP", p: "Right-click the ZIP, choose Extract All, and open the extracted folder. The installer doesn't work from inside the ZIP." },
          { h: "Run the installer", p: "Double-click `Install BusyBee.cmd`. A black window shows what it does and ends with \"BusyBee … is installed for Revit 2025 and 2026\". Press any key to close it." },
          { h: "Start Revit and load BusyBee", p: "Revit asks once whether to load BusyBee, because the add-in isn't signed. Choose [[Always Load]]. Then open the BusyBee tab and click [[BusyBee Manager]]." },
          { h: "Check the version", p: "The version is shown at the top of the BusyBee panel, next to the name, for example v{version}." }
        ] },
      { id: "update", h: "Update to a new version",
        steps: [
          { h: "Close Revit and extract the new ZIP", p: "Use a new folder for each version, so you don't mix old and new files." },
          { h: "Run the installer from the new folder", p: "Double-click `Install BusyBee.cmd`. It replaces the old version; you don't have to uninstall first." },
          { h: "Your settings stay", p: "Your language, the panel layout, saved clash approvals, LOIN mappings and the Select by ID history are kept. They're stored outside the add-in." },
          { h: "Check the version", p: "Start Revit and look at the top of the BusyBee panel. Use the same version as the rest of your project team: settings saved by a newer version can't always be read by an older one." }
        ] },
      { id: "uninstall", h: "Uninstall",
        steps: [
          { h: "Close Revit", p: "The uninstaller also stops and changes nothing while Revit runs." },
          { h: "Run the uninstaller", p: "Double-click `Uninstall BusyBee.cmd` in any extracted BusyBee folder. The BusyBee tab is gone the next time you start Revit." },
          { h: "Remove your settings too, if you want", p: "Your settings and logs are kept, in case you install again. To remove them, delete the two BusyBee folders listed under \"Where BusyBee keeps its files\"." }
        ] }
    ],
    helpTitle: "If something goes wrong",
    help: [
      { q: "The window says \"Please close Revit first\"",
        a: "Revit is still running, sometimes without a visible window. Close it, or end Revit in Task Manager, then run the installer again." },
      { q: "The window says \"Please extract the whole ZIP first\" or \"BusyBee.bundle was not found\"",
        a: "The installer was started from inside the ZIP, or only some files were copied. Extract the whole ZIP and run it from the extracted folder." },
      { q: "Windows shows a warning before the installer runs",
        a: "Windows marks files that came from email or the internet. Make sure the ZIP came from Sascha. If your company settings block the installer, ask Sascha." },
      { q: "The BusyBee tab doesn't appear in Revit",
        a: "BusyBee runs in Revit 2025 and 2026 only. If Revit asked about loading BusyBee and you chose [[Do Not Load]], close Revit, start it again and choose [[Always Load]]. If the tab is still missing, run the installer again and send Sascha a screenshot of the black window." },
      { q: "BusyBee shows an error or does something unexpected",
        a: "Send Sascha a short note on what you did and today's log file from `%LOCALAPPDATA%\\BusyBee\\logs`." }
    ],
    filesTitle: "Where BusyBee keeps its files",
    filesLead: "Paste a path into the address bar of File Explorer to open it.",
    filesHead: ["Folder", "What's in it"],
    files: [
      ["%APPDATA%\\Autodesk\\ApplicationPlugins\\BusyBee.bundle", "The add-in itself, for both Revit versions. Installing replaces it and uninstalling removes it."],
      ["%APPDATA%\\BusyBee", "Your settings: language, panel layout, clash statuses, Model Check sets (in `ModelCheck`), recipes, the room list rules and the Select by ID history."],
      ["%LOCALAPPDATA%\\BusyBee\\logs", "Error logs, one file per day, kept for 14 days. Send today's file with a bug report."]
    ]
  },

  start: {
    title: "Quick start",
    lead: "Your first ten minutes with BusyBee. You need BusyBee installed in Revit 2025 or 2026; if it isn't yet, start with the Install page.",
    steps: [
      { h: "Open the BusyBee panel",
        p: "In Revit, open the BusyBee tab and click [[BusyBee Manager]]. The panel docks next to the Project Browser. You can drag it anywhere, like any Revit panel. Its four tabs, MEP, Parameters, Views and Checks, each hold a few groups for one job, such as Clash or Requirements. Each tool also has its own button on the BusyBee tab, so you can open it without the panel." },
      { h: "Pick your language",
        p: "Click the flag at the bottom right of the panel to switch BusyBee between English and German. It changes straight away and is remembered. Your Revit language doesn't matter: BusyBee works with both." },
      { h: "Open a view that shows what you want to work on",
        p: "Most tools work on the elements visible in the active view. Open a 3D view, plan or section with those elements before you start. Write tools stop and change nothing if the view shows no model elements." },
      { h: "Open a tool and set it up",
        p: "Pick a tab, open a group and click a tool's name to open its window. Click the arrow on the right to read a short description first. To find a tool fast, type part of its name in the search box at the top of the panel, in English or German. Tool windows stay open while you keep working in Revit." },
      { h: "Click Start",
        p: "Every tool has a yellow [[Start]] button at the bottom right. Long runs show a progress window with [[Cancel]]. Every change is one Revit undo step, so Ctrl+Z takes back a whole run." },
      { h: "Save your setup for the project",
        p: "Click [[Save Project]] in the panel to store the settings of all open tools in a folder, for example next to the model. Next time, click [[Open Project]] and pick that folder." }
    ],
    goodToKnow: "Good to know",
    notes: [
      "Click the star next to a tool to add it to Favourites at the top of the panel. Your three most recently used tools are listed below them.",
      "Give any tool a keyboard shortcut: in Revit, open View > User Interface > Keyboard Shortcuts and search for BusyBee.",
      "The sun or moon button at the top of the panel picks a light, dark or Revit-matching theme.",
      "Some big windows, such as Clash Detection and the BCF Viewer, dock into Revit with the ⇥ button.",
      "Revit asks once whether to load BusyBee because the add-in isn't signed. Choose [[Always Load]].",
      "While a tool runs, Revit itself is busy. The progress window still responds, and Cancel takes effect after the current element.",
      "Problems? Send Sascha a short note and today's log file from `%LOCALAPPDATA%\\BusyBee\\logs`."
    ]
  },

  tools: {
    "parameter-automation": {
      name: "Parameter Automation",
      tagline: "Fill parameters from rules that read like sentences, with a preview and the Model Check score before anything is written.",
      summary: "A full-screen tool for filling parameters. A recipe is a list of rules that run from top to bottom. Each rule reads as a sentence, for example \"Fill ALG_Element in the filter sets HVAC_Pipe* with HVAC_Pipe, only where it is empty or invalid\", and is built in four steps: which parameter, which elements, where the value comes from, and what may be overwritten. Values come from a fixed value, a table, another parameter, a formula, the room, the level, the grid, connected elements, a counter or what Revit measures. The preview lists every value with now → new, and the score card shows the Model Check score now and after writing. It replaces the classic Parameter Automation and Spatial Parameters.",
      when: [
        "Fill everything the Model Check finds missing, as far as the model can tell.",
        "Write the room, the storey or the grid position into every element (what Spatial Parameters used to do).",
        "Let fittings take the system and size of the pipes and ducts around them.",
        "Write IFC base quantities (length, width, height, diameter, weight) that the LOIN asks for."
      ],
      steps: [
        "Click [[Parameter Automation]] in the Fill parameters group on the Parameters tab or on the ribbon. Pick a [[Recipe]], the [[Check set]] it fills for and the LPH.",
        "Choose [[Model]], [[View]] or [[Selection]] and click [[Read again]]. The score card shows the Model Check score now and after writing.",
        "Click a rule to edit it, or [[Add rule]]. Step 1 is the parameter (instance or type), step 2 the elements (filter sets, categories, conditions; the editor counts them), step 3 where the value comes from, step 4 what may be overwritten.",
        "Open [[Preview]]: every value with now → new, its status (will be written, already right, no value found, not allowed, conflict on the type, read-only) and why. Untick rows, filter, search, show in Revit or send the preview to Excel.",
        "Click [[Write n values]]. It is one undo step in Revit, and History lists what was written. An open Model Check checks again by itself.",
        "[[Suggestions]] lists rules learned from the model: where most filled elements of a filter set agree, BusyBee suggests a rule for the empty ones. Nothing is applied until you add it."
      ],
      settings: [
        ["Value sources", "Fixed value; table (value of another parameter → value, with wildcards and Rows from the model); other parameter or part of it; formula with tokens such as `{Family}`, `{Level}`, `{RoomNumber}` or `{Grid}`; room or space, also from linked models; level, with ranges such as \"from U02 up to U01, write U02\"; grid position; connected elements; counter; measured."],
        ["Measured", "Length, width, height and diameter in mm, or weight in kg, as Revit measures them on the element. Pipes, ducts, trays and beams along their axis, families from their footprint; the pipe diameter is the outer one; weight is each material's volume × density. [[+ IFC base quantities]] adds a group of five rules for the parameters the LOIN exports."],
        ["What may be overwritten", "Empty and invalid values (the default: empty ones and those the check set doesn't allow), only empty values, or every value."],
        ["Rule groups", "Rules can sit in named groups that fold open and shut; a group's checkbox turns all its rules on or off. Drag rules between groups."],
        ["New values in view", "Colours the elements of the selected rule by the value it would write, before anything is written. Elements that keep their value are grey, those that can't be filled red."],
        ["Recipes", "A standard LOIN fill recipe comes with BusyBee. Make your own, duplicate them, keep them in a team folder, export them, or import the settings of the classic Parameter Automation, Spatial Parameters and Level Mapping."],
        ["From Model Check", "[[Fill automatically…]] on Model Check's Fix screen opens Parameter Automation with a rule for the parameter and filter set of the selected rows."]
      ],
      tips: [
        "A number parameter filled by Measured gets \"1234 mm\", so Revit reads millimetres whatever the project units are.",
        "When new values put elements into filter sets, they bring new checks, so the score can fall after writing. The line under the score says when that happens.",
        "The classic tool is still there: turn on [[Show old tools]] in About BusyBee."
      ],
      issues: [],
      shots: [{ src: "param-automation.webp", alt: "Parameter Automation: a recipe of rules on the left, the rule editor in the middle and the Model Check score now and after writing on the right" }]
    },

    "parameter-automation-classic": {
      name: "Parameter Automation (classic)",
      tagline: "Fill parameters with IF and ELIF rules or formulas, and check every change before it's written.",
      summary: "Read a source parameter, check it against one or more conditions and write a value to a target parameter. The value can be fixed text or a formula such as `{Level}-{Mark}`. Rules are organised in category groups, so one setup can cover ducts, pipes and fittings at once. Before anything is written, a preview lists every change.",
      when: [
        "Fill Comments, Mark or a project parameter from another parameter, such as Level or System Name.",
        "Build values from other parameters, for example door numbers as `{Level}-{Mark}`.",
        "Translate codes into readable values, for example SA_F → Supply air.",
        "Fill only the empty values on a model someone else started."
      ],
      steps: [
        "Open a view that shows the elements you want to update.",
        "Pick a category in [[Category]] and click [[+ New Category Group]]. Use [[+ Add Category]] to put more categories in the same group.",
        "Click [[+ Add Parameter Map]]. Choose the [[Source Parameter]] to read and the [[Target Parameter]] to write.",
        "Under [[Conditional Rules]], pick an operator such as [[equals]] or [[contains]], type the value to look for, and type the value to write after the arrow. The value to write can contain `{Parameter}` formulas.",
        "Click [[+ Add Condition]] for more cases. They're checked from top to bottom as ELIF, and the first match wins.",
        "Click [[Start]]. Nothing is written yet: a preview lists every element whose value would change, with its value now and after writing. Double-click a row to select and zoom to the element.",
        "Click [[Write changes]] to write them, or close the preview to leave the model untouched. A summary shows what was changed, and one Ctrl+Z undoes the whole run."
      ],
      settings: [
        ["Operators", "equals, does not equal, greater or less than (with or equal), contains, starts with, ends with and their opposites, has value, has no value. Greater and less than compare numbers, also when Revit shows units."],
        ["Formulas", "`{Level}-{Mark}` gives every element its own value, such as L1-101. Any parameter of the element or its type works, with the name Revit shows. `{Level}` also works in German Revit and `{Ebene}` in English Revit. Write `{{` or `}}` for a brace. An element that lacks a parameter in the formula shows as Can't write in the preview and is left alone."],
        ["Numbers and units", "Values are read the way the Properties palette reads them: 2500 uses the project unit, and 2500 mm, 2,5 m or 8' 2\" use the unit you typed. A unit that doesn't fit, such as kg on a length, shows as Can't write. Yes/No parameters accept Yes, No, Ja and Nein."],
        ["Type parameters", "Written once per type. If the instances of one type would need different values, for example doors of one type on two levels, the type is left unchanged and shown as Type skipped."],
        ["Show values that stay the same", "In the preview. Values that wouldn't change are hidden unless you tick it."],
        ["Only write empty parameters", "In the settings (gear icon). Skips elements whose target already has a value. Works for type parameters too."],
        ["Save Config / Load Config", "Store the rules as a file, for reuse in another project."]
      ],
      tips: [
        "The old tool, hidden by default since 1.98.2: switch on [[Show old tools]] in About BusyBee to see it. New setups belong in the new Parameter Automation, which can import this tool's settings.",
        "Copy a category group with the copy icon to start a similar rule set.",
        "The write uses the rules as they were when you clicked Start, so editing them while the preview is open doesn't change what gets written.",
        "Hover over a value box for a short help text on formulas.",
        "To change many values by hand instead, click [[Excel…]] in the footer: it opens the Parameters tab of Schedules in Excel."
      ],
      issues: ["type-param-writes", "english-messages", "reports-english"],
      shots: [
        { src: "param-rules.webp", alt: "Parameter Automation writes System Type to Comments: IF Supply Air gives SA-{Level}, ELIF Return Air gives RA-{Level}" },
        { src: "param-preview.webp", alt: "The preview lists every duct with the value the rule will write, such as SA-L3 and RA-L3" }
      ]
    },

    "spatial-parameters": {
      name: "Spatial Parameters",
      tagline: "Write the room, the grid position or the level range into each element.",
      summary: "One window with three tabs. Room Mapping finds the room or space each element sits in and writes its number and name, also from rooms in linked models. Grid Mapping finds the nearest grid lines or intersection and writes them as text, such as C-4. Level Mapping writes a value of your choice for each range between two levels. Before anything is written, a preview shows every old and new value.",
      when: [
        "Add room numbers to doors, furniture, fixtures or MEP terminals for schedules.",
        "Give structural or MEP elements a grid reference.",
        "Tag elements with a storey or zone name, or split a tall shaft or riser into level-based sections."
      ],
      steps: [
        "Tick the categories under [[Target Categories]]. They stay ticked when you switch tabs.",
        "For rooms: open [[Room Mapping]], choose a [[Parameter Format]] and the target parameter or parameters, and the [[Reference Point Mode]]: Center, Bottom or Top of the element.",
        "For grids: open [[Grid Mapping]], choose the target parameter and a [[Matching Mode]]. For grid intersections, set the format, for example `[X-Grid]-[Y-Grid]`.",
        "For levels: open [[Level Mapping]], choose the [[Target Parameter]] and a [[Spatial Matching Mode]]. Click [[+ Add Range]] for each range and set the two levels and the [[Parameter Value]]. Ranges higher in the list win when ranges overlap; drag them or use the arrows to order them.",
        "Click [[Start]]. The preview lists every value that would change, old and new. Click [[Write]] to write them, or close the preview to change nothing.",
        "On Level Mapping, [[Color by Value]] colours the result in the view."
      ],
      settings: [
        ["Parameter Format", "Number and name in one parameter, number only, name only, or number and name in two separate parameters."],
        ["Grid Intersection", "Writes the nearest crossing of two grid lines, using the format you set."],
        ["Nearest Grid Line", "Writes the closest single grid line."],
        ["Nearest Grid Line Left and Down", "Writes the next grid line to the left and below, the way grid fields are often named."],
        ["Centroid / Bottom / Top", "Level Mapping: the element's centre, lowest or highest point decides the range."],
        ["Fully Contained / Intersects", "Level Mapping: the element must sit completely inside the range, or any overlap counts."],
        ["Only write empty parameters", "In the settings (gear icon), for all three tabs."],
        ["Save / Load Config", "One file holds all three tabs, the ticked categories and the open tab. Older files of Spatial Parameters or of the former Level Mapping window still load."]
      ],
      tips: [
        "An old tool, hidden by default since 1.98.2: switch on [[Show old tools]] in About BusyBee to see it. Parameter Automation now writes rooms, levels and grid positions and can import these settings.",
        "Pipe and duct insulation gets the same value as its pipe or duct, if it has a parameter of that name.",
        "If an element's centre isn't in a room, BusyBee also tries its ends, its connectors and small offsets before giving up.",
        "Rooms are found in the phase of the element.",
        "If an element is in no room or space of the open model, BusyBee looks in every loaded link, using the link phase with the same name as the view's. So an MEP model can write the architect's room numbers. The summary says how many came from links.",
        "Levels use project elevation, so a raised Project Base Point gives correct results. Use Fully Contained to find elements that cross a level: they get no value.",
        "Type parameters are written once per type. If its instances need different values, the type is left unchanged and named in the result.",
        "Level Mapping used to be a window and a button of its own; since 1.38 it is the third tab here."
      ],
      issues: ["spatial-linked-rooms", "type-param-writes"],
      shots: [
        { src: "spatial-room.webp", alt: "Spatial Parameters on the Room Mapping tab" },
        { src: "spatial-grid.webp", alt: "Spatial Parameters on the Grid Mapping tab with the [X-Grid]-[Y-Grid] format" },
        { src: "level-mapping.webp", alt: "Level Mapping with three elevation ranges that write Garage, Retail and Lobby to Comments" }
      ]
    },

    "color-by-parameter": {
      name: "Color by Parameter",
      tagline: "Colour the selection or the whole view by a parameter, with the legend in the same window.",
      summary: "Gives every value of one parameter its own colour in the active view, for the selected elements or for everything the view shows. Numbers can be grouped into ranges and run from blue (low) to red (high). The legend sits in the same window: it lists every value with its count, selects and isolates by value, and lets you pick your own colours. Save a colouring as a preset, or turn the legend into Revit view filters that stay in the project.",
      when: [
        "See at a glance which elements share a system, a phase or a fire rating.",
        "Spot gaps: empty values and elements without the parameter get their own row.",
        "Show velocity, size or area bands with ranges.",
        "Keep a colouring in the project for drawings and colleagues, as view filters."
      ],
      steps: [
        "Under [[Color]], choose [[Selection]] or [[Whole view]]. The window reads the selection or the view when it opens; [[↻]] reads it again. For the whole view, tick categories to narrow it down.",
        "Choose a [[Parameter]]. Tick [[Show all parameters (unshared)]] to see more than the common ones.",
        "For a number parameter, choose [[One color per value]] or [[Ranges]]: a number of equal steps, or [[Own limits]] such as `2,5; 5; 10` in the units Revit shows.",
        "Click [[Color]]. The settings fold into one line and the legend fills the window. Click the line ([[Change]]) to change them.",
        "In the legend, click rows to select their elements (Ctrl or Shift for several) and use [[Isolate]] or [[Deisolate]]. Click a swatch to give a value your own colour.",
        "To keep the colouring, type a name under [[Preset]] and click [[Save]], or click [[Create view filters]].",
        "Click [[Reset]] to give the elements the look they had before."
      ],
      settings: [
        ["Colours", "Text values get clearly different colours, and the same value gets the same colour next time. Numbers run from blue to red. A colour you pick yourself is marked ✎; [[Automatic color]] sets it back."],
        ["Legend order", "Low to high or A to Z, then (empty), then (no such parameter) for elements that don't have it."],
        ["Preset", "Keeps the parameter, the grouping and every colour under a name. Pick it later to colour the current scope the same way. The same name replaces the old preset."],
        ["Create view filters", "Makes a Revit view filter for each legend row, with its colour, and adds them to the view. They are named `BusyBee - <parameter> - <value>`, follow later changes of the values and can be edited in Visibility/Graphics → Filters. Running it again updates them."],
        ["Reset", "Restores each element's previous colours, including ones you set by hand. After a Revit restart BusyBee has no record and asks before clearing the view."]
      ],
      tips: [
        "If the view has a view template that controls filters, add the filters to the template instead, or untick Filters there.",
        "Some categories can't be filtered by every parameter. Those elements keep their element colour, and BusyBee says how many.",
        "The Level Mapping tab of Spatial Parameters has a Color by Value button that opens this window with its legend."
      ],
      issues: ["color-repeat"],
      shots: [
        { src: "color-by-param.webp", alt: "Ducts and air terminals on L3 coloured by System Type, with the legend in the window" },
        { src: "color-by-param-clip.webp", clip: true, alt: "Picking a parameter colours the view at once; Reset gives the elements their normal look back" }
      ]
    },

    "clash-detection": {
      name: "Clash Detection",
      tagline: "Find hard clashes and clearance problems, track them between runs, export BCF and cut openings.",
      summary: "Checks one set of categories against another: inside the main model, against one linked model, against all links at once, or one link against another. It ignores the usual false positives: connected duct and pipe runs, insulation, hosted inserts, nested families and joined geometry. You can save the setup as a named test, see which clashes are new or resolved since the last run, give each clash a status (Open, In Progress, Resolved, Closed), export them as BCF or CSV, and cut openings where ducts and pipes pass walls and floors. Linked or imported 3D DWGs can be checked too, and the window can dock into Revit like a panel.",
      when: [
        "Check ducts and pipes against slabs and walls before a coordination meeting.",
        "Check the HVAC link against the structural link without opening either model.",
        "Find tight spots with a clearance check, for example 50 mm around cable trays.",
        "See what changed since last week's run, and hand the open clashes to BIMcollab, Solibri, Navisworks or Revizto as BCF.",
        "Cut the openings for the engineer's linked ducts in your architecture model."
      ],
      steps: [
        "To reuse a saved setup, pick it in [[Test]] at the top left. Otherwise set up the check as below.",
        "Under [[1. Primary Categories In]], choose where the primary elements come from, [[Main Model]] or one link, and tick their categories, for example Ducts and Duct Fittings.",
        "Under [[2. Clashing Categories In]], choose the model to check against: [[Main Model]], one link or [[All Linked Models]]. Then tick the categories, for example Floors and Walls. Linked or imported 3D DWGs are listed as their own models, \"DWG: name\".",
        "Under [[3. Clash Mode & Tolerance]], pick [[Hard Clash]] or [[Clearance (Soft)]] and set the distance in mm.",
        "Click [[Start]]. The status bar shows how many clashes are new, still there and resolved since the last run with the same settings, and how long the run took.",
        "Click a result to see both elements. Use [[Zoom 3D]], [[Isolate Elements]], [[3D Bounding Box]] or [[Color Elements]] to look at it. New clashes have a blue NEW badge, and [[Filter]] → [[New only]] shows just those.",
        "Click [[Show in view]] to put a red triangle at every listed clash in the view. Click a triangle to jump to that clash in the list. The triangles follow you into other plans, sections and 3D views until you click [[Hide markers]].",
        "Give clashes a status with the status button, or press 1 to 4 in the list: Open, In Progress, Resolved, Closed. Space closes a clash or opens it again. Add a note if it helps. [[Filter]] → [[Hide done]] takes resolved and closed clashes out of the list.",
        "Share the result with [[Export BCF]] or [[Export CSV]], or keep it with [[File]] → [[Save clashes]]. To keep the setup for next time, type a name in [[Test]] and click Save.",
        "To cut openings, filter the list to the clashes you want and click [[Place Openings]]."
      ],
      settings: [
        ["The clash list", "Each row shows a status dot (amber open, blue in progress, honey resolved, green closed), a short category tag, the type name, the element ID and how deep the clash goes: red from 50 mm, amber from 10 mm. Sort it by depth, name or ID. Hover a row for its full family and type."],
        ["Hard Clash", "Elements overlap by at least the tolerance."],
        ["Clearance (Soft)", "Elements come closer than the distance, even without touching."],
        ["All Linked Models", "In the clashing model list. Checks the primary elements against every loaded link in one run. The lists include categories that only a link has."],
        ["Test", "Named sets of categories, models, mode, tolerance and scope, saved next to the model in `<Model>.BusyBeeClashTests.json`, so the whole team sees the same tests. They work in English and German Revit."],
        ["NEW, still there, resolved", "Each run is compared with the previous run that used the same settings in the same view. The N resolved link lists the clashes that are gone. Cancelled runs and runs on selected elements only aren't compared."],
        ["Export BCF", "Writes the clashes the list shows as a BCF 2.1 file, one topic per clash with a camera view and both elements. Search, the category filter, Hide done and New only decide what goes in. Each clash's status becomes its BCF status, and exporting again updates the same topics instead of adding copies. Open the file in the [[BCF Viewer]] to check it."],
        ["Snapshots in BCF export", "In the settings (gear icon), off by default. Gives every clash in the BCF a close-up picture of just the two elements, in green and red with thin lines, so BIMcollab, Solibri and the BCF Viewer show it. About a second per clash, with a Cancel button that keeps the pictures made so far. The temporary views are removed again and nothing goes into the undo list."],
        ["Show in view", "Red warning triangles on top of everything, in plans, sections and 3D views (not perspective). Hover one to see both elements, click it to select the clash in the list. They hide while you pan, zoom or orbit and come back as soon as the view stands still. They are drawn on screen only, so nothing is added to the model. Clashes hidden by the list's filter get no triangle."],
        ["Place Openings", "Cuts a rectangular opening for every clash in the list where a duct, pipe, cable tray or conduit passes a wall or floor of the open model. The MEP element can be in a link. The opening is the element's size plus the clearance on each side. Resolved and closed clashes are skipped, an opening already there isn't cut twice, new openings note the clash in their Comments, and one Ctrl+Z removes all openings of one click."],
        ["Opening clearance (mm)", "In the settings (gear icon). The space between the element and the edge of the opening, 50 mm by default."],
        ["Group", "Flat, by primary element, by categories, by level, by system or Fix together."],
        ["Fix together", "Brings together clashes that are best fixed in one go: a pipe and its insulation hitting the same element, connected pieces (pipe, fitting, pipe) hitting the same element, and clashes less than 50 cm apart. The biggest groups come first, and the header names the categories and the level."],
        ["Statuses", "Open, In Progress, Resolved and Closed, as in BCF. Badges are coloured per status, and a group shows the most open status of its clashes. Approvals from older versions read as Closed."],
        ["3D DWGs", "Closed DWG bodies are checked as solids, open meshes by their faces. Each clash names the DWG layers that were hit, and zooming goes to the clash point. 2D DWGs and DWGs imported into one view only aren't offered."],
        ["Dock in Revit", "The ⇥ button in the title bar turns the window into a Revit panel: put it on an edge or in a tab next to the Properties. ⇤ makes it a window again. The settings column can be dragged wider."],
        ["Only check visible objects", "In the settings. Limits both sides to what the active view shows."],
        ["Selected elements only", "In the settings. Checks only what's selected in Revit."]
      ],
      tips: [
        "Primary elements always come from the active view, so a run in a 3D view and one in a floor plan check different elements. Each view keeps its own new/resolved history.",
        "Statuses, tests and history are stored next to the model, or in your AppData folder for cloud models. Run again later and they're still there.",
        "Large models run much faster than before: each element's geometry is read once per run.",
        "Each undo button reverses its own action: Unisolate, Reset Section Box, Reset Colors. Closing the window also removes its isolation."
      ],
      issues: ["openings-limits", "linked-primary", "clash-one-link", "clash-no-bcf", "revit-busy"],
      shots: [
        { src: "clash.webp", alt: "Clash Detection after a run: ducts against floors and beams in the linked structural model" },
        { src: "clash-markers.webp", clip: true, alt: "Show in view puts a triangle at each clash in the 3D view; clicking one selects that clash in the list" }
      ]
    },

    "model-health": {
      name: "Model Health Check",
      tagline: "Score the model, fix common warnings, and clean up families, views and links.",
      summary: "Scans the whole project and gives it a score from 0 to 100 that is fair to large models, with a trend since the last scan. Tabs take you through the warnings, with one-click fixes for common ones, unused families and types, CAD imports, in-place families and unplaced rooms, views and templates that nobody uses, and links and coordinates.",
      when: [
        "Before handing over a model or uploading it to a shared environment.",
        "When a model feels slow or the file keeps growing.",
        "To tidy views, sheets and templates before issuing drawings.",
        "To check that links are pinned, on their own worksets and placed by shared coordinates."
      ],
      steps: [
        "Open the tool. The scan starts on its own; [[Run Audit]] scans again.",
        "On [[Dashboard]], read the score, the change since the last scan and the four totals. Hover over the score to see what each area took off. [[Inspect Warnings]] and [[Purge Manager]] jump to the details.",
        "On [[Warnings]], filter by Critical, Medium or Low. Open a group to see the elements and select, zoom, isolate or box them. Groups BusyBee can fix have a yellow button in their header.",
        "On [[Unused & Families]], keep [[Unused Only]], tick what you want to remove and click [[Purge Selected]].",
        "On [[Model Cleanliness]], delete imported CAD, open linked DWGs in AutoCAD, find in-place families and purge unplaced rooms.",
        "On [[Views]], click [[Check views]]. Tick what you don't need and click [[Delete ticked]], or give views without a template one with [[Assign template]].",
        "On [[Links]], click [[Check links]]. Tick links and use [[Pin]], [[Reload]], [[Own workset]] or [[Overlay]] to fix them.",
        "Share the result with [[Export HTML Report]], [[Export CSV Summary]] or [[Copy Summary]]."
      ],
      settings: [
        ["Score", "Problems are weighed against the size of the model: warnings and in-place families per 1,000 model elements, unplaced rooms as a share of all rooms, unused families above 30 %, and each imported CAD file. Each area can only take off so much. Grades: A+ from 90, A from 80, B from 70, C from 50, D from 35."],
        ["Trend", "Every scan is kept next to the model in `<Model>.BusyBeeHealthHistory.json`, so the team shares it. The score card shows the change since the previous scan and a small line of the last scores."],
        ["Warning fixes", "[[Delete copies]] for identical instances in the same place, [[Unjoin]] for elements joined but not touching, [[Move tags into rooms]] for room tags outside their room, and [[Make unique]] for duplicate marks and room numbers, with a preview of the new values. Each fix asks first and lists what it left alone."],
        ["Views", "Finds views not on a sheet, unused view templates and filters, views without a template, copy names such as \"… Copy 1\", empty sheets, and names that fit none of your patterns, such as `EG*; OG*; Schnitt *`."],
        ["Links", "Shows the project base point, survey point and true north, and finds links whose file is missing or not loaded, not pinned, without their own workset, not placed by shared coordinates, far from the origin, placed twice or attached instead of overlaid. It also notices when the coordinates moved since [[Remember coordinates]]."],
        ["Severity", "Based on Revit's warning type, not its text, so it's the same in English and German Revit."],
        ["Include System Family Types", "Also lists unused wall, floor and other system types."]
      ],
      tips: [
        "Purges, deletes and fixes always ask first, and each is one undo step. The model is scanned again afterwards.",
        "Linked CAD is fine and isn't counted. Only imported CAD is.",
        "A scan within 5 minutes of the previous one replaces it, so the scan after a purge doesn't add a point to the trend."
      ],
      issues: ["health-score-size", "health-low-severity"],
      shots: [
        { src: "health-dashboard.webp", alt: "Model Health dashboard with the overall grade and a card per area" },
        { src: "health-warnings.webp", alt: "Model Health warnings grouped by type with element counts" },
        { src: "health-families.webp", alt: "Unused families list with purge buttons" },
        { src: "health-views.webp", alt: "The Views tab: views not on sheets and views without a template" },
        { src: "health-links.webp", alt: "The Links tab with each linked model, its status and its path type" }
      ]
    },

    "quality-control": {
      name: "Quality Control",
      tagline: "Check parameters against your rules and highlight what fails.",
      summary: "Build a template of rules, such as door marks must be filled and unique, heights must lie in a range, or fire ratings must be one of a list. BusyBee checks the elements in the active view, scores compliance, colours the failures and lists them so you can fix them one by one.",
      when: [
        "Before issuing drawings: are all marks, numbers and fire ratings filled?",
        "Find duplicate door or room numbers.",
        "Check sizes against limits, or values against an allowed list.",
        "Check naming against an office standard with a pattern."
      ],
      steps: [
        "Click [[+ Configure New Rule]]. Give it a [[Rule Name]] and pick the categories.",
        "Choose the [[Target Parameter Name]] and an [[Evaluation Condition]]. For a pattern, a range or a list of allowed values, fill in the box that appears.",
        "Pick a highlight colour and keep [[Highlight failures in view]] ticked.",
        "Click [[Add Rule to Template]]. Tick the rules you want to run.",
        "Click [[Start]]. Findings appear on the right, grouped by category.",
        "Click a finding to select the element, or double-click to zoom to it. Use [[Isolate Issues]] to see only the failures.",
        "Click [[Excel…]] to save the findings as a workbook for the team, or for your own to-do list.",
        "Click [[Reset Highlights]] when you're done. Save the rules with [[Save Template]]."
      ],
      settings: [
        ["Value required (flag if empty)", "Fails when the parameter is empty."],
        ["Must be empty (flag if filled)", "Fails when the parameter has a value."],
        ["Unique value (flag duplicates)", "Fails when another checked element has the same value, such as two doors with the same number. Case and spaces don't matter. Each finding says how many elements share the value."],
        ["Number in range", "Fails when the value is outside a range written as `2000..2500`, in the units Revit shows. Leave one side open for only a lower or upper limit: `2000..` or `..2500`."],
        ["Allowed values only", "Fails unless the value is one of a list separated by semicolons, such as `EI30; EI60; EI90`. Case doesn't matter."],
        ["Matches Regex", "Fails unless the value matches a pattern, such as `^W-[0-9]{3}$` for W-001."],
        ["Mismatched Instance vs Type", "Fails when the instance and type values of a parameter differ."],
        ["Color-code view by QA status", "In the settings (gear icon). Colours passing elements too."],
        ["Excel…", "Saves the last check as .xlsx: a Summary sheet with one row per rule (issues, elements and a total) and a Findings sheet with one row per finding (category, element ID, element, rule, parameter, value, problem), with filters and a frozen heading. No Excel licence needed."]
      ],
      tips: [
        "An old tool, hidden by default since 1.98.2: switch on [[Show old tools]] in About BusyBee to see it. Model Check replaces it and can import its rule files.",
        "Pick specific categories. With All Categories, elements that don't have the parameter at all, such as model lines, are reported as missing.",
        "Unique value, Number in range and Allowed values only skip empty values. Add a Value required rule to catch those.",
        "Reset restores the colours elements had before, including your own."
      ],
      issues: ["qc-all-categories"],
      shots: [{ src: "qc-excel.webp", alt: "Quality Control after a run: 307 ducts without a comment, highlighted in red in the view. Excel… saves the findings" }]
    },

    "loin-check": {
      name: "LOIN Check",
      tagline: "Check the model against your Level of Information Need matrix.",
      summary: "Load the LOIN matrix from Excel, map its attributes to Revit parameters and check which elements have the required information for each project phase (LPH 1–9). The dashboard shows compliance per parameter with a drill-down to each failing element.",
      when: [
        "At phase milestones, to check that the model has the information the BIM execution plan asks for.",
        "To fill an ELEMENT classification for every family type, so the matrix can find them."
      ],
      steps: [
        "Click [[Load Excel Matrix]] and pick your matrix. The [[Configuration]] tab lists every LOIN attribute.",
        "Set [[Primary Element Identifier]]: the shared parameter ALG_Element, the Category, or Family and Type. It must match the element names in your matrix columns.",
        "Click [[Auto-Match]] to map attributes to Revit parameters with the same name. Map the rest with the dropdowns and click [[Save Changes]].",
        "Choose [[Check Scope]]: Active View or Entire Model.",
        "Click [[Start]]. The [[Dashboard]] shows a score and a bar per parameter. Open a row to zoom to or isolate the failing elements.",
        "Filter by phase and use case at the top, and use [[Export Audit Report (CSV)]] to share the result.",
        "On [[Element Type Mapping]], fill the ELEMENT and TYPE values per family type, sync them across a family and click [[Apply Changes to Model]]."
      ],
      settings: [
        ["Matrix format", "One sheet with the headers Attribut / Parameter, Datentyp and ab LPH within the first 10 rows, followed by one column per element. Mark cells with x (mandatory), a (automatic) or z (conditional). A requirement applies from its LPH up to LPH 9."],
        ["Import / Export Mappings", "Save the parameter mapping as a file and reuse it in other projects."]
      ],
      tips: [
        "An old tool, hidden by default since 1.98.2: switch on [[Show old tools]] in About BusyBee to see it. Model Check replaces it and reads the same LOIN workbooks.",
        "Download the sample matrix below to see the format, then replace its element columns with your own.",
        "Yes/No checks accept Ja and Nein, and numbers in German format pass."
      ],
      download: { href: "downloads/BusyBee-LOIN-sample-matrix.xlsx", label: "Download the sample LOIN matrix (.xlsx)" },
      issues: ["loin-headers"],
      shots: [
        { src: "loin-dashboard.webp", alt: "LOIN dashboard with compliance per parameter" },
        { src: "loin-config.webp", alt: "LOIN configuration with attributes mapped to Revit parameters" }
      ]
    },

    "bcf-viewer": {
      name: "BCF Viewer",
      tagline: "Open BCF issues from any program, find their elements in your model, and change and save them.",
      summary: "Opens BCF files from BusyBee, Solibri, BIMcollab, Navisworks and other programs (BCF 2.0, 2.1 and 3.0). Each issue's elements are found by their IFC GUID in this model and in every loaded link, so it works even when the other company's base points differ. Select, zoom, isolate or box them, or go to the issue's viewpoint: the cameras are aligned to your model automatically. Change an issue's status, priority, assignee, type, stage or due date, add comments, and save it back into the file for BIMcollab, Solibri or Navisworks.",
      when: [
        "A coordinator sends you issues from Solibri or BIMcollab and you want to fix them in Revit.",
        "You check a clash BCF from Clash Detection before you hand it on.",
        "You go through the open issues of a coordination meeting one by one and set their status as you go."
      ],
      steps: [
        "Open [[BCF Viewer]] from the Clashes group on the MEP tab of the panel or the ribbon.",
        "Click [[Open BCF...]] or drop a `.bcf` or `.bcfzip` file on the window.",
        "The list shows each issue's number, title, status, priority, author and date, and how many of its elements were found: green all, orange some, grey none. Search, the [[All]] / [[Open]] / [[Closed]] filter and the assignee filter narrow it down; sort by number, status, assignee, priority, due date or last change.",
        "Click an issue. Its snapshot, fields, description, elements and comments show on the right, and its elements are zoomed to. Click the snapshot to see it large. Linked elements have a coloured dot per model.",
        "Use [[Select]], [[Zoom]], [[Isolate]] or [[3D box]]. They work on the elements you picked in the element list, or else on all elements of the picked issues. [[Reset view]] ends the isolation and gives back the section box the view had.",
        "Double-click an issue to zoom to it in the current view, 3D or plan. [[Go to viewpoint]] shows it from the issue's camera in your own 3D view, `BusyBee BCF - <your name>`.",
        "If a viewpoint is still off, select the right element in Revit and click [[Calibrate]]. Every viewpoint of the file moves with it.",
        "To change issues, use the [[Change]] card: status, priority, assigned to, type, stage and due date, from the file's own lists or typed new. With several issues picked, a value goes into all of them. Write a comment for the picked issues. Changed issues get a •.",
        "Click [[Save]] to write the changed issues into the file, or [[Save as…]] for a copy. Closing the window with unsaved changes asks first."
      ],
      settings: [
        ["Elements", "Found by IFC GUID in the open model and every loaded link, including IFC links. A linked element is shown with its link's name, selected inside the link, and isolating it isolates the link."],
        ["Coordinates", "Automatic tries the internal origin, the project base point, the survey point and shared coordinates, with and without true north, then fits the remaining shift to the issues whose elements were found. The line under it says which frame was chosen and how well it fits, and turns orange when the fit is rough. You can pick the frame by hand."],
        ["Calibrate / Reset calibration", "Takes the picked issue's camera to look at the selected element and moves all viewpoints of the file with it. Remembered per BCF file until you reset it."],
        ["Zoom to the elements when an issue is clicked", "On by default. Untick it to browse the issues without moving the view."],
        ["Also select the elements", "Off by default, because selecting thousands of elements takes Revit a long time. Tick it to select the elements when zooming, as before."],
        ["Save", "Writes only the changed topics; viewpoints, snapshots and everything else stay as they are. BCF 2.1 and 3.0 each keep their own field order and place for comments. New comments carry your Revit user name and the date."],
        ["Dock in Revit", "The ⇥ button in the title bar turns the window into a Revit panel, ⇤ makes it a window again."],
        ["Search", "Covers title, description, status, labels, people and comments. Status names in English and German both count."]
      ],
      tips: [
        "Zoom and Isolate need a view that can show the elements. From a sheet or a schedule, the viewer switches to your own 3D view, `{3D - name}` in a workshared model.",
        "Switch to another model with the window open and the elements are found again for that model.",
        "Clash Detection's BCF export with [[Snapshots in BCF export]] switched on gives every issue a picture here."
      ],
      issues: [],
      shots: [{ src: "bcf-viewer.webp", alt: "BCF Viewer with a clash issue, its snapshot and the elements it names" }]
    },

    "schedules-excel": {
      name: "Schedules in Excel",
      tagline: "Schedules and parameters out to Excel, edited there, and back into Revit with a preview.",
      summary: "Two tabs. [[Schedules]] exports Revit schedules to .xlsx files. \"Editable\" gives one row per element with its Revit ID, so you can change values in Excel and import them back; \"As shown\" keeps grouping, headings and totals for quantity lists, also in your company template. [[Parameters]] needs no schedule at all: pick the selection, the active view or the whole model, tick categories and parameters, and get one workbook with a sheet per category. Both import back through the same button, with a preview first. No Excel licence needed.",
      when: [
        "A colleague or client fills in door or room data in Excel.",
        "You need quantities in the company layout for a cost estimate.",
        "You want to fix many values at once with Excel's fill and search tools.",
        "You want to check or fill parameters of a few categories without building a schedule first."
      ],
      steps: [
        "Open [[Schedules in Excel]]. On the [[Schedules]] tab, tick the schedules.",
        "Choose [[Editable, to import back]] or [[As shown in Revit, for quantities]].",
        "Optionally pick an Excel template, choose a folder and click [[Export … to Excel]].",
        "Or open the [[Parameters]] tab: choose [[Selection]], [[Active view]] or [[Whole model]], tick categories and parameters, and click [[Export … elements to Excel]].",
        "Change values in the yellow columns. Grey columns are for reading only. Keep the headings and the Revit ID column.",
        "Click [[Import from Excel…]] and pick one or more files. BusyBee shows every change first; [[Write changes]] writes them in one undo step."
      ],
      settings: [
        ["Editable, to import back", "One row per element with its Revit ID. Calculated values, counts and room fields are left out because they can't be written back."],
        ["As shown in Revit, for quantities", "Grouping, headings and totals as in the schedule, with numbers as real Excel numbers. Can't be imported."],
        ["Excel template", "An .xlsx with your logo and header. Type `{Table}` in the cell where the table should start. `{Project}`, `{ProjectNumber}`, `{Client}`, `{Schedule}`, `{Date}` and similar placeholders are filled in."],
        ["Parameters workbook", "`<model> - Parameters.xlsx`, one sheet per category with Family and type, the ticked parameters and the Revit ID. A category without any of the ticked parameters gets no sheet. Instance and type parameters are listed together."],
        ["Units", "Numbers are in the project's units, with the unit in the heading, such as [m]. Type a new value in the same unit."],
        ["Type parameters", "Written once per type, when all rows of that type agree. If they don't, the preview lists the type as a conflict and leaves it alone."]
      ],
      tips: [
        "Tick [[One workbook, a tab per schedule]] to put all ticked schedules into `<model> - Schedules.xlsx`. Editable workbooks import back like separate files.",
        "A file exported from another model is skipped on import, so its IDs can't hit the wrong elements. Local copies of a central model count as the same model.",
        "Rows without a Revit ID are skipped: new elements can't be made from Excel.",
        "Columns and rows can be moved in Excel. Deleted sheets and columns are reported and left alone.",
        "A file exported from English Revit imports in German Revit, and the other way round.",
        "Parameter Automation has an [[Excel…]] link in its footer that opens the Parameters tab.",
        "Close the file in Excel before you export it again."
      ],
      issues: [],
      shots: [
        { src: "schedules-excel.webp", alt: "The Schedules tab with three schedules ticked for an editable export into one workbook" },
        { src: "schedules-params.webp", alt: "The Parameters tab: categories and parameters of the active view go to one workbook" }
      ]
    },

    "batch-export": {
      name: "Batch Export",
      tagline: "Sheets to PDF and DWG, 3D views to IFC, in one go.",
      summary: "Exports the ticked sheets to PDF (one per sheet or all in one) and DWG, and the ticked 3D views to IFC. File names come from a naming: the office standard that ships with BusyBee, or your own pattern such as `{SheetNumber}_{SheetName}`, so the files are named the same way every time.",
      when: [
        "Sending a plan set to a client or contractor.",
        "Sending only the sheets of the latest revision.",
        "An IFC for coordination from a prepared 3D view."
      ],
      steps: [
        "Open [[Batch Export]] and tick sheets, or pick a Revit sheet set or a revision to tick its sheets.",
        "Choose the formats: [[One PDF per sheet]] or [[All sheets in one PDF]], DWG with a [[Setup]], [[IFC (3D views)]].",
        "Pick the naming above the pattern, for example [[Office standard (PP_ALG)]], and check the preview of three sheets; it warns about empty values. Choose a folder.",
        "Click [[Export … files]]. Files that already exist are listed before they are replaced."
      ],
      settings: [
        ["Office standard", "`{PP_ALG_Planausgabedatum}_{PP_ALG_Projektnummer}_{PP_ALG_Leistungsphase}_{Plannummer}-{PP_ALG_Index}_{PP_ALG_Planart}_{PP_ALG_Planebene}_{Planname}`, plus `_VZ` when `PP_ALG_Vorabzug` is Yes. Values come from the sheet first, then from its title block."],
        ["Your own namings", "Duplicate (⧉), rename (✎) and delete (✕) them. [[Suffixes…]] sets Yes/No parameters that add text to the end of the name. ↓ imports the naming rule of a PDF export setup in the model."],
        ["IFC setup", "One of the model's IFC export setups (Export → IFC → Modify setup), or BusyBee's own version and base quantities."],
        ["Patterns", "`{SheetNumber}` `{SheetName}` `{Revision}` `{RevisionDate}` `{Project}` `{ProjectNumber}` `{Date}` `{Model}` `{ViewName}`, or any sheet, view or project parameter in braces. Characters Windows doesn't allow are removed."],
        ["Setup", "The DWG export setup saved in the project, with layers, colours and units."],
        ["A subfolder per format", "Puts PDF, DWG and IFC files in their own subfolders."]
      ],
      tips: ["IFC exports what the 3D view shows, so hide what shouldn't go out first."],
      issues: [],
      shots: [{ src: "batch-export.webp", alt: "Batch Export with four sheets as single PDFs and one 3D view for IFC, the file names previewed below" }]
    },

    "tag-tools": {
      name: "Tag Tools",
      tagline: "Tidy tags, find untagged elements and tag pipe and duct runs.",
      summary: "Left side: work on the selected tags. Align, space, stack in a column with tidy leaders, reset, change their type, or copy their positions to other views. Right side: check the active view for untagged, overlapping, empty or orphaned tags, tag the untagged elements without overlaps, and put size tags along pipe and duct runs.",
      when: [
        "Tidying a plan before it goes out.",
        "Making sure every door, room or equipment is tagged.",
        "Size tags on a whole MEP plan in one click."
      ],
      steps: [
        "Open [[Tag Tools]] in a plan or section.",
        "Select tags in the view (or press a button and pick them), then use [[Align]], [[Space across]], [[Space up]], [[Stack tags]] or [[Reset]].",
        "To copy a layout, tick other views and click [[Copy positions]]. The same elements' tags there get the same position.",
        "On the right, tick categories and click [[Check]]. Use [[Select]] or [[Delete]] on what was found, or [[Tag untagged]].",
        "For MEP, set [[A tag every]] and click [[Tag runs]]."
      ],
      settings: [
        ["Stack tags", "Puts the tags in one column beside what they tag, in the same up-down order, with leaders that bend once and don't cross. [[Gap]] and [[Distance]] are in millimetres on the printed sheet."],
        ["Tag untagged", "Uses each category's tag and places it where it overlaps no other tag. [[Leader when moved away]] adds a leader when a tag had to move."],
        ["Tag runs", "A run continues through elbows and couplings and ends at a size change. One tag per started length, short segments are skipped, and runs that already have a tag can be skipped."]
      ],
      tips: [
        "Align and distribute also take text notes, other annotations and model elements. Tags move by their heads, everything else as a whole.",
        "Every button is one undo step.", "Hover a button to see exactly what it moves. Align only moves the tag heads, to the outermost edge (or the centre) of the selected tags; leaders follow and pinned tags stay.", "Orphaned tags are usually tags of elements in a linked model that moved or was unloaded."
      ],
      issues: [],
      shots: [{ src: "tag-tools.webp", alt: "Tag Tools after Check: 14 untagged elements, 6 overlapping and 2 empty tags in the active view" }]
    },

    "quick-sections": {
      name: "Quick sections",
      tagline: "Drag a rectangle in a plan and get a section, straight or at an angle.",
      summary: "Drag a rectangle in a plan and you get a section along the edge where you started, looking the way you dragged, as deep as the rectangle and as high as the plan's view range. [[Section ↔]] runs left to right, [[Section ↕]] up and down. [[Section ∠]] takes two clicks and runs along that line, turned to the nearest 45°. Each user has one of each, named `HS - <your name>`, `VS - <your name>` and `AS - <your name>`, and it is moved every time.",
      when: [
        "A quick look through a shaft or a ceiling void.",
        "Checking heights at one spot without setting up a new view.",
        "A section along a run that isn't parallel to the grid."
      ],
      steps: [
        "Open a floor, ceiling or structural plan.",
        "Click [[Section ↔]] or [[Section ↕]] at the bottom of the BusyBee panel, or in the Views & sheets pull-down on the ribbon.",
        "Click the first corner where the section line should be, then drag towards where the section should look.",
        "The section opens. Next time, the same section moves to the new place."
      ],
      settings: [
        ["Section ∠", "Click two points in a plan. The section looks to the left of the direction you clicked, like Revit's own; flip it with Revit's arrow. 3 m deep, as high as the plan's view range."],
        ["Ctrl-click Section ∠", "Sets the angle step (45°, 30°, 15°, 5° or any angle) and the depth."]
      ],
      tips: [
        "Shift-click the button to pick the view template the sections get before you draw. The choice is remembered.",
        "Duplicate the section if you want to keep it: the next quick section moves it."
      ],
      issues: [],
      shots: []
    },

    "who-did-that": {
      name: "Who did that",
      tagline: "See who created, changed and borrowed an element.",
      summary: "Shows who created the selected elements, who changed them last and who has them borrowed right now, plus their workset, phases, group and design option. Works in workshared models only, because Revit records these names only there.",
      when: [
        "An element moved and you want to know whom to ask.",
        "You can't edit an element because someone else has it borrowed."
      ],
      steps: [
        "Select one or more elements, or select nothing.",
        "Click [[Who did that]] in the Inspect group on the Checks tab of the BusyBee panel, or in the same pull-down on the ribbon.",
        "If nothing was selected, click an element.",
        "Read the names in the window."
      ],
      settings: [],
      tips: ["[[Last changed by]] is updated when someone synchronizes, so a change since the last sync still shows the name before it."],
      issues: [],
      shots: []
    },

    "copy-crop": {
      name: "Copy crop",
      tagline: "Give other plans the crop region of this one.",
      summary: "Copies the crop region of the open plan to other plans: same place, same shape. Plans turned differently and plans cropped by a scope box are left out and listed.",
      when: [
        "All floor plans of a building should show the same area.",
        "A new set of plans should get the crop of an existing one."
      ],
      steps: [
        "Open the plan whose crop region you want to copy. Crop View must be on.",
        "Click [[Copy crop]] in the Views & sheets group on the Views tab of the BusyBee panel, or in the same pull-down on the ribbon.",
        "Tick the plans that should get it and click [[Copy crop]]."
      ],
      settings: [],
      tips: ["A plan cropped by a scope box is left out: change the scope box instead."],
      issues: [],
      shots: []
    },

    "copy-levels": {
      name: "Copy levels",
      tagline: "Copy levels from a linked model.",
      summary: "Copies levels from a loaded Revit link into this model, with the same name and height. Levels that are already there are left as they are.",
      when: ["Starting an MEP model on the architect's levels."],
      steps: [
        "Click [[Copy levels]] in the Levels & scope boxes group on the Views tab of the BusyBee panel, or in the same pull-down on the ribbon.",
        "Pick the linked model and click [[Show levels]].",
        "Tick the levels and click [[Copy levels]]."
      ],
      settings: [],
      tips: [
        "The copies are not monitored. For Copy/Monitor use Revit's own dialog under Collaborate.",
        "No plan views are made for the new levels.",
        "A level is skipped if its name is taken at another height, or another level already sits at its height. The window says which."
      ],
      issues: [],
      shots: []
    },

    "coloured-tabs": {
      name: "Coloured tabs",
      tagline: "Each open model gets its own tab colour.",
      summary: "Gives the view tabs of each open model or family their own colour, so you see at a glance which model a view belongs to. Stays on until you switch it off.",
      when: ["Working in several models at once, for example the architect's and your own."],
      steps: [
        "Click [[Coloured tabs]] in the Visibility group on the Views tab of the BusyBee panel, or in the same pull-down on the ribbon to switch it on.",
        "Open or switch views: their tabs take the colour of their model.",
        "Click it again to switch it off."
      ],
      settings: [],
      tips: ["If the tabs stay grey, for example after a Revit update, send the BusyBee log."],
      issues: [],
      shots: []
    },

    "reset-overrides": {
      name: "Reset overrides",
      tagline: "Remove every element override in the view.",
      summary: "Removes all colour and graphic overrides set on single elements in the current view (Override Graphics in View > By Element), whoever set them. Category and filter overrides stay. One undo step.",
      when: ["A view is full of colours set by hand and you want a clean start."],
      steps: [
        "Open a plan, section, elevation or 3D view.",
        "Click [[Reset overrides]] in the Visibility group on the Views tab of the BusyBee panel, or in the same pull-down on the ribbon.",
        "BusyBee says how many elements it reset. Ctrl+Z brings the overrides back."
      ],
      settings: [],
      tips: [],
      issues: [],
      shots: []
    },

    "room-outlines": {
      name: "Room outlines 3D",
      tagline: "See rooms and spaces in 3D views.",
      summary: "Draws the outlines of rooms in yellow and MEP spaces in blue in 3D views, also rooms from linked models. They are drawn on screen only: nothing is added to the model.",
      when: [
        "Checking whether the spaces match the architect's rooms.",
        "Seeing which room a duct or a device sits in."
      ],
      steps: [
        "Click [[Room outlines 3D]] in the Systems & spaces group on the MEP tab of the BusyBee panel, or in the same pull-down on the ribbon to switch them on.",
        "Open a 3D view to see them.",
        "Click it again to switch them off."
      ],
      settings: [],
      tips: ["Changes to rooms in this model show straight away. For changes in a link, switch the outlines off and on again."],
      issues: [],
      shots: []
    },

    "connect-elements": {
      name: "Connect elements",
      tagline: "Click two pipes, ducts or fittings that almost touch, and they're connected.",
      summary: "For pipes, ducts, cable trays, fittings and accessories that end close to each other but aren't connected. Click the piece that stays, then the piece to bring to it. BusyBee picks the right fix: it moves and turns a fitting onto the pipe, lengthens a pipe, merges two pipes into one, or puts in an elbow, tee, cross, transition or offset from your routing preferences. A flex duct or pipe only bends its end. It keeps asking for the next pair until you press Esc.",
      when: [
        "A bend or tee sits a few centimetres off its pipe after copying or moving things.",
        "Two runs stop short of each other, in line, at an angle or at different heights.",
        "A branch ends beside a main and needs a tee, or a bend should become a tee for a new pipe.",
        "Flex ducts were drawn first and the air terminals placed later."
      ],
      steps: [
        "Click [[Connect elements]] in the Routing group on the MEP tab of the BusyBee panel, or in the same pull-down on the ribbon. The panel button gets a yellow outline while the tool runs.",
        "Click the piece that should stay where it is.",
        "Click the piece to bring to it. BusyBee connects their nearest open ends and the two flash as selected.",
        "Click the next pair. Press Esc, or click the outlined button again, to finish. Each pair is one undo step."
      ],
      settings: [
        ["Fitting to pipe", "The fitting is turned to face the pipe end, rolled to match for rectangular ducts and moved onto it. Its other connections come along."],
        ["Pipe to pipe in line", "Same type and size: they become one pipe. Different sizes: the second one gets longer and a transition goes in. Its far end stays where it is."],
        ["At an angle", "Two pipes or ducts that meet at a corner get an elbow."],
        ["Tee", "A pipe or duct that ends beside another gets a tee there. Branches at an angle get an angled tee or wye if the routing preferences have one; types set to Tap get a tap."],
        ["Bend to tee, tee to cross", "Click a bend and a pipe coming in from the other side: the bend becomes a tee. Click a square tee and a pipe opposite its branch: it becomes a cross."],
        ["Offset", "Two parallel runs at different heights, or side by side when the second one is fixed at its far end, get two elbows and a piece between them: 45° where there's room, otherwise 90°."],
        ["Flex", "A flex duct or pipe is never moved as a whole. Only its end goes to the other piece and the flex bends to follow, in either click order."],
        ["Resize", "A fitting brought to a pipe of another size asks whether to resize it to match. If you say no, or Revit can't, it's connected at its own size."],
        ["Far apart", "If the ends are more than 1 m apart, BusyBee asks before moving anything."]
      ],
      tips: [
        "Pieces with no open end, such as a pipe connected at both ends, can still be clicked: they get a tee.",
        "If a tee, cross or transition is refused, the message names the pipe or duct type: add the fitting to that type's routing preferences.",
        "Pinned pieces aren't moved. Unpin them, or click the two the other way round.",
        "To connect many gaps at once, use [[Connect all]]."
      ],
      issues: [],
      shots: [
        { video: "connect-elements-pipes.mp4", still: 22.7, alt: "Pipes that stop short are connected pair by pair: a tee onto the main, angled branches and bends" },
        { video: "connect-elements-flex-duct.mp4", still: 10.5, alt: "A flex duct is clicked after the air terminal: only its end bends onto the terminal" }
      ]
    },

    "connect-all": {
      name: "Connect all",
      tagline: "Connect every small gap in an area in one go.",
      summary: "Draw a box over part of the model, or select pieces first. BusyBee lists every two open ends that point at each other and are at most 1 m apart, and every flex duct or pipe end with something up to 2 m away it can bend to. Untick what you don't want and click Connect: each pair is connected the same way as with Connect elements, and one Ctrl+Z undoes them all.",
      when: [
        "A floor full of fittings and pipes that were copied in slightly off.",
        "Flex ducts above a row of air terminals.",
        "Tidying an imported or converted model."
      ],
      steps: [
        "Click [[Connect all]] in the Routing group on the MEP tab of the BusyBee panel, or in the same pull-down on the ribbon.",
        "Draw a box over the area. Or select pieces first, for example the air terminals, and press the button: each one is paired with the open ends around it in the view.",
        "The list shows each pair as moves → stays, with the gap, nearest first. Untick the ones to leave alone.",
        "Click [[Connect]]. A summary says how many were connected and why any weren't."
      ],
      settings: [
        ["Which ends pair", "Ends of the same kind (pipe, duct, cable tray, conduit) that point at each other within 10° and are at most 1 m apart. Each end is used once, nearest first."],
        ["Flex ends", "A flex end pairs with an end of an air terminal, fitting or accessory up to 2 m away in any direction, as long as that end doesn't point away from it. The flex bends; the terminal stays."],
        ["Who moves", "A flex bends to the other piece. Otherwise a fitting comes to a pipe or duct, not the other way round."]
      ],
      tips: [
        "Nothing is asked per pair: ticking it in the list is the go-ahead.",
        "Turn on [[Open ends]] first to see what is still loose, and again afterwards to check."
      ],
      issues: [],
      shots: [
        { video: "connect-elements-flex.mp4", still: 5, alt: "A flex duct and an air terminal: the flex end bends down onto the terminal and is connected" }
      ]
    },

    "open-ends": {
      name: "Open ends",
      tagline: "See every unconnected end in the model.",
      summary: "Puts an orange ring at every end of a pipe, duct, cable tray, conduit, fitting or accessory that isn't connected to anything. Air terminals and equipment are left out, because their spare connections are usually on purpose. The rings are drawn over the view like the clash markers: nothing is added to the model.",
      when: [
        "Before handing over a model, to find runs that stop in mid-air.",
        "After Connect all, to see what is still loose.",
        "When a system shows as not connected and you can't see where."
      ],
      steps: [
        "Click [[Open ends]] in the Routing group on the MEP tab of the BusyBee panel, or in the same pull-down on the ribbon. A message says how many open ends the model has and how many are in this view.",
        "Hover a ring to see the piece, click it to select the piece and zoom to it.",
        "The rings follow you to other views of the model and update when you connect pieces with Connect elements or Connect all.",
        "Click the button again to hide them."
      ],
      settings: [],
      tips: [
        "The rings show in plans, sections and 3D views, not on sheets, schedules or perspective views.",
        "Showing clash markers hides the rings, and the other way round."
      ],
      issues: [],
      shots: []
    },

    "why-hidden": {
      name: "Why hidden",
      tagline: "Find out why an element doesn't show in a view, and undo it with one click.",
      summary: "Select an element in a view that shows it, open the view where it is missing and click Check active view. BusyBee checks everything that can hide it: category and subcategory, whole category groups, hidden in view, temporary hide, view filters, worksets, phases, parts, the crop region, the 3D section box, the section line and far clip, the view range, and detail elements that belong to another view. Most causes have a button that undoes them.",
      when: [
        "A duct is in 3D but not in the plan, and Visibility/Graphics looks fine.",
        "A colleague's view template or filter hides something and you don't know which.",
        "A detail element seems to be gone."
      ],
      steps: [
        "Select the element in a view that shows it and click [[Why hidden]] in the Visibility group on the Views tab or on the ribbon. Or open it and type the element ID.",
        "Open the view where the element is missing and click [[Check active view]]. The window stays open beside Revit.",
        "Each cause is listed with its details, such as the filter's name or the heights of the view range.",
        "Click the button on a cause, such as [[Show category]], [[Show filter]], [[Unhide]], [[Crop off]] or [[Section box off]], to undo it. The view is checked again afterwards. Each fix is one undo step.",
        "[[Show element]] selects the element and lets Revit bring it on screen."
      ],
      settings: [
        ["View templates", "When a view template controls the setting, the row says so and the fix asks before changing the template."],
        ["Explained, not changed", "View range, phases and closed worksets are explained with the numbers and names, but BusyBee doesn't change them."],
        ["Design options", "Revit doesn't tell add-ins which design option a view shows, so an element in a secondary option is listed as a possible cause."]
      ],
      tips: [
        "It also finds a category, filter or workset that the view's template hides, and the fix changes the template.",
        "If nothing explains it, the window lists what it can't read: plan regions, drawn crop shapes, family visibility settings, link display settings and the discipline."
      ],
      issues: [],
      shots: [
        { src: "why-hidden.webp", alt: "Why hidden? for a duct in a heating plan: its category is off and a view filter hides it, both set by the view template" }
      ]
    },

    "space-sync": {
      name: "Space Sync",
      tagline: "Create and update MEP spaces from the architect's rooms.",
      summary: "Takes the rooms from a linked model, or from this one, and finds the space at each room's place. Every room is listed as New space, Changed or Up to date, and spaces whose room is gone as No room. Sync ticked creates, updates and deletes them in one undo step, with number, name, height and any parameters you choose.",
      when: [
        "Setting up spaces in a new MEP model from the architecture link.",
        "The architect renamed, renumbered or deleted rooms and the spaces should follow.",
        "Copying room parameters such as usage or fire zone to the spaces."
      ],
      steps: [
        "Open [[Space Sync]] from the Systems & spaces group on the MEP tab of the panel or the ribbon.",
        "Under [[Rooms from]], pick the linked model (or this model). If the link isn't room bounding, click [[Make room bounding]].",
        "Choose what to copy: number, name, height and, with [[Parameters…]], more room parameters to copy to the space parameter of the same name.",
        "Click [[Scan]]. New and changed rows come ticked; changes show as old → new. Double-click a row to zoom to it.",
        "Click [[Sync ticked]]. Cancel in the progress window undoes everything."
      ],
      settings: [
        ["Space height", "Same top as the room, up to the level above, or don't change."],
        ["Levels", "Spaces go on the level of this model at the room's level height (within 10 mm). Without one, the row says No level: copy the levels first, for example with Copy levels."],
        ["No room", "Spaces whose room was deleted or moved are never ticked by themselves. Deleting them asks first."],
        ["Phases", "Rooms come from the newest phase of the source model that has rooms; spaces go into this model's last phase."]
      ],
      tips: [
        "Two rooms inside one space are reported, not written.",
        "New spaces that end up with no area are counted in the result: check the room bounding of the link and the level heights."
      ],
      issues: [],
      shots: [
        { src: "space-sync.webp", alt: "Space Sync after Scan: new spaces, changed names, numbers and heights, rooms that are up to date and a space without a room" }
      ]
    },

    "parameter-manager": {
      name: "Parameter Manager",
      tagline: "Every project and shared parameter in one table, with usage and issues.",
      summary: "Lists every project and shared parameter of the model with its kind, instance or type, group, data type and categories. Count usage shows how many elements actually have a value. Bind several parameters to other categories at once, add parameters from the shared parameter file, delete the ones nobody uses, and save the table to Excel.",
      when: [
        "Cleaning up a model or a template full of old parameters.",
        "Checking which parameters are really filled before a handover.",
        "Adding the office's shared parameters to several categories at once."
      ],
      steps: [
        "Open [[Parameter Manager]] from the Manage group on the Parameters tab of the panel or the ribbon.",
        "Search by name, group, category or GUID. Hover the categories to see all of them.",
        "Click [[Count usage]] to fill the Filled column, such as 12 / 340 (4 %). [[Only with issues]] shows names that exist twice, parameters bound to no category and, after counting, the ones never filled.",
        "Tick parameters and use [[Categories…]], [[Delete]] or [[Excel…]]. [[Add from shared file…]] adds parameters the model doesn't have yet."
      ],
      settings: [
        ["Categories…", "Binds the ticked parameters to exactly the categories you tick; instance or type and the group stay. It starts from the categories they all share."],
        ["Add from shared file…", "Lists the parameters of Revit's current shared parameter file that the model lacks. Tick parameters and categories, choose instance or type and the group in Properties."],
        ["Undo", "Each change is one undo step."]
      ],
      tips: [
        "Removing a category deletes the parameter's values on those elements. BusyBee asks first; try it on a copy.",
        "With no shared parameter file set in Revit, Add from shared file… says where to set one."
      ],
      issues: [],
      shots: [
        { src: "parameter-manager.webp", alt: "Parameter Manager after Count usage: how much each parameter is filled, with a name used twice, one without categories and two never filled" }
      ]
    },

    "view-templates": {
      name: "View Template Manager",
      tagline: "Edit many view templates at once, tidy them up, apply them to views and keep them in line with an office standard.",
      summary: "Everything Revit's View Templates dialog does one template at a time, across all of them. Grids for settings, category visibility and graphics, filters and linked models put one template in each column. Edits wait in a bar and go in as one undo step. A health check finds unused, duplicate and badly named templates; the Apply tab assigns templates to views by type, level, sheet or name and resets views that drifted. An office library and Excel round trip keep projects on the standard, and a history undoes any change later.",
      when: [
        "Rolling out a new filter, a category change or a line colour to all plan templates.",
        "Two templates that should match don't, and you want to know where.",
        "Tidying a project: unused and duplicate templates, empty filters, views without a template.",
        "Bringing a project's templates in line with the office standard without opening the standard model."
      ],
      steps: [
        "Open [[View Templates]] from the Views & sheets group on the Views tab of the panel or the ribbon.",
        "Search the list on the left by name or by what a template does, such as `hides ducts` or `halftone`. Tick the templates you want to work on; with none ticked, the tabs show all listed ones.",
        "[[Settings]], [[Visibility]], [[Filters]] and [[Links]] show one template per column. Change cells, or select rows and set them in all columns at once. Click a square to set colours, patterns, line weight, halftone and transparency.",
        "Check the waiting bar at the bottom (hover for the list) and click [[Apply changes]]. It is one undo step.",
        "[[Health]] finds what needs tidying and has a fix button on every line. [[Apply]] picks views, shows what they get and assigns, finds drift or resets.",
        "[[Standards]] saves templates into a shared library file, compares a project with it and brings templates in line. [[History]] undoes any earlier change.",
        "Switch to [[Views]] at the top left to work on views instead: the same tabs show views as columns, for everything their template leaves free."
      ],
      settings: [
        ["Compare", "Any number of templates side by side, only the rows that differ."],
        ["Views mode", "Filter views by name first (contains, starts with or regex; `-word` leaves out), then type, level, template, sheet, phase and discipline. What a view's template sets is hidden; [[Show controlled]] shows it greyed."],
        ["From a view", "[[New template]] makes a template from the highlighted view. [[Into template…]] puts the view's values into a template as waiting changes, to check before applying. [[Release…]] stops the view's template controlling chosen settings."],
        ["Saved filters", "Type a name and [[Save]] to keep the view filters; pick it later to fill them again."],
        ["CAD", "Each imported or linked DWG, DXF or DGN per column, its visibility and look. [[Layers]] adds its layers as rows; [[Only these]] shows the selected files and hides the others."],
        ["Copy from", "Copies selected settings from one template to the others straight away, including what the V/G settings stand for and the view range."],
        ["Filters", "Add a filter row to put a filter into many templates; Order… sets the filter order in all of them."],
        ["Actions", "Show me (open a view that uses the template, or try it on the current view), create from the current view, rename with preview, duplicate with swapped filters, merge into another template, copy to another model, delete."],
        ["Health", "Unused, identical and near-identical templates, empty filters, uncontrolled settings, names that break a pattern such as `M_##_*`, views without a template."],
        ["Excel", "Export settings, visibility and filters as three sheets, change them in Excel and import them with a preview."],
        ["History", "The last 40 template changes with their state before. Undo also brings deleted templates back and gives views their old template."]
      ],
      tips: [
        "Tick a group by name in the box under the template list: edge display, solid display, halftone, or a trade code such as SAN or RLT found in the names. [[Untick halftone]] takes the halftone ones out again.",
        "On the Filters tab, [[One colour…]] gives the selected filters one colour in every ticked template: edge templates get it on their lines, the others as surface and cut fill.",
        "Actions → Revit links per view → [[Release link control]] unticks V/G Overrides RVT Links in the ticked templates, so every view sets its links itself.",
        "Setting names and values follow Revit's language, as in its own View Templates dialog.",
        "Put the library file in a shared folder so the whole office compares against the same standard."
      ],
      issues: [],
      shots: [
        { src: "view-templates.webp", alt: "View Template Manager: plan templates side by side on the Filters tab" },
        { src: "view-templates-views.webp", alt: "Views mode: views as columns, filtered by name, with what their template controls hidden" },
        { src: "view-templates-cad.webp", alt: "The CAD tab: each linked DWG per column, its visibility and look" }
      ]
    },

    "material-manager": {
      name: "Material Manager",
      tagline: "Every material in one table, cleaned up in bulk, and new ones from texture pictures.",
      summary: "Lists every material of the model with its colour, class, transparency, appearance and whether it has thermal data. Count usage shows how many placed elements use each one, in layers, families or as paint. It points out copies such as Concrete 1 or Concrete - Copy, unused materials and materials without an appearance. Rename, reclass, delete and save to Excel in bulk, or turn a folder of texture pictures into materials.",
      when: [
        "A model full of duplicated materials from copied families.",
        "Checking which materials still lack thermal data before an energy or heat load calculation.",
        "Bringing a set of downloaded textures into the project."
      ],
      steps: [
        "Open [[Material Manager]] from the Manage group on the Parameters tab of the panel or the ribbon.",
        "Search by name, class, appearance or colour. Click [[Count usage]] to fill the Used column.",
        "Tick materials and use [[Rename…]] (find and replace with a preview), [[Class…]], [[Delete]] or [[Excel…]].",
        "[[From pictures…]] takes a folder of texture pictures. Files that belong together, such as Oak_Planks_Albedo.jpg and Oak_Planks_Normal.jpg, become one material Oak Planks with the colour picture and, if there is one, the height picture as bump."
      ],
      settings: [
        ["Rename…", "Names that are taken or would be empty are skipped and counted."],
        ["Delete", "Lists the ticked materials first and says how many are in use."],
        ["From pictures…", "Materials whose name the model already has are left out."]
      ],
      tips: ["Merging one material into another is not in this version yet."],
      issues: [],
      shots: [
        { src: "material-manager.webp", alt: "Material Manager after Count usage: colours, appearance, thermal values and uses, with copies, unused materials and one without appearance" }
      ]
    },

    "views-sheets": {
      name: "Views & Sheets",
      tagline: "Rename, renumber, duplicate and copy views and sheets in bulk, with a live preview.",
      summary: "Every view, sheet, schedule, drafting view and legend in one table with its type, sheet number and the sheet it is placed on. Rename the ticked rows with find and replace, regex, prefix, suffix, case and running numbers, and see the new names before anything changes. Duplicate views and sheets in bulk, and copy schedules, drafting views and sheets to another open model.",
      when: [
        "The office naming changed and 200 views need a new prefix.",
        "Renumbering a sheet set, including shifting numbers by one.",
        "Every plan is needed again as an electrical copy.",
        "Bringing standard schedules or drafting details from one project to another."
      ],
      steps: [
        "Open [[Views & Sheets]] from the Views & sheets group on the Views tab of the panel or the ribbon. Search, filter by kind, double-click a row to open it in Revit.",
        "Tick rows and type a rule under Rename. The new names show in the table as you type. Names that would clash, are empty or contain characters Revit refuses are red and block the rename.",
        "Switch [[Change]] to [[Sheet number]] to renumber sheets. Use {n} for a running number with your own start and digits.",
        "[[Duplicate]] makes up to 20 copies of each ticked view or sheet, optionally named with the rename rule instead of Copy 1.",
        "[[Copy to model…]] copies the ticked schedules, drafting views and sheets to another open project."
      ],
      settings: [
        ["Find and replace", "Plain or regex with $1 groups, match case or not."],
        ["Swaps", "Swapping two names, or 101 → 102 → 103, works: BusyBee renames in an order that never clashes."],
        ["Duplicate views", "As duplicate, with detailing or as dependent. Where Revit allows only a plain copy, it falls back to that."],
        ["Duplicate sheets", "Sheet only, with detailing, with views, with views and detailing, or with views as dependent."],
        ["Copy to model…", "Sheets get the same number, name, title block and annotation. Views and schedules placed on them are placed again when they are copied along. Names the other model already has are skipped and listed."]
      ],
      tips: [
        "[[Trade views…]] makes one copy per trade and variant of the ticked coordination floor plans, named like `E00_OKFB_SAN_MOD` and given the trade's template. The preview shows which are ready, already there or missing a template; the trade table is `%APPDATA%\\BusyBee\\trade_views.json`.",
        "Each rename, duplicate or copy is one undo step."
      ],
      issues: [],
      shots: [
        { src: "views-sheets.webp", alt: "Views & Sheets with four floor plans ticked: the rename rule shows their new names before anything changes" }
      ]
    },

    "heat-load-check": {
      name: "Heat Load Check",
      tagline: "Is the model ready for a heat load calculation? A list of what stands in the way.",
      summary: "Scan lists what stands between the model and a heat load calculation to DIN EN 12831, for example in liNear: worst first, each with what to do about it. It checks spaces, volumes, numbers and heights, and the thermal values of wall, floor, roof, window and door types in this model and in every loaded link with rooms.",
      when: [
        "Before exporting spaces to a heat load program.",
        "The calculation program rejects the model and you want to know why.",
        "Checking an architecture link for missing U-values."
      ],
      steps: [
        "Open [[Heat Load Check]] from the Systems & spaces group on the MEP tab of the panel or the ribbon and click [[Scan]].",
        "Errors come first: no spaces, volume computation off (with a button that switches it on), linked rooms without a space, spaces not placed, not enclosed or without volume.",
        "Warnings and notes follow: low spaces, missing or doubled numbers, envelope types without thermal values, windows and doors without a U-value, unnamed or unconditioned spaces.",
        "Double-click a row to zoom to the space or select the type. [[Excel…]] saves the list."
      ],
      settings: [
        ["Types", "Read from this model and every loaded link that has rooms, with how often each is placed."],
        ["Linked rooms", "Rooms without a space point to Space Sync, which creates them."]
      ],
      tips: ["The check is general. If your calculation program rejects something it doesn't catch, tell us and it becomes a rule."],
      issues: [],
      shots: [
        { src: "heat-load.webp", alt: "Heat Load Check after Scan: errors first, then warnings and notes, each with what to do" }
      ]
    },

    "delivery-check": {
      name: "Delivery Check",
      tagline: "One button before a model goes out: 14 checks, each green, yellow or red.",
      summary: "Checks the open model the way the receiver will see it: project information filled in, warnings, Revit links loaded, imported CAD, rooms and spaces placed and enclosed, in-place families, empty sheets, views on no sheet, unused view templates, groups and scope boxes, purgeable elements and the starting view. The top line says whether the model is ready to deliver, and the report goes to Excel. Nothing in the model is changed.",
      when: [
        "Before every model handover or upload to the common data environment.",
        "A quick health snapshot for a project meeting.",
        "Agreeing on office-wide delivery limits."
      ],
      steps: [
        "Open [[Delivery Check]] from the Model checks group on the Checks tab of the panel or the ribbon and click [[Check model]].",
        "Each check shows a dot, a short detail and what to do: OK, Look at it or Fix it. Hover a row to see its limits.",
        "Where a check has elements, such as warnings, CAD imports or unenclosed rooms, [[Select]] picks them in Revit and shows them.",
        "[[Excel report]] saves the list with the result and the time of the check."
      ],
      settings: [
        ["Office limits", "Put a file delivery_check.json in %APPDATA%\\BusyBee with a check id and two numbers, for example \"warnings\": [20, 100]: yellow above the first, red above the second."],
        ["Project information", "Name, number, client, address and issue date must be filled in. Revit's placeholder address counts as empty."],
        ["Purgeable", "Counted with Revit's own purge list, so it matches Purge Unused."]
      ],
      tips: ["Model Health and Quality Control go deeper. The Delivery Check is the short list for the moment before sending."],
      issues: [],
      shots: [
        { src: "delivery-check.webp", alt: "Delivery Check after Check model: green and yellow checks, with Select for the elements behind each" }
      ]
    },

    "detour": {
      name: "Detour",
      tagline: "Take a pipe or duct over or under an obstacle in two clicks.",
      summary: "Click a level pipe or duct, then what is in its way, which can also be in a linked model, such as a beam. Choose over or under, 45° or 90° elbows and the clearance. The run is cut before and after the obstacle, the middle moves up or down, and new pieces of the same type, size and system with elbows join it back up. Detour also runs straight from a clash pair in Clash Detection.",
      when: [
        "A duct runs through a beam and has to go under it.",
        "A pipe clashes with a duct and should jump over it.",
        "Working through a clash list one pair at a time."
      ],
      steps: [
        "Click [[Detour]] in the Routing group on the MEP tab or on the ribbon.",
        "Click the pipe or duct, then the obstacle.",
        "Choose over or under, 45° or 90° and the clearance, and click [[Detour]].",
        "From Clash Detection: select one clash pair and click [[Detour]] next to Place openings. When both are pipes or ducts, the primary element moves."
      ],
      settings: [
        ["Clearance", "Kept above or below the obstacle and on both sides along the run. A very small offset is made bigger until two elbows fit."],
        ["Remembered", "The last choice is kept for the Revit session."],
        ["Connections", "Whatever hangs on the run's two ends stays connected. One undo step."]
      ],
      tips: ["Sloped or upright runs, runs with taps on their side and runs with too little straight length next to the obstacle are not detoured. The message says why and suggests 90° or a smaller clearance."],
      issues: [],
      shots: []
    },

    "transition": {
      name: "Transition",
      tagline: "Join two duct or pipe ends of different sizes across a gap, without moving either.",
      summary: "Click the duct or pipe the transition starts at, then the one to join. Neither moves. A transition from the first size to the second goes on the first end. When the two are off each other's axis and the transition family has offset parameters, the transition is made eccentric so it lines up by itself; otherwise a short offset with two elbows takes up the misalignment. A straight piece of the second size fills what is left of the gap.",
      when: [
        "A main duct narrows into a smaller one that sits lower or to the side.",
        "Two pipes of different sizes were drawn a few centimetres apart and off line.",
        "Two runs of the same size facing each other with an offset: you get the offset without moving either run."
      ],
      steps: [
        "Click [[Transition]] in the Routing group on the MEP tab, or in the Routing pull-down on the ribbon.",
        "Click the duct or pipe the transition starts at.",
        "Click the duct, pipe or fitting to join. Repeat with the next pair, Esc ends."
      ],
      settings: [
        ["Eccentric", "Uses the transition family's offset parameters (\"Offset Width\", \"Offset Height\", \"Versatz…\"). Each sign is tried and checked, because families differ."],
        ["Elbows", "Without such parameters: two elbows at 45°, or 90° when the gap is short."],
        ["New pieces", "Of the second run's type, size and system. One undo step."]
      ],
      tips: ["The ends have to point at each other within 10° and leave a gap. Revit makes room for the fitting by shortening a piece; BusyBee makes sure that is a new one, not your first duct."],
      issues: [],
      shots: []
    },

    "rotate-fitting": {
      name: "Rotate fitting",
      tagline: "Turn tees, elbows and valves around their run or branch, in plan or 3D.",
      summary: "Turns the selected fittings and accessories (tees, elbows, valves; on pipes, ducts, cable trays and conduits) by any angle around their main run or their branch, without drawing a section. Connectors on the axis stay connected. Each press is one undo step, and the footer shows the total turn.",
      when: [
        "A tee's branch points down but should go up or to the side.",
        "An elbow at the end of a run should swing to another direction.",
        "A valve's handle is on the wrong side."
      ],
      steps: [
        "Select fittings or accessories in Revit.",
        "Click [[Rotate fitting]] in the Routing group on the MEP tab, or in the Routing pull-down on the ribbon.",
        "Click −90° … +90°, or type an angle and click ↺ or ↻. Each press turns the selection once.",
        "[[Back to 0°]] turns the same selection back to where it started."
      ],
      settings: [
        ["Around", "Main run: the line through the two opposite connectors (a tee's run, a valve's pipe); an elbow turns around the pipe it hangs on. Branch: the axis of the connector beside the run."],
        ["Turn the branch pipe with it", "On: pipes or ducts on the swinging connectors turn with it; their far ends come loose. Off: they stay, and the fitting's end is left open."]
      ],
      tips: ["Ctrl+Z undoes one press at a time."],
      issues: [],
      shots: [
        { src: "rotate-fitting.webp", alt: "Rotate fitting: turn buttons, the axis and the total turn of the selection" }
      ]
    },

    "align-elements": {
      name: "Align",
      tagline: "Align, distribute and space the selected elements by their outlines in the view.",
      summary: "A small window that works on the elements selected in Revit: line them up on the left, centre, right, top, middle or bottom; spread them evenly between the outer two; or put them in a row or column a fixed distance apart, edge to edge or centre to centre.",
      when: [
        "Lining up air terminals, lights or equipment in a plan.",
        "Spacing a row of elements at exactly 600 mm.",
        "Tidying symbols and detail items on a drawing."
      ],
      steps: [
        "Select the elements and click [[Align]] in the Tags & layout group on the Views tab or on the ribbon. With too few selected, Revit asks you to pick them.",
        "Click one of the six align buttons or the distribute button, or enter a distance under [[Fixed spacing]] and click [[In a row →]] or [[In a column ↑]].",
        "The window stays open beside Revit, so you can keep selecting and aligning."
      ],
      settings: [
        ["Distance", "In millimetres, edge to edge or centre to centre. The first element stays where it is."],
        ["Skipped", "Pinned elements, group members and hosted elements Revit won't move on their own are skipped and counted."]
      ],
      tips: ["Each press is one undo step."],
      issues: [],
      shots: []
    },

    "scope-boxes": {
      name: "Scope boxes",
      tagline: "See where each scope box is used, assign it to exactly the right views, delete the unused ones.",
      summary: "Lists every scope box with how many views are cropped to it and how many grids, levels and reference planes it limits. Show it, rename it, assign it to exactly the views you tick, or delete the ones nothing uses.",
      when: [
        "Nobody knows which views use which scope box anymore.",
        "A new building part needs its scope box on 40 plans.",
        "Cleaning out old scope boxes before a handover."
      ],
      steps: [
        "Click [[Scope boxes]] in the Levels & scope boxes group on the Views tab or on the ribbon. Hover a count for the names.",
        "[[Show]] selects the scope box and zooms to it. [[Rename]] gives it a new name.",
        "[[Assign to views…]] lists plans, sections, elevations and 3D views: ticked ones get the scope box, unticked ones that had it lose it.",
        "[[Tick unused]] and [[Delete]] remove the ones nothing uses."
      ],
      settings: [["Deleting used ones", "BusyBee says first how many views and datums lose it. Pinned scope boxes are unpinned."]],
      tips: ["Each action is one undo step. CAD imports are cleaned up in Model Health."],
      issues: [],
      shots: [
        { src: "scope-boxes.webp", alt: "Scope boxes: every scope box with the views that use it" }
      ]
    },

    "combine-systems": {
      name: "Combine systems",
      tagline: "Make several piping or duct systems one, even when they aren't connected.",
      summary: "Lists every piping and duct system with its classification, type, terminals and equipment, and whether it has one network or several. Tick systems of the same classification, pick the one they go into, and Combine: like Revit's Add to System, the terminals, fixtures and equipment of the others move over and bring their runs along. The result is one system with several networks. Divide splits it again.",
      when: [
        "Two supply air risers that are one system on paper but not connected in the model.",
        "Schedules, filters and system colours should show one system name across a floor.",
        "A copied part of the model came in as its own system."
      ],
      steps: [
        "Click [[Combine systems]] in the Systems & spaces group on the MEP tab or on the ribbon. Search by name, classification or type.",
        "Tick the systems. Under [[Into]], pick the one they go into, and give it a [[New name]] if you like.",
        "The line next to the button says what will happen. Click [[Combine]] and confirm.",
        "[[Show]] or a double-click selects a system's elements. [[Divide]] splits a system with several networks into one per network."
      ],
      settings: [
        ["Same classification", "Supply air with supply air, domestic cold water with domestic cold water. Pipe and duct systems never mix."],
        ["Bare runs", "A system of pipes or ducts with no terminal, fixture or equipment can't be moved by Revit and is skipped."],
        ["Undo", "One undo step for Combine, one for Divide."]
      ],
      tips: ["The target keeps its system type and settings. Give it the new name in the same step to keep schedules tidy."],
      issues: [],
      shots: [
        { src: "combine-systems.webp", alt: "Combine systems: piping systems picked to be merged into one" }
      ]
    },

    "insulation": {
      name: "Insulation",
      tagline: "Check every pipe and duct for the insulation its system needs, and fix it.",
      summary: "Reads every pipe, duct, fitting, accessory and flex part, works out whether it is in a heated room, an unheated room or a shaft (from spaces, rooms or rooms of a linked model) and compares its insulation with the rule of its system: the GEG table (Anlage 8) times a percentage, one fixed thickness, or a thickness by room. Missing, too thin and wrong insulation is added or corrected in one undo step.",
      when: [
        "Before handing over a model: are all heating, hot water and chilled water pipes insulated, and thick enough?",
        "Cold drinking water needs 4, 9 or 13 mm depending on where the pipe runs.",
        "Outdoor and exhaust air ducts need insulation everywhere, supply and extract air only in unheated rooms."
      ],
      steps: [
        "Click [[Insulation]] in the Systems & spaces group on the MEP tab or on the ribbon.",
        "On [[Setup]], check the rule of each system. New systems get defaults from the office template; [[Save]] keeps them for every model.",
        "On [[Check]], click [[Check model]]. The list shows the problems; [[All elements]] shows every element.",
        "Fixable rows are ticked. Click [[Fix ticked]] and confirm. [[Select in Revit]] or a double-click shows an element; [[Excel]] saves the list.",
        "[[Colour in view]] colours the listed elements by status (green fine, amber more than needed, orange wrong type, red missing or too thin); [[Clear colours]] puts the old look back. [[BCF]] saves the problems as one topic per system and status."
      ],
      settings: [
        ["Action", "Fix: problems can be fixed. Check only: shown, never changed. Ignore: the system isn't checked (waste water, sprinkler, smoke extraction)."],
        ["Rule", "GEG: thickness from the table by inner diameter × %. Fixed: one thickness. By room: heated, unheated and shaft thickness; 0 = none needed."],
        ["λ", "For GEG rules: the insulation type's thermal conductivity. The table is for 0.035; another value converts the thickness to the same heat loss from the pipe's outer diameter. 0 = 0.035."],
        ["Remove where none is needed", "Off: insulation where the rule asks for none is only listed. On: Fix deletes it."],
        ["Open… / Save as…", "The settings as a file, e.g. in the project folder, so the team checks with the same rules."],
        ["Rooms", "Room or space names with the shaft words are shafts, with the unheated words unheated. Unconditioned spaces count as unheated. Pipes in ceiling voids are checked lower down."],
        ["Undo", "One undo step for every fix."]
      ],
      tips: ["The defaults are suggestions until the HVAC planners confirm them: change them on Setup, they are saved for every model.", "Thicker than needed is shown but never made thinner."],
      issues: [],
      shots: [
        { src: "insulation.webp", alt: "Insulation after a check: missing and too thin insulation per system, ticked for Fix" },
        { src: "insulation-setup.webp", alt: "Insulation Setup: the rule of each piping and duct system" }
      ]
    },

    "model-check": {
      name: "Model Check",
      tagline: "Check names, parameters and the level of information (LOIN) in one place, and fix what's missing.",
      summary: "One tool for parameter checks and the LOIN, made for a second monitor. A check set says which elements are checked (filter sets by category and parameter) and what they need (checks such as filled, pattern, range, allowed values or unique), from which LPH. Run it, and the Overview shows how much is fulfilled, laid out like the LOIN workbook or as a heatmap. Fix lists the failing elements by family type, so type values are written once for the whole type. It replaces Quality Control and LOIN Check.",
      when: [
        "Before a model goes out at the end of a phase: is everything the client's LOIN asks for filled in?",
        "Find the parameters a project names differently from the standard, and map them instead of renaming them.",
        "Fill the gaps type by type, or hand them to Parameter Automation with one click.",
        "Check that the IFC property set file really exports what the LOIN asks for."
      ],
      steps: [
        "Click [[Model Check]] in the Requirements group on the Checks tab or on the ribbon. The window opens full screen; drag it to your second monitor and it remembers the place.",
        "Pick a [[Check set]] at the top and the LPH (1–9). The model remembers both. To start from the client's LOIN workbook, use [[Import]] first (see below).",
        "Click [[Run check]]. The cards show the share fulfilled, the elements checked, elements and types with problems, hints and elements that aren't classified.",
        "Read the LOIN view: elements across, property sets down, like the LOIN workbook. Open a property set to see its attributes, and click a cell to fix exactly that attribute on that element. [[Heatmap]] shows filter set against property set instead.",
        "On [[Fix]], pick a family type on the left. Type values are written once for the whole type; instance values go into the table, also several rows at once with [[Fill selected rows]]. [[Write values]] is one undo step, and the check runs again.",
        "Select one or more elements, in the list or in Revit, and the inspector at the side shows every parameter the check read on them, wrong ones first. Change a value there and write it straight away.",
        "Parameters the model names differently, for example SWM_Gewerk instead of PP_ALG_Gewerk, show on [[Parameters]] with the likeliest names first. Pick one and the next run uses it. The check set stays as it is.",
        "Hand the result on with [[Colour in view]], the [[Excel report]] or [[BCF]]."
      ],
      settings: [
        ["Check sets", "JSON files in `%APPDATA%\\BusyBee\\ModelCheck\\Sets`, so they work in every project. A team folder on a share adds the team's sets. Two come with BusyBee: the LOIN set built from the bundled LOIN matrix and Model basics."],
        ["Filter sets", "Which elements a check applies to: categories and any parameter, with AND or OR (equals, is not, contains, starts with, is empty, is filled, is one of, greater and less than). Family, Type, Category and Level work too. [[Count in model]] shows how many pass."],
        ["Checks", "Filled, empty, pattern, range, allowed values, unique, name template, data type and the same as on the type. Each has an instance or type binding, a start phase, an optional only when, and can skip new build or existing elements. The matrix sets x (required) or z (hint) per filter set with one click; Sentences shows the set as plain text."],
        ["x and z", "x is required and counts in the score. z is a hint: it never lowers the score, but a filled hint must still have the right data type."],
        ["Existing elements", "Elements created in the phase Bestand (more phases can be added) are only checked for what the LOIN's Bestandsmodellierung column marks."],
        ["Import", "Reads a LOIN Excel with the usual header (Attribut / Parameter, Datentyp, ab LPH), also the 2026 layout and workbooks with several LOIN sheets, as a new set or into the current one. Hand-made checks stay. Old Quality Control rule files import too."],
        ["Parameter mapping", "A mapping goes into the check set file and the model, so one project can still differ. Suggestions are grey until you pick one; Map n sure suggestions takes all that are the same attribute under another prefix."],
        ["IFC export", "Lists every LOIN attribute next to the row of the IFC property set file that exports it. Shows what isn't exported, spelt differently, in the wrong set or with a data type or parameter kind that would come out wrong (a Number parameter exported as Length comes out 304.8 times too big). [[Save fixed copy…]] writes a corrected copy and leaves the original alone."],
        ["Colour in view", "Colours every checked element by its result (fails, only hints, passes, not in a filter set) or by its score, with counts. Click a row to select those elements; Clear colours puts the view back."],
        ["Suggested fill rules", "After a run, the Overview lists rules learned from the values already in the model, such as a value a whole filter set shares. Open them in Parameter Automation; nothing is written until you run them there."],
        ["Export setup / Import setup", "One file with the check set, its mappings, the Parameter Automation recipes for it, the LPH and the flags, to set up a project or a colleague in one step."]
      ],
      tips: [
        "Write values in Parameter Automation and an open Model Check checks again by itself, for example 39 % → 52 %.",
        "The PP_ prefix is optional: a set that asks for PP_ALG_Element also finds ALG_Element, and the other way round.",
        "Renaming a parameter in one check offers to rename it in every check and filter condition of the set.",
        "Nothing checked shows – instead of a misleading 100 %, and the status bar says which filter parameter no element has."
      ],
      issues: [],
      shots: [
        { src: "model-check.webp", alt: "Model Check Overview after a run: 93 % fulfilled, the LOIN view with property sets down and filter sets across, colours by result on the right" },
        { src: "model-check-fix.webp", alt: "The Fix screen: failing elements by family type, type values on top, instance values in a table below" },
        { src: "model-check-heatmap.webp", alt: "The heatmap: filter sets against property sets, each cell the share of filled values" }
      ]
    },

    "room-list": {
      name: "Room List",
      tagline: "The MEP room list in Revit: room types, persons, air flows, heating and cooling loads, AHU units and the liNear export.",
      summary: "Lists the placed MEP spaces with room type, persons, supply and extract air, heating and cooling load, AHU unit and status. Room types come from the space key schedule, by hand or suggested from the space names. Calculate fills in persons, air flows to DIN EN 16798-1, heating, cooling and smoke extract from the room type's values, and the AHU balance sums it all up per unit. Export for liNear writes the columns liNear reads.",
      when: [
        "Set up the room list of a new project from the architect's spaces.",
        "Work out air flows and loads per space and per AHU unit without a separate spreadsheet.",
        "Hand the room list to liNear."
      ],
      steps: [
        "Click [[Room List]] in the Systems & spaces group on the MEP tab or on the ribbon. The spaces show by level and number; double-click one to go there.",
        "Give spaces a room type: select rows, pick the type and click [[Assign to selected rows]]. Or click [[Suggest from names]]: the suggestions show in their own column first, and [[Apply suggestions]] sets them.",
        "Type an AHU unit (the next free one is filled in) or pick one the model has, and [[Assign]] it to the selected rows.",
        "Click [[Calculate]]. Only result fields are written, in one undo step, and every value is read back. The summary lists parameters the project lacks or that didn't keep their value.",
        "Open [[AHU balance]] for each unit's spaces, area, volume, persons, supply, extract, air balance and loads. Both tables go to Excel.",
        "Click [[Export for liNear…]] for an .xlsx or .csv in liNear's column order. Afterwards BusyBee lists spaces without a room type, ventilated spaces without a unit and spaces never calculated."
      ],
      settings: [
        ["Persons", "The space's own number when set, else area ÷ persons density, rounded up."],
        ["Air flow", "The largest of air change × volume, DIN EN 16798-1 (persons and area, filled in from the air quality category when empty) and the minimum air flow, rounded up to 10 m³/h. A surcharge is added on top. Supply and extract use the room type's factors."],
        ["Heating and cooling", "Area × the room type's W/m², split into what the air carries and the rest for emitters. A ceiling output typed in replaces the emitter share."],
        ["Units", "Air flows are always m³/h and loads W, whatever units the project shows."],
        ["Rules file", "Rounding, surcharge, temperature differences, the DIN table, room type rules, status texts and parameter names are in `%APPDATA%\\BusyBee\\room_list.json`. [[Edit rules…]] opens it and [[Reload rules]] reads it again."],
        ["Parameters → Excel", "Every parameter of the selected space with group, data type, storage, GUID and whether it can be written."]
      ],
      tips: [
        "Set-up at the bottom right says how many of the room list parameters the spaces carry, and which are missing.",
        "[[Use Revit selection]] selects the rows of the spaces selected in Revit."
      ],
      issues: [],
      shots: [{ src: "room-list.webp", alt: "The Room List after Calculate: spaces with room type, persons, supply, extract, heating and cooling, AHU unit and status" }]
    },

    "align-3d": {
      name: "Align 3D views",
      tagline: "Turn 3D views and their section boxes to a building that isn't square to the grid.",
      summary: "For a building turned on the site, a straight section box cuts it at a slant and an isometric view looks at a corner. Align 3D views takes the building's angle from an element, an edge, a link or a number, turns the ticked views to the nearest building angle plus n × 45° and lays a section box around the model content, turned with the building.",
      when: [
        "The building is turned by, say, 23°, and every 3D view looks at it askew.",
        "Section boxes stick out far past a turned building or cut parts of it off."
      ],
      steps: [
        "Click [[Align 3D views]] in the Levels & scope boxes group on the Views tab or on the ribbon. Tick the 3D views; the active one is ticked already.",
        "Get the building angle: [[Click element]] (a wall, pipe, duct, grid, line, floor, family or CAD import), [[Click edge]], [[Click in link]], or type it in degrees. Any of the building's four sides gives the same angle.",
        "Choose what to align: the view direction, the section box, or both, and the box margin.",
        "Click [[Align]]. All views change in one undo step, and open views zoom to fit."
      ],
      settings: [
        ["View direction", "Turns to the nearest building angle + n × 45°, so an isometric view stays isometric. Locked views keep their direction."],
        ["Section box", "Turned with the building and fitted around the content inside the old box, with a margin (0.30 m by default). Views without a section box get one. If the old box cut the building at a slant, the new one reaches past it and BusyBee says by how much."]
      ],
      tips: ["Esc while picking stops cleanly and changes nothing."],
      issues: [],
      shots: [{ src: "align-3d.webp", alt: "Align 3D views: three 3D views ticked, building angle 23°, view direction and section box on" }]
    },

    "wrong-level": {
      name: "Wrong level",
      tagline: "Move MEP elements on the wrong level to the levels you pick, in checked steps, without moving anything.",
      summary: "Finds pipes, ducts, cable trays, fittings, accessories and equipment whose level isn't the one they hang under, e.g. a duct on level 0 with a 9 m offset that really runs under level 2. You pick the target levels; each element goes to the highest ticked level at or below it. The changes run in steps: the level and the height above it change together, so nothing moves, and connected runs change together, so nothing disconnects. After each try the tool checks positions, connections, new warnings and errors, rolls back the elements that caused one and lists them.",
      when: [
        "A big MEP model has thousands of elements on the wrong level and fixing them all at once is too risky.",
        "Schedules per level list ducts and pipes from the floor above.",
        "Elements sit on helper levels (e.g. finished floor levels) that should go.",
        "Before writing storey values into parameters."
      ],
      steps: [
        "Click [[Wrong level]] in the Inspect group on the Checks tab or on the ribbon. The window opens full size.",
        "On [[Levels]], tick the target levels, choose the disciplines, tolerance and elements per step. Click [[Find elements]].",
        "[[Steps]] shows the plan: single elements first, by category and level, then connected runs. Colour your own 3D view by the new level to check it.",
        "Select a step to see its groups: each connected run is one group, single elements of one category and level change another. Pick a [[New level]] per group if the proposal is wrong, or untick a group to leave it where it is.",
        "Click [[Run step 1]]. Check the result in the list and in the view, then run the next step. [[Undo selected step]] puts a step back, also after saving.",
        "[[Problems]] lists every element that kept its level, with the reason. Fix them by hand and find the elements again."
      ],
      settings: [
        ["Target levels", "The levels elements may end up on. Remembered per model."],
        ["Elements per step", "500 by default. A connected run bigger than that gets a step of its own."],
        ["New level", "Per group: Proposed (what the check found) or any level of the model. The height after the change shows at once, in yellow when it differs from the proposal. [[Back to proposed]] resets the step."],
        ["Skip groups", "Untick a group and the step leaves its elements on their level (\"Skipped\"). [[Check All]] and [[Uncheck All]] sit above the groups. Groups that already moved are greyed."],
        ["Tolerance", "How far an element may reach below a level and still count as on it, e.g. a pipe in the slab. 100 mm by default. The bottom of the element counts."],
        ["Left alone", "Hosted, pinned, grouped, nested and design option elements, fabrication parts and elements owned by someone else are listed, never changed."],
        ["Log", "Every change goes into a CSV file per model and day in %APPDATA%\\BusyBee\\WrongLevel."]
      ],
      tips: ["Save or sync first and ask everyone else to stop working in the model while you run the steps.", "Each step is one Revit undo step. After Ctrl+Z, click Find elements again so the list matches the model."],
      issues: [],
      shots: [{ src: "wrong-level.webp", alt: "Wrong level: the plan in four steps, the first one done with one element rolled back, and the view coloured by the new level" }]
    },

    "point-clouds": {
      name: "Point clouds",
      tagline: "All point clouds of the model in one list: show, hide, pin, colour, and a 3D view of an area.",
      summary: "Lists the model's point clouds with whether the active view shows them, whether they're pinned and how they're coloured. Hide or show them in the view, pin or unpin them, colour them by elevation, intensity or normals, and pick an area in a plan to get a 3D view boxed around it, as high as the plan's view range.",
      when: [
        "A scan of the existing building is linked and you need it in some views but not others.",
        "Look at one plant room of the scan in 3D without the rest."
      ],
      steps: [
        "Click [[Point clouds]] in the Levels & scope boxes group on the Views tab or on the ribbon.",
        "Tick point clouds, then [[Hide in view]] or [[Show in view]], [[Pin]] or [[Unpin]].",
        "Pick a colour mode, for example [[By elevation]], and click [[Colour]].",
        "In a plan, click [[Pick area in plan]] and drag a rectangle. A 3D view named \"PC - <your name>\" opens with a section box around it."
      ],
      settings: [
        ["Pick area in plan", "As high as the plan's view range. The same view is reused each time, so each user has one."]
      ],
      tips: [],
      issues: [],
      shots: [{ src: "point-clouds.webp", alt: "Point clouds: three scans, two shown and pinned and coloured by elevation, one hidden in the view" }]
    },

    "select-by-id": {
      name: "Select by ID",
      tagline: "Paste element IDs and jump straight to them.",
      summary: "Paste one or more element IDs, for example from a clash report or a warning, and BusyBee selects them, zooms to them and can isolate, box or highlight them. IDs that don't exist are flagged.",
      when: [
        "Find elements from a Navisworks or Solibri report.",
        "Share a list of elements with a colleague: Get Selected copies their IDs."
      ],
      steps: [
        "Click [[Select ID]] at the bottom of the panel.",
        "Paste the IDs with [[Paste]] or type them, separated by semicolons, commas or spaces.",
        "Switch on the actions you want: [[Zoom]], [[3D Section Box]], [[Isolate]], [[Highlight]].",
        "Press Enter or click [[OK]]. The list shows each ID with category, type and level.",
        "Click a row to focus that element. Click [[Unisolate / Reset]] to restore the view."
      ],
      settings: [
        ["Get Selected", "Puts the IDs of the current Revit selection in the box and copies them to the clipboard."],
        ["History", "Your recent ID lists from this session."],
        ["Highlight", "Gives the elements strong temporary colours so two clashing elements are easy to tell apart."]
      ],
      tips: [],
      issues: ["select-id-links"],
      shots: [{ src: "select-id.webp", alt: "Select by ID with three found elements and one missing ID" }]
    },

    "inspect-categories": {
      name: "Inspect Categories",
      tagline: "See which categories your selection contains.",
      summary: "Lists the unique categories of the selected elements and copies them to the clipboard. Handy when you need exact category names for a rule or a filter.",
      when: ["You selected a mix of elements and need their exact category names."],
      steps: [
        "Select elements in Revit.",
        "Click [[Inspect Categories]] at the bottom of the panel.",
        "Click [[Copy to Clipboard]] to paste the list elsewhere."
      ],
      settings: [],
      tips: ["The list is a snapshot. Select something else and open it again to refresh it."],
      issues: [],
      shots: [{ src: "object-categories.webp", alt: "Selected Categories: 14 elements in five categories" }]
    },

    "project-workspace": {
      name: "Ribbon and project workspace",
      tagline: "Where BusyBee sits in Revit, and how to keep a project's setup.",
      summary: "BusyBee has its own tab in Revit. [[BusyBee Manager]] opens the panel with every tool. The panel sorts the tools into four tabs (MEP, Parameters, Views, Checks), each with a few groups for one job. The ribbon has the same tabs as panels and each group as a pull-down, so you can start any tool without the panel. The project workspace stores the settings of every open tool in one folder, such as rules, ranges, clash categories and LOIN mappings. Open the folder later, or give it to a colleague, and the tools are set up the same way.",
      when: [
        "You want to start a tool quickly or give it a keyboard shortcut.",
        "You set up rules for a project and want to reuse them next week.",
        "A colleague takes over and should work with the same settings."
      ],
      steps: [
        "Open the BusyBee tab in Revit. Click [[BusyBee Manager]] for the panel, or a tool's button to open that tool straight away.",
        "To keep a project's setup, open and set up the tools you want to keep.",
        "Click [[Save Project]] in the panel and choose a folder, for example next to the model.",
        "Next time, click [[Open Project]] and pick the same folder. BusyBee lists which tool settings it loaded."
      ],
      settings: [
        ["BusyBee Manager", "Opens the panel. It docks next to the Project Browser like any Revit panel."],
        ["MEP, Parameters, Views, Checks", "One ribbon panel per tab, with a pull-down per group, the same as in the panel."],
        ["Help", "Opens this website."]
      ],
      tips: [
        "The active project with Open and Save sits in the panel's header, next to the title.",
        "The sun or moon button in the header picks one of four colour schemes: BusyBee dark or light, or Revit dark or light. Open windows repaint at once.",
        "The ⓘ button at the bottom opens About BusyBee and this guide. [[Show old tools]] there brings back the old tools.",
        "Give any tool a keyboard shortcut: in Revit, open View > User Interface > Keyboard Shortcuts and search for BusyBee.",
        "Each tool also has its own Save Config and Load Config.",
        "Settings work across Revit languages: save in English Revit, open in German Revit.",
        "Everyone should use the same BusyBee version. Settings saved by 1.9 or newer don't load correctly in older versions."
      ],
      issues: ["mixed-versions"],
      shots: [{ src: "pane.webp", alt: "BusyBee panel with Open Project and Save Project" }]
    }
  },

  issuesPage: {
    title: "Known issues",
    lead: "Things that don't work as you'd expect yet, and what to do in the meantime. If you find something that isn't here, tell Sascha and send today's log from `%LOCALAPPDATA%\\BusyBee\\logs`."
  },

  issues: [
    { id: "openings-limits", tools: ["clash-detection"], roadmap: "opening-families",
      title: "Place Openings skips some clashes",
      body: "Openings are only cut where a straight duct, pipe, cable tray or conduit passes a wall or floor of the open model. Curved walls, curtain walls, sloped elements (between 17° and 72° from horizontal) and other clash types are skipped and counted in the summary. Openings are plain Revit openings, not opening families or sleeves.",
      fix: "Check the summary after Place Openings and cut the skipped ones by hand." },
    { id: "linked-primary", tools: ["clash-detection"], roadmap: null,
      title: "Clashes with a linked primary element can't be selected or coloured",
      body: "When the primary elements come from a link, Revit doesn't allow selecting or colouring them in the host model.",
      fix: "Use Zoom 3D, 3D Bounding Box or Isolate Elements to look at them, or export BCF." },
    { id: "reports-english", tools: ["core"], roadmap: null,
      title: "Exported reports stay in English",
      body: "CSV and HTML reports, Revit's own error texts, the names of the three default Quality Control rules and a few fixed list entries such as All Categories, Main Model and All Linked Models stay English, because the tools also store and compare them.",
      fix: "None needed. Everything else in BusyBee follows the language you pick." },
    { id: "type-param-writes", tools: ["parameter-automation-classic", "spatial-parameters"], roadmap: "type-writes",
      title: "Type parameters get the value of the last instance",
      body: "If the target is a type parameter, every instance of that type writes to the same value, so the last one wins. For example, if two doors of one type sit in different rooms, the type gets one of the two room numbers.",
      fix: "Write per-element values to instance parameters. Use type parameters only for values that are the same for every instance of the type." },
    { id: "revit-busy", tools: ["core"], roadmap: null,
      title: "Revit can't be used while a tool runs",
      body: "Revit only lets one thing change the model at a time. The progress window keeps responding, but Revit itself waits until the run ends.",
      fix: "Narrow the scope for big models, for example with a 3D view of one level. Cancel takes effect after the current element." },
    { id: "clash-one-link", tools: ["clash-detection"], roadmap: "clash-links",
      title: "One linked model per clash run",
      body: "You can check the main model against itself or against one linked model. Link against link, or all links at once, isn't possible yet.",
      fix: "Run once per link and save each result with File → Save clashes." },
    { id: "clash-no-bcf", tools: ["clash-detection"], roadmap: "clash-bcf",
      title: "No BCF export yet",
      body: "Clash results can be exported as CSV or saved as a BusyBee file, not as BCF.",
      fix: "Use Export CSV and Select by ID to share and find clashes." },
    { id: "health-score-size", tools: ["model-health"], roadmap: "health-score",
      title: "Large models score close to 0",
      body: "The score subtracts points per warning and isn't scaled to model size. A large model with a thousand minor warnings lands near 0%, even if it's in good shape.",
      fix: "Compare the score of one model over time, and look at the counts of critical and medium warnings rather than the total." },
    { id: "health-low-severity", tools: ["model-health"], roadmap: "health-score",
      title: "Many MEP warnings are rated Low",
      body: "Severity comes from a fixed list of overlap, join, inaccuracy and room warnings. Others, such as system and flow warnings, count as Low.",
      fix: "Filter Low warnings and scan the group names; some of them matter for MEP models." },
    { id: "qc-all-categories", tools: ["quality-control"], roadmap: null,
      title: "All Categories reports elements that don't have the parameter",
      body: "A rule with All Categories also checks elements such as model lines, which don't have the parameter, and reports them as missing.",
      fix: "Pick only the categories the rule is meant for." },
    { id: "loin-headers", tools: ["loin-check"], roadmap: null,
      title: "The LOIN matrix needs fixed German headers",
      body: "The importer looks for the column headers Attribut / Parameter, Datentyp and ab LPH in the first 10 rows. A matrix with other headers loads no rules.",
      fix: "Rename the headers in your Excel file, or start from the sample matrix on the LOIN Check page." },
    { id: "spatial-linked-rooms", tools: ["spatial-parameters"], roadmap: "spatial-links",
      title: "Rooms in linked models aren't found",
      body: "Room Mapping only finds rooms and spaces in the model you have open. In MEP models the rooms usually sit in the linked architecture model.",
      fix: "Use MEP spaces in your own model, or wait for linked room support." },
    { id: "color-repeat", tools: ["color-by-parameter"], roadmap: null,
      title: "Colours repeat after twenty text values",
      body: "Text values get twenty distinct colours. With more values, colours are reused.",
      fix: "Click a swatch in the legend to give the values that matter their own colour, or isolate one value at a time." },
    { id: "select-id-links", tools: ["select-by-id"], roadmap: null,
      title: "Only element IDs from the open model",
      body: "Select by ID doesn't find elements in linked models or by UniqueId.",
      fix: "Open the linked model itself to look up its IDs." },
    { id: "english-messages", tools: ["core"], roadmap: "translate-dialogs",
      title: "Some messages are still in English",
      body: "A few result and error messages stay in English when BusyBee is set to German.",
      fix: "None needed; the meaning is the same. They'll be translated." },
    { id: "mixed-versions", tools: ["project-workspace"], roadmap: null,
      title: "Older versions can't read newer settings",
      body: "Settings saved with BusyBee 1.9 or newer store categories and parameters in a language-independent way that older versions don't understand.",
      fix: "Make sure everyone on a project uses the current release." }
  ],

  changes: {
    title: "Changelog",
    lead: "What changed in each version shared with the team. Sascha builds many test versions in between; those are rolled up here."
  },

  roadmap: {
    title: "Roadmap",
    lead: "What's done, what's being built and what's next. Items move from planned to released as development goes on; released means it's in a release you can install."
  }
};
