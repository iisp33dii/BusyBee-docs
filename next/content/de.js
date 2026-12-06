/*
  Deutscher Text für die BusyBee-Seite. Wir duzen.
  [[Label]] zeigt eine Schaltfläche oder ein Feld in BusyBee. `text` zeigt Code oder einen Pfad.
*/
window.BB = window.BB || {};
BB.text = BB.text || {};

BB.text.de = {
  ui: {
    skip: "Zum Inhalt springen",
    nav: { home: "Übersicht", install: "Installation", start: "Schnellstart", tools: "Werkzeuge", issues: "Probleme", changes: "Änderungen", roadmap: "Roadmap" },
    theme: { toDark: "Dunkles Design", toLight: "Helles Design" },
    langName: "English",
    langSwitch: "Read in English",
    menu: "Menü",
    status: { stable: "Stabil", beta: "Beta", experimental: "Experimentell" },
    statusHelp: {
      stable: "Läuft zuverlässig. Für Projektarbeit geeignet.",
      beta: "Funktioniert, aber prüf die Ergebnisse und melde, was dir auffällt.",
      experimental: "Probier es erst an einer Modellkopie aus."
    },
    groups: { basics: "Grundlagen", automation: "Parameter- und Modell-Automatisierung", audit: "Prüfung und Qualitätskontrolle", utility: "Hilfsmittel", legacy: "Alte Werkzeuge (standardmäßig ausgeblendet)" },
    revit: "Revit",
    teamRelease: "Version",
    released: "Veröffentlicht",
    search: "Dokumentation durchsuchen",
    searchPlaceholder: "Werkzeuge, Schaltflächen, Probleme suchen…",
    searchEmpty: "Keine Treffer. Versuch es mit einem Schaltflächennamen wie Freigeben oder einem Revit-Begriff wie Ebene.",
    footer: "BusyBee ist unser internes Revit-Add-in. Fragen und Fehlermeldungen gehen an Sascha.",
    updated: "Stand der Seite:",
    toc: "Auf dieser Seite",
    eyebrow: { need: "Bevor du anfängst", steps: "Schritt für Schritt", help: "Fehlerbehebung", files: "Nachschlagen", tools: "Der Werkzeugkasten",
      news: "Neueste Version", next: "Auf der Roadmap", model: "In Aktion", good: "Tipps" },
    whenToUse: "Wann du es brauchst",
    howTo: "Schritt für Schritt",
    settings: "Optionen erklärt",
    tips: "Tipps",
    limits: "Bekannte Grenzen",
    allIssues: "Alle bekannten Probleme",
    prev: "Vorheriges Werkzeug",
    next: "Nächstes Werkzeug",
    workaround: "So kommst du drum herum",
    affects: "Betrifft",
    planned: "Lösung geplant",
    seeRoadmap: "auf der Roadmap",
    builds: "Entwicklungsversionen in dieser Version",
    highlightType: { new: "Neu", improved: "Verbessert", fixed: "Behoben" },
    core: "Alle Werkzeuge",
    rm: {
      released: "Veröffentlicht",
      ready: "Fertig für die nächste Version",
      "in-progress": "In Entwicklung",
      planned: "Geplant",
      doneIn: "Fertig in Build",
      inRelease: "In Version",
      filterAll: "Alles",
      filterTool: "Werkzeug",
      allTools: "Alle Werkzeuge",
      legend: "Jede Zelle ist ein Roadmap-Punkt. Gefüllte Zellen sind veröffentlicht, umrandete sind fertig, aber noch nicht verteilt, halb gefüllte sind in Arbeit.",
      progress: "veröffentlicht"
    },
    notFound: "Diese Seite gibt es nicht. Wähl ein Werkzeug aus der Liste.",
    caption: "Screenshot aus Revit 2026 mit BusyBee auf Englisch. Mit der Flagge unten rechts im BusyBee-Bereich schaltest du auf Deutsch um. Klick drauf, um ihn in voller Größe zu sehen.",
    captionDe: "Screenshot aus Revit 2026 mit BusyBee auf Deutsch. Klick drauf, um ihn in voller Größe zu sehen.",
    close: "Schließen",
    oldShot: "Dieser Screenshot stammt aus Version 1.18. Das Fenster hat inzwischen mehr Optionen, siehe unten.",
    clipCaption: "Kurzer Clip aus Revit 2026 mit dem Beispielprojekt Snowdon Towers. Der gelbe Ring zeigt einen Klick. Klick drauf, um ihn in voller Größe zu sehen.",
    videoCaption: "Bildschirmaufnahme aus Revit 2026. Klick drauf, um sie in voller Größe zu sehen.",
    // Suche über die ganze Seite (Strg+K)
    find: {
      button: "Suchen",
      label: "Die ganze Seite durchsuchen",
      placeholder: "Werkzeuge, Schaltflächen, Probleme, Versionen suchen…",
      hint: "Tipp ein Werkzeug, eine Schaltfläche oder einen Revit-Begriff ein. Beide Sprachen werden durchsucht.",
      otherLang: "Englisch",
      kinds: { tool: "Werkzeug", option: "Option", issue: "Bekanntes Problem", install: "Installation", start: "Schnellstart", release: "Version", roadmap: "Roadmap", task: "Aufgabe" },
      keys: "zum Wechseln, Enter zum Öffnen, Esc zum Schließen"
    },
    lost: {
      title: "Seite nicht gefunden",
      lead: "Dieser Link führt zu einer Seite, die es nicht gibt oder die umgezogen ist. Such nach dem, was du brauchst, oder fang hier an.",
      home: "Übersicht",
      tools: "Alle Werkzeuge",
      issues: "Bekannte Probleme"
    },
    copyLink: "Link zu diesem Abschnitt kopieren",
    linkCopied: "Link kopiert",
    newBadge: "Neu",
    changedBadge: "Aktualisiert",
    // Die zwei Fassungen der Seite: die Team-Version im Hauptordner, die nächste Version unter next/
    edition: {
      next: "Nächste Version",
      nextShort: "Nächste",
      build: "Build",
      note: "Werkzeuge und Änderungen, die das Team noch nicht hat. Probier sie an einer Modellkopie aus.",
      toTeam: "Team-Version {version}",
      switchLabel: "Fassung der Seite",
      badge: "Noch nicht verteilt",
      badgeTip: "Noch nicht in der BusyBee-Version des Teams",
      footerNext: "Was als Nächstes kommt",
      devBuild: "Entwicklungsversion",
      title: "nächste Version"
    },
    updatedIn: "Zuletzt geändert in",
    history: "Änderungen an diesem Werkzeug",
    historyLead: "Aus den Versionshinweisen, das Neueste zuerst.",
    nextRelease: "In der nächsten Version",
    feedback: {
      button: "Problem mit dieser Seite?",
      title: "Problem melden",
      lead: "Kopier diese Notiz, füll die Lücken aus und schick sie an {contact}. Ein kurzer Screenshot hilft.",
      copy: "Notiz kopieren",
      copied: "Kopiert. Füg sie in Teams oder eine E-Mail ein.",
      email: "E-Mail schreiben",
      template: "BusyBee-Problemmeldung\n\nSeite: {url}\nBusyBee-Version (oben im Bereich): \nRevit-Version und -Sprache: \n\nWas ich gemacht habe:\n1. \n\nWas ich erwartet habe:\n\nWas stattdessen passiert ist:\n\nDie heutige Logdatei liegt in %LOCALAPPDATA%\\BusyBee\\logs"
    }
  },

  // „Welches Werkzeug brauche ich?“ auf der Werkzeugseite: von der Aufgabe aus, nicht vom Werkzeugnamen
  finder: {
    eyebrow: "Von der Aufgabe aus",
    title: "Welches Werkzeug brauche ich?",
    lead: "Wähl, was du vorhast. Die passenden Werkzeuge stehen in der Reihenfolge, in der du sie nutzen würdest.",
    tasks: [
      { id: "coordination", h: "Vor einer Koordinationsbesprechung", p: "Sauberes Modell, aktuelle Kollisionen, Themen zum Weitergeben.",
        tools: ["model-health", "clash-detection", "bcf-viewer", "model-check"] },
      { id: "handover", h: "Ein Modell übergeben", p: "Jedes Element trägt die Daten, die der Auftraggeber verlangt.",
        tools: ["model-check", "parameter-automation", "schedules-excel", "delivery-check"] },
      { id: "parameters", h: "Parameter ausfüllen", p: "Werte aus Regeln, Räumen, Ebenen oder einer Tabelle statt von Hand.",
        tools: ["parameter-automation", "room-list", "schedules-excel", "parameter-manager"] },
      { id: "missing", h: "In meiner Ansicht fehlt etwas", p: "Ein Element, das zu sehen sein sollte, fehlt oder sieht falsch aus.",
        tools: ["why-hidden", "reset-overrides", "point-clouds", "select-by-id", "who-did-that"] },
      { id: "connect", h: "Rohre und Kanäle sind nicht verbunden", p: "Kleine Lücken, offene Enden und Leitungen, die um etwas herum müssen.",
        tools: ["open-ends", "connect-elements", "connect-all", "detour"] },
      { id: "messy", h: "Das Modell ist langsam oder unaufgeräumt", p: "Warnungen, unbenutzte Familien, doppelte Materialien, verwaiste Parameter.",
        tools: ["model-health", "wrong-level", "parameter-manager", "material-manager", "view-templates", "scope-boxes"] },
      { id: "drawings", h: "Ansichten, Pläne und Exporte", p: "Ansichten gesammelt anlegen und benennen, dann verschicken.",
        tools: ["views-sheets", "quick-sections", "align-3d", "copy-crop", "view-templates", "batch-export"] },
      { id: "glance", h: "Das Modell auf einen Blick lesen", p: "Farben und Umrisse, die zeigen, was was ist.",
        tools: ["color-by-parameter", "room-outlines", "coloured-tabs", "inspect-categories"] }
    ],
    recipesTitle: "Arbeitsabläufe",
    recipesLead: "Werkzeuge, die am besten nacheinander laufen.",
    recipes: [
      { id: "weekly", h: "Wöchentliche Koordination", p: "Etwa eine halbe Stunde, jede Woche vor der Koordinationsbesprechung.",
        steps: [
          { tool: "model-health", p: "Behebe zuerst die schlimmsten Warnungen, damit die Kollisionen aus echter Geometrie kommen." },
          { tool: "clash-detection", p: "Starte deinen gespeicherten Kollisionstest. Kollisionen sind als neu, aktiv oder seit letzter Woche gelöst markiert." },
          { tool: "clash-detection", p: "Setz Status mit den Tasten 1 bis 4, exportier die offenen Kollisionen als BCF für die anderen Gewerke und setz Durchbrüche, wo sie hingehören." },
          { tool: "model-check", p: "Prüf Namen und wichtige Parameter, bevor das Modell rausgeht." }
        ] },
      { id: "handover", h: "Übergabe an den Auftraggeber", p: "Bevor ein Modell am Ende einer Phase das Büro verlässt.",
        steps: [
          { tool: "model-check", p: "Prüf den Informationsbedarf gegen die LOIN des Auftraggebers und sieh, was fehlt." },
          { tool: "parameter-automation", p: "Füll Raum, Ebene und den Rest mit deinen Regeln, mit Vorschau und der Bewertung nach dem Schreiben." },
          { tool: "model-check", p: "Beheb den Rest Typ für Typ und prüf die IFC-Property-Set-Datei." },
          { tool: "schedules-excel", p: "Gib die Bauteillisten in Excel weiter, oder lass andere dort Lücken füllen und lies sie zurück." },
          { tool: "delivery-check", p: "Eine letzte Prüfung: Jede Ampel sollte grün sein, bevor du es verschickst." }
        ] }
    ]
  },

  home: {
    title: "BusyBee für Revit",
    lead: "Unser Revit-Add-in für Kollisionsprüfung, Parameterarbeit und Modellqualität. Es sitzt in einem Bereich neben dem Projektbrowser und läuft in Revit 2025 und 2026, auf Deutsch oder Englisch.",
    ctaStart: "Schnellstart",
    ctaTools: "Werkzeuge ansehen",
    current: "Aktuelle Version",
    toolsTitle: "Was BusyBee kann",
    toolsLead: "Alle Werkzeuge und Hilfsmittel, nach Aufgabe. Du öffnest sie aus dem BusyBee-Bereich oder der Multifunktionsleiste.",
    whatsNew: "Neu in dieser Version",
    allChanges: "Alle Änderungen",
    next: "Als Nächstes",
    nextLead: "Woran Sascha gerade arbeitet, direkt aus der Roadmap.",
    fullRoadmap: "Roadmap öffnen",
    paneAlt: "Der BusyBee-Bereich in Revit mit aufgeklappten Werkzeuggruppen",
    paneLabel: "Der BusyBee-Bereich",
    shotsLabel: "Screenshots der Werkzeuge",
    model: {
      title: "So sieht es im Modell aus",
      lead: "Eine kleine Beispiel-Zwischendecke mit Kanälen, Rohren und einer Kabeltrasse, und was zwei der Werkzeuge damit machen.",
      steps: [
        { h: "Das Modell", p: "Kanäle, Rohre und Trassen aller Gewerke, so wie sie aus Revit kommen." },
        { p: "Jedes System bekommt eine eigene Farbe und eine Legende. So liest du das Modell auf einen Blick." },
        { p: "Kollisionen zwischen den Gewerken werden gefunden und markiert, bevor etwas gebaut wird." }
      ],
      legend: ["Zuluft", "Abluft", "Heizung", "Kaltwasser", "Kabeltrasse"],
      clashes: "3 Kollisionen gefunden",
      hint: "Zum Drehen ziehen",
      label: "Animiertes 3D-Beispiel einer Zwischendecke mit Haustechnik"
    }
  },

  install: {
    title: "Installieren und aktualisieren",
    lead: "BusyBee ist in etwa einer Minute für deinen eigenen Windows-Benutzer installiert. Du brauchst keine Administratorrechte, und ein Installer deckt Revit 2025 und 2026 ab.",
    needTitle: "Was du brauchst",
    need: [
      "Windows mit Revit 2025 oder 2026.",
      "Die BusyBee-ZIP-Datei, zum Beispiel `BusyBee-{version}.zip`. Die aktuelle bekommst du von Sascha.",
      "Keine Administratorrechte. BusyBee wird in deinen eigenen Benutzerordner installiert und betrifft niemand anderen am PC."
    ],
    sections: [
      { id: "install", h: "Installieren",
        steps: [
          { h: "Revit schließen", p: "Schließ alle Revit-Fenster. Solange Revit läuft, bricht der Installer ab und ändert nichts." },
          { h: "Die ganze ZIP-Datei entpacken", p: "Rechtsklick auf die ZIP-Datei, Alle extrahieren wählen und den entpackten Ordner öffnen. Direkt aus der ZIP-Datei heraus funktioniert der Installer nicht." },
          { h: "Installer starten", p: "Doppelklick auf `Install BusyBee.cmd`. Ein schwarzes Fenster zeigt, was passiert, und endet mit \"BusyBee … is installed for Revit 2025 and 2026\". Drück eine beliebige Taste, um es zu schließen." },
          { h: "Revit starten und BusyBee laden", p: "Revit fragt einmal, ob BusyBee geladen werden soll, weil das Add-in nicht signiert ist. Wähl [[Immer laden]]. Öffne dann die Registerkarte BusyBee und klick auf [[BusyBee Manager]]." },
          { h: "Version prüfen", p: "Die Version steht oben im BusyBee-Bereich neben dem Namen, zum Beispiel v{version}." }
        ] },
      { id: "update", h: "Auf eine neue Version aktualisieren",
        steps: [
          { h: "Revit schließen und die neue ZIP-Datei entpacken", p: "Nimm für jede Version einen neuen Ordner, damit sich alte und neue Dateien nicht mischen." },
          { h: "Installer aus dem neuen Ordner starten", p: "Doppelklick auf `Install BusyBee.cmd`. Er ersetzt die alte Version; vorher deinstallieren musst du nicht." },
          { h: "Deine Einstellungen bleiben", p: "Sprache, Anordnung des Bereichs, gespeicherte Kollisionsfreigaben, LOIN-Zuordnungen und der Verlauf von ID auswählen bleiben erhalten. Sie liegen außerhalb des Add-ins." },
          { h: "Version prüfen", p: "Starte Revit und schau oben in den BusyBee-Bereich. Nutze dieselbe Version wie der Rest deines Projektteams: Einstellungen aus einer neueren Version kann eine ältere nicht immer lesen." }
        ] },
      { id: "uninstall", h: "Deinstallieren",
        steps: [
          { h: "Revit schließen", p: "Auch die Deinstallation bricht ab und ändert nichts, solange Revit läuft." },
          { h: "Deinstallation starten", p: "Doppelklick auf `Uninstall BusyBee.cmd` in einem beliebigen entpackten BusyBee-Ordner. Beim nächsten Start von Revit ist die Registerkarte BusyBee weg." },
          { h: "Auf Wunsch auch die Einstellungen löschen", p: "Deine Einstellungen und Protokolle bleiben erhalten, falls du wieder installierst. Wenn du sie loswerden willst, lösch die beiden BusyBee-Ordner aus der Liste \"Wo BusyBee seine Dateien ablegt\"." }
        ] }
    ],
    helpTitle: "Wenn etwas nicht klappt",
    help: [
      { q: "Im Fenster steht \"Please close Revit first\"",
        a: "Revit läuft noch, manchmal ohne sichtbares Fenster. Schließ es oder beende Revit im Task-Manager und starte den Installer noch einmal." },
      { q: "Im Fenster steht \"Please extract the whole ZIP first\" oder \"BusyBee.bundle was not found\"",
        a: "Der Installer wurde direkt aus der ZIP-Datei gestartet, oder es wurden nur einzelne Dateien kopiert. Entpack die ganze ZIP-Datei und starte ihn aus dem entpackten Ordner." },
      { q: "Windows zeigt vor dem Start eine Warnung",
        a: "Windows markiert Dateien, die per E-Mail oder aus dem Internet kommen. Prüf, ob die ZIP-Datei von Sascha stammt. Blocken die Firmeneinstellungen den Installer, sag Sascha Bescheid." },
      { q: "Die Registerkarte BusyBee erscheint nicht in Revit",
        a: "BusyBee läuft nur in Revit 2025 und 2026. Hat Revit nach dem Laden gefragt und du hast [[Nicht laden]] gewählt, schließ Revit, starte es neu und wähl [[Immer laden]]. Fehlt die Registerkarte dann immer noch, starte den Installer erneut und schick Sascha einen Screenshot des schwarzen Fensters." },
      { q: "BusyBee zeigt einen Fehler oder verhält sich seltsam",
        a: "Schick Sascha eine kurze Notiz, was du gemacht hast, und die heutige Protokolldatei aus `%LOCALAPPDATA%\\BusyBee\\logs`." }
    ],
    filesTitle: "Wo BusyBee seine Dateien ablegt",
    filesLead: "Füg einen Pfad in die Adresszeile des Datei-Explorers ein, um ihn zu öffnen.",
    filesHead: ["Ordner", "Was drin ist"],
    files: [
      ["%APPDATA%\\Autodesk\\ApplicationPlugins\\BusyBee.bundle", "Das Add-in selbst, für beide Revit-Versionen. Installieren ersetzt es, Deinstallieren entfernt es."],
      ["%APPDATA%\\BusyBee", "Deine Einstellungen: Sprache, Anordnung des Bereichs, Kollisionsstatus, Prüfsets der Modellprüfung (in `ModelCheck`), Rezepte, die Regeln der Raumliste und der Verlauf von ID auswählen."],
      ["%LOCALAPPDATA%\\BusyBee\\logs", "Fehlerprotokolle, eine Datei pro Tag, 14 Tage lang aufbewahrt. Schick die heutige Datei mit, wenn du einen Fehler meldest."]
    ]
  },

  start: {
    title: "Schnellstart",
    lead: "Deine ersten zehn Minuten mit BusyBee. BusyBee muss in Revit 2025 oder 2026 installiert sein; falls noch nicht, fang mit der Seite Installation an.",
    steps: [
      { h: "BusyBee-Bereich öffnen",
        p: "Öffne in Revit die Registerkarte BusyBee und klick auf [[BusyBee Manager]]. Der Bereich dockt neben dem Projektbrowser an. Du kannst ihn wie jeden Revit-Bereich verschieben. Seine vier Reiter TGA, Parameter, Ansichten und Prüfen haben je ein paar Gruppen für eine Aufgabe, etwa Kollisionen oder Anforderungen. Jedes Werkzeug hat außerdem eine eigene Schaltfläche auf der Registerkarte BusyBee, du kannst es also auch ohne den Bereich öffnen." },
      { h: "Sprache wählen",
        p: "Mit der Flagge unten rechts im Bereich schaltest du BusyBee zwischen Deutsch und Englisch um. Das gilt sofort und bleibt gespeichert. Deine Revit-Sprache spielt keine Rolle: BusyBee funktioniert mit beiden." },
      { h: "Eine Ansicht mit den richtigen Elementen öffnen",
        p: "Die meisten Werkzeuge arbeiten mit den Elementen der aktiven Ansicht. Öffne vorher eine 3D-Ansicht, einen Grundriss oder Schnitt, der diese Elemente zeigt. Schreibwerkzeuge ändern nichts, wenn die Ansicht keine Modellelemente zeigt." },
      { h: "Werkzeug öffnen und einrichten",
        p: "Wähl einen Reiter, klapp eine Gruppe auf und klick auf den Namen eines Werkzeugs, um sein Fenster zu öffnen. Der Pfeil rechts zeigt vorher eine kurze Beschreibung. Um ein Werkzeug schnell zu finden, tipp einen Teil seines Namens ins Suchfeld oben im Bereich, auf Deutsch oder Englisch. Die Fenster bleiben offen, während du in Revit weiterarbeitest." },
      { h: "Auf Starten klicken",
        p: "Jedes Werkzeug hat unten rechts eine gelbe Schaltfläche [[Starten]]. Lange Läufe zeigen ein Fortschrittsfenster mit [[Abbrechen]]. Jede Änderung ist ein einziger Rückgängig-Schritt in Revit, Strg+Z nimmt also einen ganzen Lauf zurück." },
      { h: "Einrichtung fürs Projekt speichern",
        p: "Mit [[Projekt speichern]] legst du die Einstellungen aller offenen Werkzeuge in einem Ordner ab, zum Beispiel neben dem Modell. Beim nächsten Mal klickst du auf [[Projekt öffnen]] und wählst diesen Ordner." }
    ],
    goodToKnow: "Gut zu wissen",
    notes: [
      "Mit dem Stern neben einem Werkzeug landet es oben im Bereich unter Favoriten. Darunter stehen deine drei zuletzt verwendeten Werkzeuge.",
      "Jedes Werkzeug kann ein Tastenkürzel bekommen: In Revit unter Ansicht > Benutzeroberfläche > Tastaturbefehle nach BusyBee suchen.",
      "Die Sonne oder der Mond oben im Bereich wählt ein helles, dunkles oder zu Revit passendes Design.",
      "Manche große Fenster, etwa Kollisionsprüfung und BCF Viewer, docken mit der Schaltfläche ⇥ in Revit an.",
      "Revit fragt einmal, ob BusyBee geladen werden soll, das Add-in nicht signiert ist. Wähl [[Immer laden]].",
      "Während ein Werkzeug läuft, ist Revit selbst beschäftigt. Das Fortschrittsfenster reagiert trotzdem, Abbrechen greift nach dem aktuellen Element.",
      "Probleme? Schick Sascha eine kurze Notiz und die heutige Protokolldatei aus `%LOCALAPPDATA%\\BusyBee\\logs`."
    ]
  },

  tools: {
    "parameter-automation": {
      name: "Parameter-Automatisierung",
      tagline: "Parameter nach Regeln füllen, die sich wie Sätze lesen, mit Vorschau und der Bewertung der Modellprüfung, bevor etwas geschrieben wird.",
      summary: "Ein Vollbild-Werkzeug zum Füllen von Parametern. Ein Rezept ist eine Liste von Regeln, die von oben nach unten laufen. Jede Regel liest sich als Satz, zum Beispiel \"Fülle ALG_Element in den Filtersets HKLS_Rohr* mit HKLS_Rohrleitung, nur wo leer oder ungültig\", und entsteht in vier Schritten: welcher Parameter, welche Elemente, woher der Wert kommt und was überschrieben werden darf. Werte kommen aus einem festen Wert, einer Tabelle, einem anderen Parameter, einer Formel, dem Raum, der Ebene, dem Raster, verbundenen Elementen, einem Zähler oder dem, was Revit misst. Die Vorschau listet jeden Wert mit jetzt → neu, und die Bewertungskarte zeigt die Bewertung der Modellprüfung jetzt und nach dem Schreiben. Sie ersetzt die klassische Parameter-Automatisierung und die Raumparameter.",
      when: [
        "Alles füllen, was die Modellprüfung als fehlend findet, soweit das Modell es weiß.",
        "Raum, Geschoss oder Rasterposition in jedes Element schreiben (was früher die Raumparameter gemacht haben).",
        "Formteile das System und die Größe der Rohre und Kanäle um sie herum übernehmen lassen.",
        "IFC-Basismengen schreiben (Länge, Breite, Höhe, Durchmesser, Gewicht), die die LOIN verlangt."
      ],
      steps: [
        "[[Parameter-Automatisierung]] in der Gruppe Parameter befüllen auf dem Reiter Parameter oder im Menüband klicken. Ein [[Rezept]], das [[Prüfset]], für das es füllt, und die LPH wählen.",
        "[[Modell]], [[Ansicht]] oder [[Auswahl]] wählen und [[Neu lesen]] klicken. Die Bewertungskarte zeigt die Bewertung der Modellprüfung jetzt und nach dem Schreiben.",
        "Eine Regel anklicken, um sie zu bearbeiten, oder [[Regel hinzufügen]]. Schritt 1 ist der Parameter (Exemplar oder Typ), Schritt 2 die Elemente (Filtersets, Kategorien, Bedingungen; der Editor zählt sie), Schritt 3 die Herkunft des Werts, Schritt 4, was überschrieben werden darf.",
        "[[Vorschau]] öffnen: jeder Wert mit jetzt → neu, seinem Status (wird geschrieben, schon richtig, kein Wert gefunden, nicht erlaubt, Konflikt am Typ, schreibgeschützt) und warum. Zeilen abhaken, filtern, suchen, in Revit zeigen oder die Vorschau nach Excel geben.",
        "[[n Werte schreiben]] klicken. Das ist ein Rückgängig-Schritt in Revit, und der Verlauf listet, was geschrieben wurde. Eine offene Modellprüfung prüft von selbst neu.",
        "[[Vorschläge]] listet Regeln, die aus dem Modell gelernt sind: Wo die meisten gefüllten Elemente eines Filtersets übereinstimmen, schlägt BusyBee eine Regel für die leeren vor. Angewendet wird erst, wenn du sie hinzufügst."
      ],
      settings: [
        ["Wertquellen", "Fester Wert; Tabelle (Wert eines anderen Parameters → Wert, mit Platzhaltern und Zeilen aus dem Modell); anderer Parameter oder ein Teil davon; Formel mit Platzhaltern wie `{Family}`, `{Level}`, `{RoomNumber}` oder `{Grid}`; Raum oder MEP-Raum, auch aus Verknüpfungen; Ebene, mit Bereichen wie \"von U02 bis U01 schreibe U02\"; Rasterposition; verbundene Elemente; Zähler; gemessen."],
        ["Gemessen", "Länge, Breite, Höhe und Durchmesser in mm oder Gewicht in kg, wie Revit sie am Element misst. Rohre, Kanäle, Trassen und Träger entlang ihrer Achse, Familien aus ihrer Grundfläche; der Rohrdurchmesser ist der äußere; das Gewicht ist Volumen × Dichte je Material. [[+ IFC-Basismengen]] ergänzt eine Gruppe aus fünf Regeln für die Parameter, die die LOIN exportiert."],
        ["Was überschrieben werden darf", "Leere und ungültige Werte (vorgegeben: leere und solche, die das Prüfset nicht erlaubt), nur leere Werte oder jeden Wert."],
        ["Regelgruppen", "Regeln können in benannten Gruppen liegen, die auf- und zuklappen; das Kästchen einer Gruppe schaltet alle ihre Regeln an oder aus. Regeln lassen sich zwischen Gruppen ziehen."],
        ["Neue Werte in der Ansicht", "Färbt die Elemente der gewählten Regel nach dem Wert, den sie schreiben würde, bevor etwas geschrieben wird. Elemente, die ihren Wert behalten, sind grau, solche, die nicht gefüllt werden können, rot."],
        ["Rezepte", "Ein Standardrezept für die LOIN kommt mit BusyBee. Eigene anlegen, duplizieren, in einem Teamordner ablegen, exportieren oder die Einstellungen der klassischen Parameter-Automatisierung, der Raumparameter und der Ebenenzuordnung importieren."],
        ["Aus der Modellprüfung", "[[Automatisch füllen…]] unter Beheben in der Modellprüfung öffnet die Parameter-Automatisierung mit einer Regel für Parameter und Filterset der markierten Zeilen."]
      ],
      tips: [
        "Ein Zahl-Parameter, den Gemessen füllt, bekommt \"1234 mm\", damit Revit Millimeter liest, egal welche Projekteinheiten gelten.",
        "Bringen neue Werte Elemente in Filtersets, kommen neue Prüfungen dazu, und die Bewertung kann nach dem Schreiben sinken. Die Zeile unter der Bewertung sagt, wann das passiert.",
        "Das klassische Werkzeug gibt es noch: [[Alte Werkzeuge anzeigen]] unter Über BusyBee einschalten."
      ],
      issues: [],
      shots: [{ src: "param-automation.webp", alt: "Parameter-Automatisierung: links ein Rezept mit Regeln, in der Mitte der Regeleditor, rechts die Bewertung der Modellprüfung jetzt und nach dem Schreiben" }]
    },

    "parameter-automation-classic": {
      name: "Parameter-Automatisierung (klassisch)",
      tagline: "Parameter mit WENN- und SONST-WENN-Regeln oder Formeln füllen und jede Änderung vor dem Schreiben prüfen.",
      summary: "Liest einen Quellparameter, prüft ihn gegen eine oder mehrere Bedingungen und schreibt einen Wert in einen Zielparameter. Der Wert kann fester Text sein oder eine Formel wie `{Ebene}-{Kennzeichen}`. Die Regeln sind in Kategoriegruppen organisiert, eine Einrichtung kann also Luftkanäle, Rohre und Formteile gleichzeitig abdecken. Bevor etwas geschrieben wird, zeigt eine Vorschau jede Änderung.",
      when: [
        "Kommentare, Kennzeichen oder einen Projektparameter aus einem anderen Parameter füllen, etwa aus Ebene oder Systemname.",
        "Werte aus anderen Parametern zusammensetzen, zum Beispiel Türnummern als `{Ebene}-{Kennzeichen}`.",
        "Kürzel in lesbare Werte übersetzen, zum Beispiel SA_F → Zuluft.",
        "Nur die leeren Werte in einem Modell füllen, das jemand anderes angefangen hat."
      ],
      steps: [
        "Öffne eine Ansicht mit den Elementen, die du bearbeiten willst.",
        "Wähl unter [[Kategorie]] eine Kategorie und klick auf [[+ Neue Kategoriegruppe]]. Mit [[+ Kategorie hinzufügen]] nimmst du weitere Kategorien in dieselbe Gruppe.",
        "Klick auf [[+ Parameter-Zuordnung]]. Wähl den [[Quellparameter]], der gelesen wird, und den [[Zielparameter]], der geschrieben wird.",
        "Wähl unter [[Bedingte Regeln]] einen Operator wie [[ist gleich]] oder [[enthält]], gib den gesuchten Wert ein und nach dem Pfeil den Wert, der geschrieben wird. Der Wert darf `{Parameter}`-Formeln enthalten.",
        "Mit [[+ Bedingung hinzufügen]] kommen weitere Fälle dazu. Sie werden als SONST-WENN von oben nach unten geprüft; der erste Treffer gilt.",
        "Klick auf [[Starten]]. Noch wird nichts geschrieben: Eine Vorschau listet jedes Element, dessen Wert sich ändern würde, mit dem Wert jetzt und nach dem Schreiben. Ein Doppelklick auf eine Zeile wählt das Element aus und zoomt hin.",
        "Klick auf [[Änderungen schreiben]], um sie zu schreiben, oder schließ die Vorschau, dann bleibt das Modell unverändert. Eine Zusammenfassung zeigt, was geändert wurde, und ein Strg+Z nimmt den ganzen Lauf zurück."
      ],
      settings: [
        ["Operatoren", "ist gleich, ist ungleich, größer oder kleiner als (auch mit gleich), enthält, beginnt mit, endet mit und deren Gegenteile, hat einen Wert, hat keinen Wert. Größer und kleiner vergleichen Zahlen, auch wenn Revit Einheiten anzeigt."],
        ["Formeln", "`{Ebene}-{Kennzeichen}` gibt jedem Element seinen eigenen Wert, etwa EG-101. Jeder Parameter des Elements oder seines Typs geht, mit dem Namen, den Revit anzeigt. `{Ebene}` funktioniert auch in englischem Revit und `{Level}` in deutschem. Für eine geschweifte Klammer schreibst du `{{` oder `}}`. Fehlt einem Element ein Parameter aus der Formel, steht es in der Vorschau als Nicht schreibbar und bleibt unverändert."],
        ["Zahlen und Einheiten", "Werte werden gelesen wie in der Eigenschaftenpalette: 2500 nutzt die Projekteinheit, 2500 mm, 2,5 m oder 8' 2\" die eingegebene Einheit. Eine unpassende Einheit, etwa kg bei einer Länge, steht als Nicht schreibbar da. Ja/Nein-Parameter verstehen Ja, Nein, Yes und No."],
        ["Typparameter", "Werden einmal pro Typ geschrieben. Bräuchten die Exemplare eines Typs unterschiedliche Werte, etwa Türen eines Typs auf zwei Ebenen, bleibt der Typ unverändert und steht als Typ übersprungen da."],
        ["Gleichbleibende Werte zeigen", "In der Vorschau. Werte, die sich nicht ändern würden, sind ausgeblendet, bis du das anhakst."],
        ["Nur leere Parameter beschreiben", "In den Einstellungen (Zahnrad). Überspringt Elemente, deren Zielparameter schon einen Wert hat. Gilt auch für Typparameter."],
        ["Konfiguration speichern / laden", "Speichert die Regeln als Datei, damit du sie in einem anderen Projekt wiederverwenden kannst."]
      ],
      tips: [
        "Das alte Werkzeug, seit 1.98.2 standardmäßig ausgeblendet: [[Alte Werkzeuge anzeigen]] unter Über BusyBee einschalten. Neue Einrichtungen gehören in die neue Parameter-Automatisierung, die die Einstellungen dieses Werkzeugs importieren kann.",
        "Mit dem Kopiersymbol duplizierst du eine Kategoriegruppe als Ausgangspunkt für ähnliche Regeln.",
        "Geschrieben wird mit den Regeln, wie sie beim Klick auf Starten waren. Änderst du sie, während die Vorschau offen ist, ändert das nichts am Ergebnis.",
        "Fährst du mit der Maus über ein Wertefeld, erscheint eine kurze Hilfe zu Formeln.",
        "Willst du viele Werte lieber von Hand ändern, klick unten auf [[Excel…]]: Das öffnet die Registerkarte Parameter von Bauteillisten in Excel."
      ],
      issues: ["type-param-writes", "english-messages", "reports-english"],
      shots: [
        { src: "param-rules.webp", alt: "Parameter-Automatisierung schreibt den Systemtyp in Kommentare: WENN Zuluft ergibt SA-{Level}, SONST WENN Abluft ergibt RA-{Level}" },
        { src: "param-preview.webp", alt: "Die Vorschau zeigt jeden Luftkanal mit dem Wert, den die Regel schreibt, etwa SA-L3 und RA-L3" }
      ]
    },

    "spatial-parameters": {
      name: "Räume, Raster & Ebenen",
      tagline: "Den Raum, die Rasterposition oder den Ebenenbereich in jedes Element schreiben.",
      summary: "Ein Fenster mit drei Reitern. Die Raum-Zuordnung findet den Raum oder MEP-Raum, in dem ein Element liegt, und schreibt Nummer und Name, auch aus Räumen in verknüpften Modellen. Die Raster-Zuordnung findet die nächsten Rasterlinien oder den Schnittpunkt und schreibt sie als Text, etwa C-4. Die Ebenen-Zuordnung schreibt für jeden Bereich zwischen zwei Ebenen einen Wert deiner Wahl. Bevor etwas geschrieben wird, zeigt eine Vorschau jeden alten und neuen Wert.",
      when: [
        "Türen, Möbeln, Sanitärobjekten oder TGA-Auslässen Raumnummern für Bauteillisten geben.",
        "Tragwerks- oder TGA-Elementen eine Achsangabe geben.",
        "Elemente mit Geschoss- oder Zonennamen versehen oder einen hohen Schacht oder Steigstrang nach Ebenen aufteilen."
      ],
      steps: [
        "Hak unter [[Zielkategorien]] die Kategorien an. Sie bleiben angehakt, wenn du den Reiter wechselst.",
        "Für Räume: Öffne [[Raum-Zuordnung]], wähl ein [[Parameterformat]], den oder die Zielparameter und den [[Referenzpunkt-Modus]]: Mitte, Unterkante oder Oberkante des Elements.",
        "Für Raster: Öffne [[Raster-Zuordnung]], wähl den Zielparameter und einen [[Erkennungsmodus]]. Für Rasterschnittpunkte legst du das Format fest, zum Beispiel `[X-Grid]-[Y-Grid]`.",
        "Für Ebenen: Öffne [[Ebenen-Zuordnung]], wähl den [[Zielparameter]] und einen [[Räumlicher Erkennungsmodus]]. Klick für jeden Bereich auf [[+ Bereich hinzufügen]] und leg die beiden Ebenen und den [[Parameterwert]] fest. Weiter oben stehende Bereiche gewinnen bei Überlappung; ordne sie per Ziehen oder mit den Pfeilen.",
        "Klick auf [[Starten]]. Die Vorschau zeigt jeden Wert, der sich ändern würde, alt und neu. Mit [[Schreiben]] wird geschrieben; schließt du die Vorschau, ändert sich nichts.",
        "In der Ebenen-Zuordnung färbt [[Nach Wert färben]] das Ergebnis in der Ansicht ein."
      ],
      settings: [
        ["Parameterformat", "Nummer und Name in einem Parameter, nur Nummer, nur Name oder Nummer und Name in zwei getrennten Parametern."],
        ["Rasterschnittpunkt", "Schreibt den nächsten Schnittpunkt zweier Rasterlinien im festgelegten Format."],
        ["Nächstgelegene Rasterlinie", "Schreibt die nächste einzelne Rasterlinie."],
        ["Nächste Rasterlinie links und unten", "Schreibt die nächste Rasterlinie links und unterhalb, so wie Rasterfelder oft benannt werden."],
        ["Schwerpunkt / Unterkante / Oberkante", "Ebenen-Zuordnung: Der Mittelpunkt, der tiefste oder der höchste Punkt des Elements entscheidet."],
        ["Vollständig enthalten / Schneidet", "Ebenen-Zuordnung: Das Element muss ganz im Bereich liegen, oder jede Überlappung zählt."],
        ["Nur leere Parameter beschreiben", "In den Einstellungen (Zahnrad), für alle drei Reiter."],
        ["Konfig. speichern / laden", "Eine Datei enthält alle drei Reiter, die angehakten Kategorien und den offenen Reiter. Ältere Dateien von Raum- & Achsenparametern oder vom früheren Fenster Ebenen-Zuordnung lassen sich weiter laden."]
      ],
      tips: [
        "Ein altes Werkzeug, seit 1.98.2 standardmäßig ausgeblendet: [[Alte Werkzeuge anzeigen]] unter Über BusyBee einschalten. Raum, Ebene und Rasterposition schreibt jetzt die Parameter-Automatisierung, die diese Einstellungen importieren kann.",
        "Rohr- und Kanaldämmung bekommt denselben Wert wie ihr Rohr oder Kanal, wenn sie einen Parameter dieses Namens hat.",
        "Liegt der Mittelpunkt nicht in einem Raum, versucht BusyBee auch die Enden, die Anschlüsse und kleine Versätze.",
        "Räume werden in der Phase des Elements gesucht.",
        "Liegt ein Element in keinem Raum des geöffneten Modells, sucht BusyBee in allen geladenen Verknüpfungen, in der Phase der Verknüpfung mit demselben Namen wie die der Ansicht. So kann ein TGA-Modell die Raumnummern der Architektur schreiben. Die Zusammenfassung zeigt, wie viele aus Verknüpfungen kamen.",
        "Ebenen werden mit der Projekthöhe verglichen, ein angehobener Projektbasispunkt ergibt also richtige Ergebnisse. Mit „Vollständig enthalten“ findest du Elemente, die über eine Ebene hinausgehen: Sie bekommen keinen Wert.",
        "Typparameter werden einmal pro Typ geschrieben. Brauchen seine Exemplare verschiedene Werte, bleibt der Typ unverändert und wird im Ergebnis genannt.",
        "Die Ebenen-Zuordnung war früher ein eigenes Fenster mit eigener Schaltfläche; seit 1.38 ist sie der dritte Reiter hier."
      ],
      issues: ["spatial-linked-rooms", "type-param-writes"],
      shots: [
        { src: "spatial-room.webp", alt: "Räume, Raster & Ebenen auf dem Reiter Raum-Zuordnung" },
        { src: "spatial-grid.webp", alt: "Räume, Raster & Ebenen auf dem Reiter Raster-Zuordnung mit dem Format [X-Grid]-[Y-Grid]" },
        { src: "level-mapping.webp", alt: "Ebenen-Zuordnung mit drei Höhenbereichen, die Garage, Retail und Lobby in Kommentare schreiben" }
      ]
    },

    "color-by-parameter": {
      name: "Farbe nach Parameterwert",
      tagline: "Auswahl oder ganze Ansicht nach einem Parameter einfärben, mit der Legende im selben Fenster.",
      summary: "Gibt jedem Wert eines Parameters eine eigene Farbe in der aktiven Ansicht, für die ausgewählten Elemente oder für alles, was die Ansicht zeigt. Zahlen lassen sich in Bereiche gruppieren und laufen von Blau (niedrig) bis Rot (hoch). Die Legende sitzt im selben Fenster: Sie listet jeden Wert mit Anzahl, wählt und isoliert nach Wert, und du kannst eigene Farben wählen. Speichere eine Einfärbung als Vorlage oder mach aus der Legende Revit-Ansichtsfilter, die im Projekt bleiben.",
      when: [
        "Auf einen Blick sehen, welche Elemente ein System, eine Phase oder eine Feuerwiderstandsklasse teilen.",
        "Lücken finden: Leere Werte und Elemente ohne den Parameter bekommen eine eigene Zeile.",
        "Geschwindigkeits-, Größen- oder Flächenbereiche zeigen.",
        "Eine Einfärbung als Ansichtsfilter im Projekt behalten, für Pläne und Kollegen."
      ],
      steps: [
        "Unter [[Einfärben]] wählst du [[Auswahl]] oder [[Ganze Ansicht]]. Das Fenster liest die Auswahl oder die Ansicht beim Öffnen, [[↻]] liest sie neu. Für die ganze Ansicht grenzt du mit den Kategorien ein.",
        "Wähl einen [[Parameter]]. Mit [[Alle Parameter anzeigen (auch nicht gemeinsam genutzte)]] siehst du mehr als die gemeinsamen.",
        "Für einen Zahlenparameter wählst du [[Eine Farbe je Wert]] oder [[Bereiche]]: eine Anzahl gleicher Stufen oder [[Eigene Grenzen]] wie `2,5; 5; 10`, in den Einheiten, die Revit zeigt.",
        "Klick auf [[Einfärben]]. Die Einstellungen klappen zu einer Zeile zusammen, und die Legende füllt das Fenster. Ein Klick auf die Zeile ([[Ändern]]) öffnet sie wieder.",
        "Klick in der Legende auf Zeilen, um ihre Elemente auszuwählen (Strg oder Umschalt für mehrere), und nutz [[Isolieren]] oder [[Isolierung aufheben]]. Ein Klick auf ein Farbfeld gibt dem Wert eine eigene Farbe.",
        "Um die Einfärbung zu behalten, gib unter [[Vorlage]] einen Namen ein und klick auf [[Speichern]], oder klick auf [[Als Ansichtsfilter anlegen]].",
        "Mit [[Zurücksetzen]] bekommen die Elemente ihr vorheriges Aussehen zurück."
      ],
      settings: [
        ["Farben", "Textwerte bekommen deutlich verschiedene Farben, und derselbe Wert bekommt beim nächsten Mal dieselbe Farbe. Zahlen laufen von Blau nach Rot. Eine selbst gewählte Farbe ist mit ✎ markiert, [[Automatische Farbe]] setzt sie zurück."],
        ["Reihenfolge der Legende", "Von niedrig nach hoch oder von A bis Z, dann (leer), dann (Parameter fehlt) für Elemente ohne den Parameter."],
        ["Vorlage", "Behält Parameter, Gruppierung und jede Farbe unter einem Namen. Wählst du sie später, wird der aktuelle Umfang genauso eingefärbt. Derselbe Name ersetzt die alte Vorlage."],
        ["Als Ansichtsfilter anlegen", "Legt für jede Zeile der Legende einen Revit-Ansichtsfilter mit ihrer Farbe an und fügt ihn der Ansicht hinzu. Die Filter heißen `BusyBee - <Parameter> - <Wert>`, folgen späteren Wertänderungen und lassen sich unter Sichtbarkeit/Grafiken → Filter bearbeiten. Ein erneuter Lauf aktualisiert sie."],
        ["Zurücksetzen", "Stellt die vorherigen Farben jedes Elements wieder her, auch deine manuellen. Nach einem Revit-Neustart hat BusyBee keine Aufzeichnung und fragt, bevor es die Ansicht leert."]
      ],
      tips: [
        "Steuert eine Ansichtsvorlage die Filter der Ansicht, füg die Filter dort hinzu oder nimm den Haken bei Filter in der Vorlage raus.",
        "Manche Kategorien lassen sich nicht nach jedem Parameter filtern. Diese Elemente behalten ihre Elementfarbe, und BusyBee sagt, wie viele es sind.",
        "Der Reiter Ebenen-Zuordnung in Räume, Raster & Ebenen hat eine Schaltfläche „Nach Wert färben“, die dieses Fenster mit seiner Legende öffnet."
      ],
      issues: ["color-repeat"],
      shots: [
        { src: "color-by-param.webp", alt: "Luftkanäle und Luftdurchlässe auf L3 nach Systemtyp eingefärbt, mit der Legende im Fenster" },
        { src: "color-by-param-clip.webp", clip: true, alt: "Ein Parameter färbt die Ansicht sofort ein; Zurücksetzen gibt den Elementen ihr normales Aussehen zurück" }
      ]
    },

    "clash-detection": {
      name: "Kollisionsprüfung",
      tagline: "Harte Kollisionen und Abstandsprobleme finden, zwischen Läufen verfolgen, als BCF exportieren und Durchbrüche setzen.",
      summary: "Prüft eine Gruppe von Kategorien gegen eine andere: im Hauptmodell, gegen ein verknüpftes Modell, gegen alle Verknüpfungen auf einmal oder eine Verknüpfung gegen eine andere. Typische Fehlmeldungen werden ignoriert: verbundene Kanal- und Rohrstrecken, Dämmung, gehostete Bauteile, verschachtelte Familien und verbundene Geometrie. Du kannst die Einrichtung als Test speichern, siehst, welche Kollisionen seit dem letzten Lauf neu oder gelöst sind, gibst jeder Kollision einen Status (Offen, In Bearbeitung, Behoben, Geschlossen), exportierst sie als BCF oder CSV und setzt Durchbrüche, wo Kanäle und Rohre Wände und Decken kreuzen. Verknüpfte oder importierte 3D-DWGs lassen sich auch prüfen, und das Fenster dockt wie ein Bereich in Revit an.",
      when: [
        "Kanäle und Rohre vor einer Koordinationsbesprechung gegen Decken und Wände prüfen.",
        "Das Lüftungsmodell gegen das Tragwerksmodell prüfen, ohne eines der beiden zu öffnen.",
        "Enge Stellen mit einer Abstandsprüfung finden, zum Beispiel 50 mm um Kabeltrassen.",
        "Sehen, was sich seit dem Lauf letzte Woche geändert hat, und die offenen Kollisionen als BCF an BIMcollab, Solibri, Navisworks oder Revizto geben.",
        "Im Architekturmodell die Durchbrüche für die verknüpften Kanäle der TGA setzen."
      ],
      steps: [
        "Willst du eine gespeicherte Einrichtung nutzen, wähl sie oben links unter [[Test]]. Sonst richtest du die Prüfung so ein:",
        "Wähl unter [[1. Primärkategorien in]], woher die Primärelemente kommen, [[Hauptmodell]] oder eine Verknüpfung, und hak ihre Kategorien an, zum Beispiel Luftkanäle und Luftkanalformteile.",
        "Wähl unter [[2. Kollision mit]] das Modell, gegen das geprüft wird: [[Hauptmodell]], eine Verknüpfung oder [[All Linked Models]]. Hak dann die Kategorien an, zum Beispiel Geschossdecken und Wände. Verknüpfte oder importierte 3D-DWGs stehen als eigene Modelle da, \"DWG: Name\".",
        "Wähl unter [[3. Kollisionsmodus & Toleranz]] [[Harte Kollision]] oder [[Abstand (Weich)]] und trag den Abstand in mm ein.",
        "Klick auf [[Starten]]. Die Statuszeile zeigt, wie viele Kollisionen seit dem letzten Lauf mit denselben Einstellungen neu, weiterhin da und gelöst sind, und wie lange der Lauf gedauert hat.",
        "Klick auf ein Ergebnis, um beide Elemente zu sehen. Mit [[3D-Zoom]], [[Elemente isolieren]], [[3D-Schnittbereich]] oder [[Elemente einfärben]] schaust du es dir an. Neue Kollisionen haben ein blaues NEU, und [[Filter]] → [[Nur neue]] zeigt nur diese.",
        "Mit [[In Ansicht zeigen]] bekommt jede gelistete Kollision ein rotes Dreieck in der Ansicht. Ein Klick auf ein Dreieck springt zu dieser Kollision in der Liste. Die Dreiecke folgen dir in andere Grundrisse, Schnitte und 3D-Ansichten, bis du auf [[Markierungen aus]] klickst.",
        "Gib Kollisionen mit der Status-Schaltfläche einen Status oder drück in der Liste 1 bis 4: Offen, In Bearbeitung, Behoben, Geschlossen. Die Leertaste schließt eine Kollision oder öffnet sie wieder. Ergänz bei Bedarf eine Notiz. [[Filter]] → [[Erledigte ausblenden]] nimmt behobene und geschlossene Kollisionen aus der Liste.",
        "Teil das Ergebnis mit [[BCF-Export]] oder [[CSV-Export]], oder sichere es mit [[Datei]] → [[Kollisionen speichern]]. Um die Einrichtung fürs nächste Mal zu behalten, gib unter [[Test]] einen Namen ein und klick auf Speichern.",
        "Für Durchbrüche filterst du die Liste auf die gewünschten Kollisionen und klickst auf [[Durchbrüche setzen]]."
      ],
      settings: [
        ["Die Kollisionsliste", "Jede Zeile zeigt einen Statuspunkt (gelb offen, blau in Bearbeitung, honiggelb behoben, grün geschlossen), ein kurzes Kategorie-Etikett, den Typnamen, die Element-ID und wie tief die Kollision geht: rot ab 50 mm, gelb ab 10 mm. Sortier sie nach Tiefe, Name oder ID. Fahr mit der Maus über eine Zeile für Familie und Typ."],
        ["Harte Kollision", "Elemente überschneiden sich mindestens um die Toleranz."],
        ["Abstand (Weich)", "Elemente kommen sich näher als der Abstand, auch ohne Berührung."],
        ["All Linked Models", "In der Liste der Zielmodelle. Prüft die Primärelemente in einem Lauf gegen alle geladenen Verknüpfungen. Die Listen enthalten auch Kategorien, die nur eine Verknüpfung hat."],
        ["Test", "Benannte Einstellungen aus Kategorien, Modellen, Modus, Toleranz und Prüfbereich, gespeichert neben dem Modell in `<Modell>.BusyBeeClashTests.json`. So sieht das ganze Team dieselben Tests. Sie funktionieren in deutschem und englischem Revit."],
        ["NEU, weiterhin, gelöst", "Jeder Lauf wird mit dem vorigen Lauf mit denselben Einstellungen in derselben Ansicht verglichen. Der Link N gelöst listet die Kollisionen, die weg sind. Abgebrochene Läufe und Läufe nur auf ausgewählten Elementen werden nicht verglichen."],
        ["BCF-Export", "Schreibt die angezeigten Kollisionen als BCF-2.1-Datei, ein Thema pro Kollision mit Kameraansicht und beiden Elementen. Suche, Kategoriefilter, Erledigte ausblenden und Nur neue bestimmen, was hineinkommt. Der Status jeder Kollision wird ihr BCF-Status, und ein erneuter Export aktualisiert dieselben Themen, statt Kopien anzulegen. Im [[BCF-Viewer]] kannst du die Datei prüfen."],
        ["Bilder im BCF-Export", "In den Einstellungen (Zahnrad), standardmäßig aus. Gibt jeder Kollision im BCF eine Nahaufnahme nur der beiden Elemente, grün und rot mit dünnen Linien, sodass BIMcollab, Solibri und der BCF-Viewer sie zeigen. Etwa eine Sekunde pro Kollision, mit Abbrechen, das die bisherigen Bilder behält. Die Hilfsansichten werden wieder entfernt, und nichts landet in der Rückgängig-Liste."],
        ["In Ansicht zeigen", "Rote Warndreiecke über allem anderen, in Grundrissen, Schnitten und 3D-Ansichten (nicht perspektivisch). Fahr über eines, um beide Elemente zu sehen, ein Klick wählt die Kollision in der Liste. Beim Verschieben, Zoomen oder Drehen verschwinden sie und kommen wieder, sobald die Ansicht stillsteht. Sie werden nur auf den Bildschirm gezeichnet, im Modell entsteht nichts. Kollisionen, die der Listenfilter ausblendet, bekommen kein Dreieck."],
        ["Durchbrüche setzen", "Setzt für jede Kollision der Liste, bei der ein Luftkanal, Rohr, eine Kabeltrasse oder ein Leerrohr eine Wand oder Decke des geöffneten Modells kreuzt, einen rechteckigen Durchbruch. Das TGA-Element darf in einer Verknüpfung liegen. Der Durchbruch ist so groß wie das Element plus Abstand auf jeder Seite. Behobene und geschlossene Kollisionen werden übersprungen, ein vorhandener Durchbruch wird nicht doppelt gesetzt, neue Durchbrüche nennen die Kollision in ihren Kommentaren, und ein Strg+Z entfernt alle Durchbrüche eines Klicks."],
        ["Durchbruch-Abstand (mm)", "In den Einstellungen (Zahnrad). Der Abstand zwischen Element und Rand des Durchbruchs, standardmäßig 50 mm."],
        ["Gruppierung", "Flach, nach Primärelement, nach Kategorien, nach Ebene, nach System oder Gemeinsam beheben."],
        ["Gemeinsam beheben", "Fasst Kollisionen zusammen, die man am besten in einem Zug behebt: ein Rohr und seine Dämmung am selben Element, verbundene Teile (Rohr, Formteil, Rohr) am selben Element und Kollisionen, die weniger als 50 cm auseinanderliegen. Die größten Gruppen stehen oben, die Kopfzeile nennt Kategorien und Ebene."],
        ["Status", "Offen, In Bearbeitung, Behoben und Geschlossen, wie in BCF. Die Plaketten sind je Status eingefärbt, und eine Gruppe zeigt den offensten Status ihrer Kollisionen. Freigaben aus älteren Versionen gelten als Geschlossen."],
        ["3D-DWGs", "Geschlossene DWG-Körper werden als Volumen geprüft, offene Netze über ihre Flächen. Jede Kollision nennt die getroffenen DWG-Layer, und Zoomen geht zum Kollisionspunkt. 2D-DWGs und DWGs, die nur in eine Ansicht importiert sind, werden nicht angeboten."],
        ["In Revit andocken", "Die Schaltfläche ⇥ in der Titelleiste macht das Fenster zu einem Revit-Bereich: an einen Rand oder als Reiter neben die Eigenschaften. ⇤ macht wieder ein Fenster daraus. Die Einstellungsspalte lässt sich breiter ziehen."],
        ["Nur sichtbare Objekte prüfen", "In den Einstellungen. Beschränkt beide Seiten auf das, was die aktive Ansicht zeigt."],
        ["Nur ausgewählte Elemente", "In den Einstellungen. Prüft nur die Revit-Auswahl."]
      ],
      tips: [
        "Die Primärelemente kommen immer aus der aktiven Ansicht. Ein Lauf in einer 3D-Ansicht und einer im Grundriss prüfen also unterschiedliche Elemente, und jede Ansicht hat ihren eigenen Verlauf für neu und gelöst.",
        "Status, Tests und Verlauf liegen neben dem Modell, bei Cloud-Modellen in deinem AppData-Ordner. Bei einem späteren Lauf sind sie noch da.",
        "Große Modelle laufen deutlich schneller als früher: Die Geometrie jedes Elements wird nur einmal pro Lauf gelesen.",
        "Jede Rücksetz-Schaltfläche macht ihre eigene Aktion rückgängig: Isolierung aufheben, Schnittbereich zurücksetzen, Farben zurücksetzen. Beim Schließen des Fensters wird die Isolierung ebenfalls aufgehoben."
      ],
      issues: ["openings-limits", "linked-primary", "clash-one-link", "clash-no-bcf", "revit-busy"],
      shots: [
        { src: "clash.webp", alt: "Kollisionsprüfung nach einem Lauf: Luftkanäle gegen Decken und Träger im verknüpften Tragwerksmodell" },
        { src: "clash-markers.webp", clip: true, alt: "In Ansicht zeigen setzt an jede Kollision ein Dreieck in der 3D-Ansicht; ein Klick darauf wählt die Kollision in der Liste" }
      ]
    },

    "model-health": {
      name: "Modellgesundheit",
      tagline: "Das Modell bewerten, häufige Warnungen beheben und Familien, Ansichten und Verknüpfungen aufräumen.",
      summary: "Durchsucht das ganze Projekt und vergibt eine Bewertung von 0 bis 100, die auch großen Modellen gerecht wird, mit dem Verlauf seit der letzten Prüfung. Registerkarten führen dich durch die Warnungen, mit Korrekturen per Klick für häufige, durch ungenutzte Familien und Typen, CAD-Importe, Projektfamilien und nicht platzierte Räume, durch Ansichten und Vorlagen, die niemand nutzt, und durch Verknüpfungen und Koordinaten.",
      when: [
        "Bevor du ein Modell übergibst oder in eine gemeinsame Umgebung hochlädst.",
        "Wenn ein Modell langsam wirkt oder die Datei immer größer wird.",
        "Um Ansichten, Pläne und Vorlagen vor dem Planversand aufzuräumen.",
        "Um zu prüfen, ob Verknüpfungen fixiert sind, einen eigenen Bearbeitungsbereich haben und über gemeinsame Koordinaten sitzen."
      ],
      steps: [
        "Öffne das Werkzeug. Die Prüfung startet von selbst; [[Audit starten]] prüft erneut.",
        "Auf [[Dashboard]] siehst du die Bewertung, die Änderung seit der letzten Prüfung und vier Summen. Fahr mit der Maus über die Bewertung, um zu sehen, was jeder Bereich abgezogen hat. [[Warnungen prüfen]] und [[Bereinigungs-Manager]] springen zu den Details.",
        "Auf [[Warnungen]] filterst du nach Kritisch, Mittel oder Niedrig. Klapp eine Gruppe auf, um die Elemente auszuwählen, hinzuzoomen, zu isolieren oder in einen Schnittbereich zu setzen. Gruppen, die BusyBee beheben kann, haben eine gelbe Schaltfläche im Kopf.",
        "Auf [[Ungenutzte & Familien]] lässt du [[Nur ungenutzte]] aktiv, hakst an, was weg soll, und klickst auf [[Ausgewählte bereinigen]].",
        "Auf [[Modell-Sauberkeit]] löschst du importierte CAD-Dateien, öffnest verknüpfte DWGs in AutoCAD, findest Projektfamilien und entfernst nicht platzierte Räume.",
        "Auf [[Ansichten]] klickst du auf [[Ansichten prüfen]]. Hak an, was du nicht brauchst, und klick auf [[Angehakte löschen]], oder gib Ansichten ohne Vorlage mit [[Vorlage zuweisen]] eine.",
        "Auf [[Verknüpfungen]] klickst du auf [[Verknüpfungen prüfen]]. Hak Verknüpfungen an und behebe sie mit [[Fixieren]], [[Neu laden]], [[Eigener Bearbeitungsbereich]] oder [[Überlagern]].",
        "Teil das Ergebnis mit [[HTML-Bericht exportieren]], [[CSV-Übersicht exportieren]] oder [[Zusammenfassung kopieren]]."
      ],
      settings: [
        ["Bewertung", "Probleme werden an der Größe des Modells gemessen: Warnungen und Projektfamilien je 1.000 Modellelemente, nicht platzierte Räume als Anteil aller Räume, ungenutzte Familien über 30 % und jede importierte CAD-Datei. Jeder Bereich kann nur begrenzt abziehen. Noten: A+ ab 90, A ab 80, B ab 70, C ab 50, D ab 35."],
        ["Verlauf", "Jede Prüfung wird neben dem Modell in `<Modell>.BusyBeeHealthHistory.json` gespeichert, sodass das Team ihn teilt. Die Karte zeigt die Änderung seit der vorigen Prüfung und eine kleine Linie der letzten Bewertungen."],
        ["Korrekturen", "[[Kopien löschen]] für identische Exemplare an derselben Stelle, [[Verbindung lösen]] für verbundene Elemente, die sich nicht berühren, [[Beschriftungen in Räume schieben]] für Raumbeschriftungen außerhalb ihres Raums und [[Eindeutig machen]] für doppelte Kennzeichen und Raumnummern, mit Vorschau der neuen Werte. Jede Korrektur fragt vorher und nennt, was sie ausgelassen hat."],
        ["Ansichten", "Findet Ansichten auf keinem Plan, unbenutzte Ansichtsvorlagen und Filter, Ansichten ohne Vorlage, Kopie-Namen wie „… Kopie 1“, leere Pläne und Namen, die zu keinem deiner Muster passen, etwa `EG*; OG*; Schnitt *`."],
        ["Verknüpfungen", "Zeigt Projektbasispunkt, Vermessungspunkt und geografischen Norden und findet Verknüpfungen, deren Datei fehlt oder nicht geladen ist, die nicht fixiert sind, keinen eigenen Bearbeitungsbereich haben, nicht über gemeinsame Koordinaten sitzen, weit vom Ursprung liegen, doppelt platziert oder zugeordnet statt überlagert sind. Es merkt auch, wenn sich die Koordinaten seit [[Koordinaten merken]] verschoben haben."],
        ["Schweregrad", "Kommt vom Warnungstyp in Revit, nicht vom Text, ist also in deutschem und englischem Revit gleich."],
        ["Systemfamilien-Typen einbeziehen", "Listet auch ungenutzte Wand-, Decken- und andere Systemtypen."]
      ],
      tips: [
        "Bereinigen, Löschen und Korrekturen fragen immer vorher nach und sind jeweils ein Rückgängig-Schritt. Danach wird das Modell neu geprüft.",
        "Verknüpfte CAD-Dateien sind unproblematisch und zählen nicht. Nur importierte CAD-Dateien zählen.",
        "Eine Prüfung innerhalb von 5 Minuten nach der vorigen ersetzt sie, sodass die Prüfung nach dem Bereinigen keinen eigenen Punkt im Verlauf bekommt."
      ],
      issues: ["health-score-size", "health-low-severity"],
      shots: [
        { src: "health-dashboard.webp", alt: "Dashboard der Modellgesundheit mit Gesamtnote und einer Karte pro Bereich" },
        { src: "health-warnings.webp", alt: "Warnungen nach Typ gruppiert mit Elementanzahl" },
        { src: "health-families.webp", alt: "Liste ungenutzter Familien mit Bereinigen-Schaltflächen" },
        { src: "health-views.webp", alt: "Der Reiter Ansichten: Ansichten ohne Plan und ohne Vorlage" },
        { src: "health-links.webp", alt: "Der Reiter Verknüpfungen mit jedem verknüpften Modell, seinem Status und Pfadtyp" }
      ]
    },

    "quality-control": {
      name: "Qualitätskontrolle",
      tagline: "Parameter gegen deine Regeln prüfen und Fehler hervorheben.",
      summary: "Du baust eine Vorlage aus Regeln, etwa „Türkennzeichen müssen gefüllt und eindeutig sein“, „Höhen müssen in einem Bereich liegen“ oder „Feuerwiderstand muss einer aus einer Liste sein“. BusyBee prüft die Elemente der aktiven Ansicht, bewertet die Einhaltung, färbt Fehler ein und listet sie, damit du sie abarbeiten kannst.",
      when: [
        "Vor dem Planversand: Sind alle Kennzeichen, Nummern und Feuerwiderstandsklassen gefüllt?",
        "Doppelte Tür- oder Raumnummern finden.",
        "Größen gegen Grenzen prüfen oder Werte gegen eine Liste erlaubter Werte.",
        "Benennungen per Muster gegen den Bürostandard prüfen."
      ],
      steps: [
        "Klick auf [[+ Neue Regel konfigurieren]]. Gib einen [[Regelname]] ein und wähl die Kategorien.",
        "Wähl den [[Zielparameter-Name]] und eine [[Prüfbedingung]]. Für ein Muster, einen Bereich oder eine Liste erlaubter Werte füllst du das Feld aus, das dann erscheint.",
        "Wähl eine Hervorhebungsfarbe und lass [[Fehler in Ansicht hervorheben]] aktiv.",
        "Klick auf [[Regel zur Vorlage hinzufügen]]. Hak die Regeln an, die laufen sollen.",
        "Klick auf [[Starten]]. Die Befunde erscheinen rechts, nach Kategorie gruppiert.",
        "Ein Klick auf einen Befund wählt das Element aus, ein Doppelklick zoomt hin. Mit [[Mängel isolieren]] siehst du nur die Fehler.",
        "Mit [[Excel…]] speicherst du die Befunde als Arbeitsmappe fürs Team oder als eigene Aufgabenliste.",
        "Am Ende klickst du auf [[Hervorhebungen zurücksetzen]]. Die Regeln sicherst du mit „Vorlage speichern“."
      ],
      settings: [
        ["Wert erforderlich (melden, wenn leer)", "Meldet, wenn der Parameter leer ist."],
        ["Muss leer sein (melden, wenn befüllt)", "Meldet, wenn der Parameter einen Wert hat."],
        ["Eindeutiger Wert (Duplikate melden)", "Meldet, wenn ein anderes geprüftes Element denselben Wert hat, etwa zwei Türen mit derselben Nummer. Groß- und Kleinschreibung und Leerzeichen zählen nicht. Jeder Befund nennt, wie viele Elemente den Wert teilen."],
        ["Zahl im Bereich", "Meldet, wenn der Wert außerhalb eines Bereichs wie `2000..2500` liegt, in den Einheiten, die Revit zeigt. Lass eine Seite offen für nur eine Unter- oder Obergrenze: `2000..` oder `..2500`."],
        ["Nur erlaubte Werte", "Meldet, wenn der Wert nicht in einer Liste steht, getrennt durch Semikolons, etwa `EI30; EI60; EI90`. Groß- und Kleinschreibung zählen nicht."],
        ["Entspricht Regex", "Meldet, wenn der Wert nicht zum Muster passt, etwa `^W-[0-9]{3}$` für W-001."],
        ["Abweichung Exemplar vs. Typ", "Meldet, wenn Exemplar- und Typwert eines Parameters verschieden sind."],
        ["Ansicht nach QA-Status einfärben", "In den Einstellungen (Zahnrad). Färbt auch fehlerfreie Elemente."],
        ["Excel…", "Speichert die letzte Prüfung als .xlsx: ein Blatt Übersicht mit einer Zeile pro Regel (Mängel, Elemente und Summe) und ein Blatt Befunde mit einer Zeile pro Befund (Kategorie, Element-ID, Element, Regel, Parameter, Wert, Problem), mit Filtern und fixierter Kopfzeile. Keine Excel-Lizenz nötig."]
      ],
      tips: [
        "Ein altes Werkzeug, seit 1.98.2 standardmäßig ausgeblendet: [[Alte Werkzeuge anzeigen]] unter Über BusyBee einschalten. Die Modellprüfung ersetzt es und kann seine Regeldateien importieren.",
        "Wähl gezielt Kategorien. Mit „Alle Kategorien“ werden Elemente ohne den Parameter, etwa Modelllinien, als fehlend gemeldet.",
        "Eindeutiger Wert, Zahl im Bereich und Nur erlaubte Werte überspringen leere Werte. Für die nimmst du zusätzlich eine Regel „Wert erforderlich“.",
        "Zurücksetzen stellt die vorherigen Farben wieder her, auch deine eigenen."
      ],
      issues: ["qc-all-categories"],
      shots: [{ src: "qc-excel.webp", alt: "Qualitätskontrolle nach einem Lauf: 307 Luftkanäle ohne Kommentar, rot in der Ansicht hervorgehoben. Excel… speichert die Befunde" }]
    },

    "loin-check": {
      name: "LOIN-Qualitätsprüfung",
      tagline: "Das Modell gegen deine LOIN-Matrix prüfen.",
      summary: "Lad die LOIN-Matrix aus Excel, ordne ihre Attribute Revit-Parametern zu und prüf, welche Elemente die geforderten Informationen für jede Leistungsphase (LPH 1–9) haben. Das Dashboard zeigt die Einhaltung pro Parameter und lässt sich bis zu den einzelnen fehlerhaften Elementen aufklappen.",
      when: [
        "Zu Phasenabschlüssen prüfen, ob das Modell die Informationen aus dem BAP enthält.",
        "Jedem Familientyp eine ELEMENT-Klassifizierung geben, damit die Matrix ihn findet."
      ],
      steps: [
        "Klick auf [[Excel-Matrix laden]] und wähl deine Matrix. Die Registerkarte [[Konfiguration]] listet alle LOIN-Attribute.",
        "Leg den [[Primärer Element-Identifikator]] fest: den gemeinsamen Parameter ALG_Element, die Kategorie oder Familie und Typ. Er muss zu den Elementnamen in den Spalten deiner Matrix passen.",
        "Klick auf [[Auto-Zuordnung]], um Attribute gleichnamigen Revit-Parametern zuzuordnen. Den Rest ordnest du über die Auswahllisten zu und klickst auf [[Änderungen speichern]].",
        "Wähl den [[Prüfbereich]]: Aktive Ansicht oder Gesamtes Modell.",
        "Klick auf [[Starten]]. Das [[Dashboard]] zeigt eine Bewertung und einen Balken pro Parameter. Klapp eine Zeile auf, um fehlerhafte Elemente zu zoomen oder zu isolieren.",
        "Oben filterst du nach Phase und Anwendungsfall; mit [[Prüfbericht exportieren (CSV)]] teilst du das Ergebnis.",
        "Auf [[Elementtyp-Zuordnung]] füllst du ELEMENT- und TYPE-Werte pro Familientyp, überträgst sie innerhalb einer Familie und klickst auf [[Änderungen ins Modell übernehmen]]."
      ],
      settings: [
        ["Matrixformat", "Ein Blatt mit den Überschriften Attribut / Parameter, Datentyp und ab LPH in den ersten 10 Zeilen, danach eine Spalte pro Element. Markier die Zellen mit x (Pflicht), a (automatisch) oder z (bedingt). Eine Anforderung gilt ab ihrer LPH bis LPH 9."],
        ["Zuordnungen importieren / exportieren", "Speichert die Parameterzuordnung als Datei für andere Projekte."]
      ],
      tips: [
        "Ein altes Werkzeug, seit 1.98.2 standardmäßig ausgeblendet: [[Alte Werkzeuge anzeigen]] unter Über BusyBee einschalten. Die Modellprüfung ersetzt es und liest dieselben LOIN-Arbeitsmappen.",
        "Lad unten die Beispielmatrix herunter, um das Format zu sehen, und ersetz die Elementspalten durch deine eigenen.",
        "Ja/Nein-Prüfungen verstehen Ja und Nein, Zahlen im deutschen Format werden erkannt."
      ],
      download: { href: "downloads/BusyBee-LOIN-sample-matrix.xlsx", label: "Beispiel-LOIN-Matrix herunterladen (.xlsx)" },
      issues: ["loin-headers"],
      shots: [
        { src: "loin-dashboard.webp", alt: "LOIN-Dashboard mit Einhaltung pro Parameter" },
        { src: "loin-config.webp", alt: "LOIN-Konfiguration mit zugeordneten Revit-Parametern" }
      ]
    },

    "bcf-viewer": {
      name: "BCF-Viewer",
      tagline: "BCF-Themen aus jedem Programm öffnen, ihre Elemente im Modell finden, sie ändern und speichern.",
      summary: "Öffnet BCF-Dateien aus BusyBee, Solibri, BIMcollab, Navisworks und anderen Programmen (BCF 2.0, 2.1 und 3.0). Die Elemente jedes Themas werden über ihre IFC-GUID in diesem Modell und in jeder geladenen Verknüpfung gefunden, auch wenn die Basispunkte des anderen Büros abweichen. Du kannst sie auswählen, hinzoomen, isolieren oder in einen 3D-Bereich setzen oder zum Ansichtspunkt des Themas springen: Die Kameras werden automatisch an dein Modell angeglichen. Status, Priorität, Zuständige, Typ, Phase oder Fälligkeit eines Themas ändern, Kommentare schreiben und alles zurück in die Datei speichern, für BIMcollab, Solibri oder Navisworks.",
      when: [
        "Die Koordination schickt dir Themen aus Solibri oder BIMcollab, und du willst sie in Revit beheben.",
        "Du prüfst ein Kollisions-BCF aus der Kollisionsprüfung, bevor du es weitergibst.",
        "Du gehst die offenen Themen einer Koordinationsbesprechung nacheinander durch und setzt dabei ihren Status."
      ],
      steps: [
        "Öffne den [[BCF-Viewer]] in der Gruppe Kollisionen auf dem Reiter TGA des Panels oder in der Multifunktionsleiste.",
        "Klick auf [[BCF öffnen...]] oder zieh eine `.bcf`- oder `.bcfzip`-Datei auf das Fenster.",
        "Die Liste zeigt Nummer, Titel, Status, Priorität, Autor und Datum jedes Themas und wie viele seiner Elemente gefunden wurden: grün alle, orange einige, grau keine. Suche, der Filter [[Alle]] / [[Offen]] / [[Geschlossen]] und der Filter nach Zuständigen grenzen sie ein; sortiert wird nach Nummer, Status, Zuständigen, Priorität, Fälligkeit oder letzter Änderung.",
        "Klick auf ein Thema. Rechts erscheinen Bild, Felder, Beschreibung, Elemente und Kommentare, und seine Elemente werden herangezoomt. Ein Klick auf das Bild zeigt es groß. Verknüpfte Elemente haben einen farbigen Punkt je Modell.",
        "Nutz [[Auswählen]], [[Zoomen]], [[Isolieren]] oder [[3D-Bereich]]. Sie wirken auf die Elemente, die du in der Elementliste gewählt hast, sonst auf alle Elemente der gewählten Themen. [[Ansicht zurücksetzen]] hebt die Isolierung auf und gibt der Ansicht ihren vorherigen Schnittbereich zurück.",
        "Ein Doppelklick auf ein Thema zoomt in der aktuellen Ansicht hin, in 3D oder im Grundriss. [[Zum Ansichtspunkt]] zeigt es aus der Kamera des Themas in deiner eigenen 3D-Ansicht `BusyBee BCF - <dein Name>`.",
        "Liegt ein Ansichtspunkt noch daneben, wähl in Revit das richtige Element und klick auf [[Kalibrieren]]. Alle Ansichtspunkte der Datei verschieben sich mit.",
        "Zum Ändern nutzt du die Karte [[Änderung]]: Status, Priorität, Zuständig, Typ, Phase und Fälligkeit, aus den Listen der Datei oder neu eingetippt. Sind mehrere Themen gewählt, bekommen alle den Wert. Schreib einen Kommentar für die gewählten Themen. Geänderte Themen bekommen ein •.",
        "Klick auf [[Speichern]], um die geänderten Themen in die Datei zu schreiben, oder [[Speichern unter…]] für eine Kopie. Beim Schließen mit ungespeicherten Änderungen wird vorher gefragt."
      ],
      settings: [
        ["Elemente", "Werden über die IFC-GUID im geöffneten Modell und in jeder geladenen Verknüpfung gefunden, auch in IFC-Verknüpfungen. Ein verknüpftes Element steht mit dem Namen seiner Verknüpfung da, wird in der Verknüpfung ausgewählt, und Isolieren isoliert die Verknüpfung."],
        ["Koordinaten", "Automatisch probiert internen Ursprung, Projektbasispunkt, Vermessungspunkt und gemeinsame Koordinaten, mit und ohne geografischen Norden, und gleicht die restliche Verschiebung an den Themen an, deren Elemente gefunden wurden. Die Zeile darunter nennt das gewählte System und wie gut es passt, und wird orange, wenn es nur grob passt. Du kannst das System auch selbst wählen."],
        ["Kalibrieren / Kalibrierung zurücksetzen", "Richtet die Kamera des gewählten Themas auf das ausgewählte Element aus und verschiebt alle Ansichtspunkte der Datei mit. Pro BCF-Datei gemerkt, bis du sie zurücksetzt."],
        ["Beim Klick auf ein Thema zu den Elementen zoomen", "Standardmäßig an. Nimm den Haken weg, um durch die Themen zu blättern, ohne dass sich die Ansicht bewegt."],
        ["Elemente auch auswählen", "Standardmäßig aus, weil Revit für die Auswahl tausender Elemente lange braucht. Mit Haken werden die Elemente beim Zoomen wie früher ausgewählt."],
        ["Speichern", "Schreibt nur die geänderten Themen; Ansichtspunkte, Bilder und alles andere bleiben, wie sie sind. BCF 2.1 und 3.0 behalten jeweils ihre eigene Feldreihenfolge und ihren Platz für Kommentare. Neue Kommentare tragen deinen Revit-Benutzernamen und das Datum."],
        ["In Revit andocken", "Die Schaltfläche ⇥ in der Titelleiste macht das Fenster zu einem Revit-Bereich, ⇤ wieder zu einem Fenster."],
        ["Suche", "Durchsucht Titel, Beschreibung, Status, Labels, Personen und Kommentare. Statusnamen zählen auf Deutsch und Englisch."]
      ],
      tips: [
        "Zoomen und Isolieren brauchen eine Ansicht, die die Elemente zeigen kann. Von einem Plan oder einer Bauteilliste aus wechselt der Viewer in deine eigene 3D-Ansicht, in einem Modell mit Bearbeitungsbereichen `{3D - Name}`.",
        "Wechselst du bei offenem Fenster in ein anderes Modell, werden die Elemente dort neu gesucht.",
        "Der BCF-Export der Kollisionsprüfung mit [[Bilder im BCF-Export]] gibt jedem Thema hier ein Bild."
      ],
      issues: [],
      shots: [{ src: "bcf-viewer.webp", alt: "BCF-Viewer mit einem Kollisions-Issue, seinem Bild und den genannten Elementen" }]
    },

    "schedules-excel": {
      name: "Bauteillisten in Excel",
      tagline: "Bauteillisten und Parameter nach Excel, dort bearbeiten und mit Vorschau zurück in Revit.",
      summary: "Zwei Registerkarten. [[Bauteillisten]] exportiert Revit-Bauteillisten als .xlsx-Dateien. „Bearbeitbar“ liefert eine Zeile pro Element mit seiner Revit-ID, sodass du Werte in Excel ändern und wieder einlesen kannst; „Wie in Revit angezeigt“ behält Gruppierung, Überschriften und Summen für Mengenlisten, auch in deiner Firmenvorlage. [[Parameter]] braucht gar keine Bauteilliste: Wähl die Auswahl, die aktive Ansicht oder das ganze Modell, hak Kategorien und Parameter an und du bekommst eine Arbeitsmappe mit einem Blatt pro Kategorie. Beides liest dieselbe Schaltfläche wieder ein, mit Vorschau. Keine Excel-Lizenz nötig.",
      when: [
        "Jemand füllt Tür- oder Raumdaten in Excel aus.",
        "Du brauchst Mengen im Firmenlayout für eine Kostenschätzung.",
        "Du willst viele Werte auf einmal mit Excels Ausfüllen und Suchen korrigieren.",
        "Du willst Parameter einiger Kategorien prüfen oder füllen, ohne erst eine Bauteilliste anzulegen."
      ],
      steps: [
        "Öffne [[Bauteillisten in Excel]]. Hak auf der Registerkarte [[Bauteillisten]] die Bauteillisten an.",
        "Wähl [[Bearbeitbar, zum Zurücklesen]] oder [[Wie in Revit angezeigt, für Mengen]].",
        "Wähl bei Bedarf eine Excel-Vorlage und einen Ordner und klick auf [[… nach Excel exportieren]].",
        "Oder öffne die Registerkarte [[Parameter]]: Wähl [[Auswahl]], [[Aktive Ansicht]] oder [[Ganzes Modell]], hak Kategorien und Parameter an und klick auf [[… Elemente nach Excel exportieren]].",
        "Ändere Werte in den gelben Spalten. Graue Spalten sind nur zum Lesen. Lass die Überschriften und die Spalte Revit-ID stehen.",
        "Klick auf [[Aus Excel einlesen…]] und wähl eine oder mehrere Dateien. BusyBee zeigt dir zuerst jede Änderung; [[Änderungen schreiben]] schreibt sie in einem Rückgängig-Schritt."
      ],
      settings: [
        ["Bearbeitbar, zum Zurücklesen", "Eine Zeile pro Element mit seiner Revit-ID. Berechnete Werte, Anzahlen und Raumfelder fehlen, weil sie sich nicht zurückschreiben lassen."],
        ["Wie in Revit angezeigt, für Mengen", "Gruppierung, Überschriften und Summen wie in der Bauteilliste, Zahlen als echte Excel-Zahlen. Lässt sich nicht einlesen."],
        ["Excel-Vorlage", "Eine .xlsx mit deinem Logo und Kopf. Schreib `{Table}` in die Zelle, in der die Tabelle beginnen soll. `{Project}`, `{ProjectNumber}`, `{Client}`, `{Schedule}`, `{Date}` und ähnliche Platzhalter werden ausgefüllt."],
        ["Parameter-Arbeitsmappe", "`<Modell> - Parameters.xlsx`, ein Blatt pro Kategorie mit Familie und Typ, den angehakten Parametern und der Revit-ID. Eine Kategorie ohne einen der angehakten Parameter bekommt kein Blatt. Exemplar- und Typparameter stehen zusammen in der Liste."],
        ["Einheiten", "Zahlen stehen in den Projekteinheiten, mit der Einheit in der Überschrift, etwa [m]. Trag neue Werte in derselben Einheit ein."],
        ["Typparameter", "Werden einmal pro Typ geschrieben, wenn alle Zeilen des Typs übereinstimmen. Sonst nennt die Vorschau den Typ als Konflikt und lässt ihn unverändert."]
      ],
      tips: [
        "Mit [[Eine Arbeitsmappe, ein Blatt je Bauteilliste]] kommen alle angehakten Bauteillisten in `<Modell> - Schedules.xlsx`. Bearbeitbare Arbeitsmappen lassen sich wie einzelne Dateien zurücklesen.",
        "Eine Datei aus einem anderen Modell wird beim Einlesen übersprungen, damit ihre IDs keine falschen Elemente treffen. Lokale Kopien eines Zentralmodells zählen als dasselbe Modell.",
        "Zeilen ohne Revit-ID werden übersprungen: Neue Elemente lassen sich aus Excel nicht anlegen.",
        "Spalten und Zeilen dürfen in Excel verschoben werden. Gelöschte Blätter und Spalten werden gemeldet und nicht angefasst.",
        "Eine Datei aus englischem Revit lässt sich in deutschem Revit einlesen und umgekehrt.",
        "Die Parameter-Automatisierung hat unten einen Link [[Excel…]], der die Registerkarte Parameter öffnet.",
        "Schließ die Datei in Excel, bevor du sie noch einmal exportierst."
      ],
      issues: [],
      shots: [
        { src: "schedules-excel.webp", alt: "Der Reiter Bauteillisten mit drei angehakten Listen für einen bearbeitbaren Export in eine Arbeitsmappe" },
        { src: "schedules-params.webp", alt: "Der Reiter Parameter: Kategorien und Parameter der aktiven Ansicht kommen in eine Arbeitsmappe" }
      ]
    },

    "batch-export": {
      name: "Stapelexport",
      tagline: "Pläne als PDF und DWG, 3D-Ansichten als IFC, in einem Durchgang.",
      summary: "Exportiert die angehakten Pläne als PDF (eins pro Plan oder alle in einem) und DWG und die angehakten 3D-Ansichten als IFC. Die Dateinamen kommen aus einer Benennung: dem Büro-Standard, der in BusyBee enthalten ist, oder einem eigenen Muster wie `{SheetNumber}_{SheetName}`, sodass sie jedes Mal gleich heißen.",
      when: [
        "Ein Plansatz geht an Bauherrn oder Firma.",
        "Nur die Pläne des letzten Index sollen raus.",
        "Ein IFC zur Koordination aus einer vorbereiteten 3D-Ansicht."
      ],
      steps: [
        "Öffne [[Stapelexport]] und hake Pläne an, oder wähl einen Revit-Plansatz oder einen Index, um dessen Pläne anzuhaken.",
        "Wähl die Formate: [[Ein PDF pro Plan]] oder [[Alle Pläne in einem PDF]], DWG mit einer [[Einstellung]], [[IFC (3D-Ansichten)]].",
        "Wähl über dem Muster die Benennung, etwa [[Büro-Standard (PP_ALG)]], und prüf die Vorschau mit drei Plänen; sie warnt vor leeren Werten. Wähl einen Ordner.",
        "Klick auf [[… Dateien exportieren]]. Dateien, die es schon gibt, werden vor dem Ersetzen aufgelistet."
      ],
      settings: [
        ["Büro-Standard", "`{PP_ALG_Planausgabedatum}_{PP_ALG_Projektnummer}_{PP_ALG_Leistungsphase}_{Plannummer}-{PP_ALG_Index}_{PP_ALG_Planart}_{PP_ALG_Planebene}_{Planname}`, dazu `_VZ`, wenn `PP_ALG_Vorabzug` auf Ja steht. Die Werte kommen zuerst vom Plan, dann von seinem Plankopf."],
        ["Eigene Benennungen", "Duplizieren (⧉), umbenennen (✎) und löschen (✕). [[Zusätze…]] legt Ja/Nein-Parameter fest, die Text ans Ende des Namens hängen. ↓ übernimmt die Benennungsregel einer PDF-Exporteinrichtung im Modell."],
        ["IFC-Einrichtung", "Eine der IFC-Exporteinrichtungen des Modells (Exportieren → IFC → Einrichtung ändern) oder BusyBees eigene Version und Basismengen."],
        ["Muster", "`{SheetNumber}` `{SheetName}` `{Revision}` `{RevisionDate}` `{Project}` `{ProjectNumber}` `{Date}` `{Model}` `{ViewName}` oder jeder Plan-, Ansichts- oder Projektparameter in geschweiften Klammern. Zeichen, die Windows nicht erlaubt, werden entfernt."],
        ["Einstellung", "Die im Projekt gespeicherte DWG-Exporteinstellung mit Layern, Farben und Einheiten."],
        ["Ein Unterordner pro Format", "Legt PDF-, DWG- und IFC-Dateien in eigene Unterordner."]
      ],
      tips: ["IFC exportiert, was die 3D-Ansicht zeigt. Blende vorher aus, was nicht raus soll."],
      issues: [],
      shots: [{ src: "batch-export.webp", alt: "Stapelexport mit vier Plänen als einzelne PDFs und einer 3D-Ansicht für IFC, darunter die Dateinamen" }]
    },

    "tag-tools": {
      name: "Beschriftungswerkzeuge",
      tagline: "Beschriftungen ordnen, Unbeschriftetes finden und Rohr- und Kanalstränge beschriften.",
      summary: "Links arbeitest du mit den ausgewählten Beschriftungen: ausrichten, verteilen, in einer Spalte mit sauberen Führungslinien stapeln, zurücksetzen, den Typ ändern oder ihre Positionen in andere Ansichten kopieren. Rechts prüfst du die aktive Ansicht auf unbeschriftete Elemente sowie überlappende, leere oder verwaiste Beschriftungen, beschriftest das Unbeschriftete ohne Überlappung und setzt Größenbeschriftungen entlang von Rohr- und Kanalsträngen.",
      when: [
        "Einen Plan aufräumen, bevor er rausgeht.",
        "Sicherstellen, dass jede Tür, jeder Raum oder jedes Gerät beschriftet ist.",
        "Größenbeschriftungen auf einem ganzen TGA-Plan mit einem Klick."
      ],
      steps: [
        "Öffne [[Beschriftungswerkzeuge]] in einem Grundriss oder Schnitt.",
        "Wähl Beschriftungen in der Ansicht aus (oder drück eine Schaltfläche und wähl sie dann), und nutz [[Ausrichten]], [[Waagrecht verteilen]], [[Senkrecht verteilen]], [[Beschriftungen stapeln]] oder [[Zurücksetzen]].",
        "Um eine Anordnung zu übertragen, hak andere Ansichten an und klick auf [[Positionen kopieren]]. Die Beschriftungen derselben Elemente dort bekommen dieselbe Position.",
        "Rechts hakst du Kategorien an und klickst auf [[Prüfen]]. Mit [[Auswählen]] oder [[Löschen]] arbeitest du mit dem Gefundenen weiter, oder mit [[Unbeschriftete beschriften]].",
        "Für TGA stell [[Eine Beschriftung alle]] ein und klick auf [[Stränge beschriften]]."
      ],
      settings: [
        ["Beschriftungen stapeln", "Setzt die Beschriftungen in eine Spalte neben das Beschriftete, in derselben Reihenfolge von oben nach unten, mit Führungslinien, die einmal knicken und sich nicht kreuzen. [[Abstand]] und [[Entfernung]] sind Millimeter auf dem gedruckten Plan."],
        ["Unbeschriftete beschriften", "Nimmt die Beschriftung der jeweiligen Kategorie und setzt sie dorthin, wo sie keine andere überlappt. [[Führungslinie, wenn verschoben]] ergänzt eine Führungslinie, wenn eine Beschriftung ausweichen musste."],
        ["Stränge beschriften", "Ein Strang läuft durch Bögen und Muffen weiter und endet bei einem Größenwechsel. Eine Beschriftung pro angefangener Länge, kurze Stücke werden übersprungen, und Stränge mit Beschriftung lassen sich überspringen."]
      ],
      tips: [
        "Ausrichten und Verteilen nehmen auch Textnotizen, andere Beschriftungen und Modellelemente. Beschriftungen bewegen sich an ihrem Kopf, alles andere als Ganzes.",
        "Jede Schaltfläche ist ein Rückgängig-Schritt.", "Fahr über eine Schaltfläche, um zu sehen, was genau sie verschiebt. Ausrichten bewegt nur die Beschriftungsköpfe, an die äußerste Kante (oder die Mitte) der ausgewählten Beschriftungen; Führungslinien folgen, fixierte Beschriftungen bleiben.","Verwaiste Beschriftungen gehören meist zu Elementen eines verknüpften Modells, das verschoben oder entladen wurde."
      ],
      issues: [],
      shots: [{ src: "tag-tools.webp", alt: "Beschriftungen nach Prüfen: 14 unbeschriftete Elemente, 6 überlappende und 2 leere Beschriftungen in der aktiven Ansicht" }]
    },

    "quick-sections": {
      name: "Schnellschnitte",
      tagline: "Rechteck im Grundriss aufziehen, Schnitt bekommen, gerade oder schräg.",
      summary: "Zieh in einem Grundriss ein Rechteck auf: Du bekommst einen Schnitt an der Kante, an der du angefangen hast, mit Blick in Zugrichtung, so tief wie das Rechteck und so hoch wie der Ansichtsbereich des Grundrisses. [[Schnitt ↔]] verläuft von links nach rechts, [[Schnitt ↕]] von oben nach unten. [[Schnitt ∠]] braucht zwei Klicks und läuft entlang dieser Linie, gedreht auf die nächsten 45°. Jeder hat je einen, `HS - <dein Name>`, `VS - <dein Name>` und `AS - <dein Name>`, und er wird jedes Mal verschoben.",
      when: [
        "Ein schneller Blick durch einen Schacht oder eine Zwischendecke.",
        "Höhen an einer Stelle prüfen, ohne eine neue Ansicht anzulegen.",
        "Ein Schnitt entlang einer Leitung, die nicht parallel zum Raster läuft."
      ],
      steps: [
        "Öffne einen Grundriss, Deckenplan oder Tragwerksplan.",
        "Klick unten im BusyBee-Bereich oder im Aufklappmenü Ansichten & Pläne der Multifunktionsleiste auf [[Schnitt ↔]] oder [[Schnitt ↕]].",
        "Klick die erste Ecke dort, wo die Schnittlinie liegen soll, und zieh in die Richtung, in die der Schnitt blicken soll.",
        "Der Schnitt öffnet sich. Beim nächsten Mal wandert derselbe Schnitt an die neue Stelle."
      ],
      settings: [
        ["Schnitt ∠", "Klick zwei Punkte im Grundriss. Der Schnitt blickt nach links von der Richtung, in die du geklickt hast, wie Revits eigener; umdrehen mit Revits Pfeil. 3 m tief, so hoch wie der Ansichtsbereich des Grundrisses."],
        ["Strg-Klick auf Schnitt ∠", "Legt den Winkelschritt (45°, 30°, 15°, 5° oder beliebig) und die Tiefe fest."]
      ],
      tips: [
        "Shift-Klick auf die Schaltfläche wählt vor dem Zeichnen die Ansichtsvorlage der Schnitte. Die Wahl bleibt gespeichert.",
        "Dupliziere den Schnitt, wenn du ihn behalten willst: Der nächste Schnellschnitt verschiebt ihn."
      ],
      issues: [],
      shots: []
    },

    "who-did-that": {
      name: "Wer war das",
      tagline: "Sehen, wer ein Element erstellt, geändert und ausgeliehen hat.",
      summary: "Zeigt, wer die ausgewählten Elemente erstellt und zuletzt geändert hat und wer sie gerade ausgeliehen hat, dazu Bearbeitungsbereich, Phasen, Gruppe und Entwurfsoption. Geht nur in Modellen mit Bearbeitungsbereichen, weil Revit die Namen nur dort festhält.",
      when: [
        "Ein Element hat sich bewegt und du willst wissen, wen du fragen kannst.",
        "Du kannst ein Element nicht bearbeiten, weil jemand anderes es ausgeliehen hat."
      ],
      steps: [
        "Wähl ein oder mehrere Elemente aus, oder gar keins.",
        "Klick in der Gruppe Untersuchen auf dem Reiter Prüfen des BusyBee-Bereichs oder im gleichen Aufklappmenü der Multifunktionsleiste auf [[Wer war das]].",
        "War nichts ausgewählt, klick ein Element an.",
        "Lies die Namen im Fenster."
      ],
      settings: [],
      tips: ["[[Zuletzt geändert von]] wird beim Synchronisieren aktualisiert. Eine Änderung seit dem letzten Abgleich zeigt also noch den Namen davor."],
      issues: [],
      shots: []
    },

    "copy-crop": {
      name: "Zuschnitt kopieren",
      tagline: "Anderen Plänen den Zuschneidebereich dieses Plans geben.",
      summary: "Überträgt den Zuschneidebereich des offenen Grundrisses auf andere: gleiche Stelle, gleiche Form. Anders gedrehte Pläne und Pläne mit Bereichsrahmen werden ausgelassen und aufgelistet.",
      when: [
        "Alle Grundrisse eines Gebäudes sollen denselben Ausschnitt zeigen.",
        "Neue Pläne sollen den Zuschnitt eines vorhandenen bekommen."
      ],
      steps: [
        "Öffne den Grundriss, dessen Zuschneidebereich du kopieren willst. Ansicht zuschneiden muss an sein.",
        "Klick in der Gruppe Ansichten & Pläne auf dem Reiter Ansichten des BusyBee-Bereichs oder im gleichen Aufklappmenü der Multifunktionsleiste auf [[Zuschnitt kopieren]].",
        "Hak die Pläne an, die ihn bekommen sollen, und klick auf [[Zuschnitt übertragen]]."
      ],
      settings: [],
      tips: ["Ein Plan mit Bereichsrahmen wird ausgelassen: Ändere dort stattdessen den Bereichsrahmen."],
      issues: [],
      shots: []
    },

    "copy-levels": {
      name: "Ebenen kopieren",
      tagline: "Ebenen aus einem verknüpften Modell kopieren.",
      summary: "Kopiert Ebenen aus einer geladenen Revit-Verknüpfung in dieses Modell, mit gleichem Namen und gleicher Höhe. Ebenen, die schon da sind, bleiben, wie sie sind.",
      when: ["Ein TGA-Modell auf den Ebenen der Architektur anfangen."],
      steps: [
        "Klick in der Gruppe Ebenen & Bereichsboxen auf dem Reiter Ansichten des BusyBee-Bereichs oder im gleichen Aufklappmenü der Multifunktionsleiste auf [[Ebenen kopieren]].",
        "Wähl das verknüpfte Modell und klick auf [[Ebenen anzeigen]].",
        "Hak die Ebenen an und klick auf [[Ebenen kopieren]]."
      ],
      settings: [],
      tips: [
        "Die Kopien werden nicht überwacht. Für Kopieren/Überwachen nimm den Revit-Dialog unter Zusammenarbeit.",
        "Für die neuen Ebenen werden keine Grundrisse angelegt.",
        "Eine Ebene wird übersprungen, wenn ihr Name auf einer anderen Höhe vergeben ist oder schon eine Ebene auf ihrer Höhe liegt. Das Fenster sagt, welche."
      ],
      issues: [],
      shots: []
    },

    "coloured-tabs": {
      name: "Farbige Reiter",
      tagline: "Jedes offene Modell bekommt seine eigene Reiterfarbe.",
      summary: "Gibt den Ansichtsreitern jedes offenen Modells oder jeder Familie eine eigene Farbe, sodass du auf einen Blick siehst, zu welchem Modell eine Ansicht gehört. Bleibt an, bis du es ausschaltest.",
      when: ["Du arbeitest in mehreren Modellen gleichzeitig, zum Beispiel im Architekturmodell und in deinem eigenen."],
      steps: [
        "Klick in der Gruppe Sichtbarkeit auf dem Reiter Ansichten des BusyBee-Bereichs oder im gleichen Aufklappmenü der Multifunktionsleiste auf [[Farbige Reiter]], um sie einzuschalten.",
        "Öffne oder wechsle Ansichten: Ihre Reiter bekommen die Farbe ihres Modells.",
        "Klick noch einmal, um sie auszuschalten."
      ],
      settings: [],
      tips: ["Bleiben die Reiter grau, zum Beispiel nach einem Revit-Update, schick das BusyBee-Protokoll."],
      issues: [],
      shots: []
    },

    "reset-overrides": {
      name: "Überschreibungen zurücksetzen",
      tagline: "Alle Element-Überschreibungen in der Ansicht entfernen.",
      summary: "Entfernt alle Farb- und Grafiküberschreibungen einzelner Elemente in der aktuellen Ansicht (Grafiken in Ansicht überschreiben > Nach Element), egal wer sie gesetzt hat. Überschreibungen nach Kategorie und Filter bleiben. Ein Rückgängig-Schritt.",
      when: ["Eine Ansicht ist voller Farben, die von Hand gesetzt wurden, und du willst sauber anfangen."],
      steps: [
        "Öffne einen Grundriss, Schnitt, eine Ansicht oder eine 3D-Ansicht.",
        "Klick in der Gruppe Sichtbarkeit auf dem Reiter Ansichten des BusyBee-Bereichs oder im gleichen Aufklappmenü der Multifunktionsleiste auf [[Überschreibungen zurücksetzen]].",
        "BusyBee sagt, wie viele Elemente zurückgesetzt wurden. Strg+Z holt die Überschreibungen zurück."
      ],
      settings: [],
      tips: [],
      issues: [],
      shots: []
    },

    "room-outlines": {
      name: "Raumumrisse 3D",
      tagline: "Räume und MEP-Räume in 3D-Ansichten sehen.",
      summary: "Zeichnet die Umrisse von Räumen in Gelb und MEP-Räumen in Blau in 3D-Ansichten, auch Räume aus verknüpften Modellen. Sie werden nur auf dem Bildschirm gezeichnet: Im Modell kommt nichts dazu.",
      when: [
        "Prüfen, ob die MEP-Räume zu den Räumen der Architektur passen.",
        "Sehen, in welchem Raum ein Kanal oder ein Gerät liegt."
      ],
      steps: [
        "Klick in der Gruppe Systeme & Räume auf dem Reiter TGA des BusyBee-Bereichs oder im gleichen Aufklappmenü der Multifunktionsleiste auf [[Raumumrisse 3D]], um sie einzuschalten.",
        "Öffne eine 3D-Ansicht, um sie zu sehen.",
        "Klick noch einmal, um sie auszuschalten."
      ],
      settings: [],
      tips: ["Änderungen an Räumen in diesem Modell erscheinen sofort. Für Änderungen in einer Verknüpfung schalt die Umrisse aus und wieder ein."],
      issues: [],
      shots: []
    },

    "connect-elements": {
      name: "Elemente verbinden",
      tagline: "Zwei Rohre, Kanäle oder Formteile anklicken, die sich fast berühren, und sie sind verbunden.",
      summary: "Für Rohre, Kanäle, Kabeltrassen, Formteile und Zubehör, die dicht nebeneinander enden, aber nicht verbunden sind. Klick zuerst das Teil, das bleibt, dann das Teil, das dorthin soll. BusyBee wählt die passende Lösung: Es dreht und schiebt ein Formteil auf das Rohr, verlängert ein Rohr, macht aus zwei Rohren eines oder setzt einen Bogen, ein T-Stück, ein Kreuzstück, einen Übergang oder einen Versatz aus deinen Routing-Einstellungen ein. Ein Flexkanal oder Flexrohr biegt nur sein Ende. Es fragt nach dem nächsten Paar, bis du Esc drückst.",
      when: [
        "Ein Bogen oder T-Stück sitzt nach dem Kopieren oder Verschieben ein paar Zentimeter neben seinem Rohr.",
        "Zwei Leitungen hören kurz voreinander auf, in einer Linie, im Winkel oder in verschiedenen Höhen.",
        "Ein Abzweig endet neben einer Hauptleitung und braucht ein T-Stück, oder ein Bogen soll für ein neues Rohr zum T-Stück werden.",
        "Die Flexkanäle wurden zuerst gezeichnet und die Luftauslässe später gesetzt."
      ],
      steps: [
        "Klick in der Gruppe Leitungsführung auf dem Reiter TGA des BusyBee-Bereichs oder im gleichen Aufklappmenü der Multifunktionsleiste auf [[Elemente verbinden]]. Solange das Werkzeug läuft, ist die Schaltfläche im Bereich gelb umrandet.",
        "Klick das Teil, das bleiben soll, wo es ist.",
        "Klick das Teil, das dorthin soll. BusyBee verbindet ihre nächsten offenen Enden.",
        "Klick das nächste Paar. Esc oder ein weiterer Klick auf die umrandete Schaltfläche beendet es. Jedes Paar ist ein Rückgängig-Schritt."
      ],
      settings: [
        ["Formteil an Rohr", "Das Formteil wird zum Rohrende gedreht, bei Rechteckkanälen passend gerollt und daraufgeschoben. Seine anderen Verbindungen kommen mit."],
        ["Rohr an Rohr in einer Linie", "Gleicher Typ und gleiche Größe: Sie werden zu einem Rohr. Verschiedene Größen: Das zweite wird länger und ein Übergang kommt dazwischen. Sein anderes Ende bleibt, wo es ist."],
        ["Im Winkel", "Zwei Rohre oder Kanäle, die sich an einer Ecke treffen, bekommen einen Bogen."],
        ["T-Stück", "Ein Rohr oder Kanal, das neben einem anderen endet, bekommt dort ein T-Stück. Schräge Abzweige bekommen ein schräges T-Stück oder Hosenstück, wenn die Routing-Einstellungen eines haben; Typen mit Abzweig-Anschluss bekommen einen solchen."],
        ["Bogen zu T-Stück, T-Stück zu Kreuz", "Klick einen Bogen und ein Rohr, das von der anderen Seite kommt: Der Bogen wird zum T-Stück. Klick ein rechtwinkliges T-Stück und ein Rohr gegenüber seinem Abzweig: Es wird zum Kreuzstück."],
        ["Versatz", "Zwei parallele Leitungen in verschiedenen Höhen, oder nebeneinander, wenn die zweite am anderen Ende festhängt, bekommen zwei Bögen und ein Stück dazwischen: 45°, wo Platz ist, sonst 90°."],
        ["Flex", "Ein Flexkanal oder Flexrohr wird nie als Ganzes verschoben. Nur sein Ende geht zum anderen Teil, und der Flex biegt sich mit, egal in welcher Reihenfolge du klickst."],
        ["Größe anpassen", "Ein Formteil, das an ein Rohr anderer Größe kommt, fragt, ob es angepasst werden soll. Sagst du nein, oder geht es nicht, wird es in seiner eigenen Größe verbunden."],
        ["Weit auseinander", "Liegen die Enden mehr als 1 m auseinander, fragt BusyBee, bevor es etwas verschiebt."]
      ],
      tips: [
        "Auch Teile ohne offenes Ende, etwa ein an beiden Enden verbundenes Rohr, lassen sich anklicken: Sie bekommen ein T-Stück.",
        "Wird ein T-Stück, Kreuzstück oder Übergang abgelehnt, nennt die Meldung den Rohr- oder Kanaltyp: Füg das Formteil in dessen Routing-Einstellungen hinzu.",
        "Fixierte Teile werden nicht verschoben. Lös die Fixierung, oder klick die beiden andersherum.",
        "Um viele Lücken auf einmal zu schließen, nimm [[Alle verbinden]]."
      ],
      issues: [],
      shots: [
        { video: "connect-elements-pipes.mp4", still: 22.7, alt: "Rohre, die zu kurz enden, werden Paar für Paar verbunden: ein T-Stück an die Hauptleitung, schräge Abzweige und Bögen" },
        { video: "connect-elements-flex-duct.mp4", still: 10.5, alt: "Ein Flexkanal wird nach dem Luftauslass angeklickt: Nur sein Ende biegt sich auf den Auslass" }
      ]
    },

    "connect-all": {
      name: "Alle verbinden",
      tagline: "Alle kleinen Lücken in einem Bereich auf einmal schließen.",
      summary: "Zieh ein Rechteck über einen Teil des Modells, oder wähl vorher Teile aus. BusyBee listet je zwei offene Enden, die aufeinander zeigen und höchstens 1 m auseinander liegen, und jedes Flexkanal- oder Flexrohrende mit etwas bis 2 m entfernt, zu dem es sich biegen kann. Nimm die Haken weg, wo du nichts willst, und klick Verbinden: Jedes Paar wird verbunden wie mit Elemente verbinden, und ein Strg+Z macht alle rückgängig.",
      when: [
        "Ein Geschoss voller Formteile und Rohre, die leicht versetzt hineinkopiert wurden.",
        "Flexkanäle über einer Reihe von Luftauslässen.",
        "Ein importiertes oder umgewandeltes Modell aufräumen."
      ],
      steps: [
        "Klick in der Gruppe Leitungsführung auf dem Reiter TGA des BusyBee-Bereichs oder im gleichen Aufklappmenü der Multifunktionsleiste auf [[Alle verbinden]].",
        "Zieh ein Rechteck über den Bereich. Oder wähl vorher Teile aus, zum Beispiel die Luftauslässe, und drück dann die Schaltfläche: Jedes wird mit den offenen Enden um es herum in der Ansicht gepaart.",
        "Die Liste zeigt jedes Paar als bewegt → bleibt, mit dem Abstand, das nächste zuerst. Nimm den Haken weg, wo nichts passieren soll.",
        "Klick [[Verbinden]]. Eine Zusammenfassung sagt, wie viele verbunden wurden und warum andere nicht."
      ],
      settings: [
        ["Welche Enden", "Enden derselben Art (Rohr, Kanal, Kabeltrasse, Leerrohr), die innerhalb von 10° aufeinander zeigen und höchstens 1 m auseinander liegen. Jedes Ende einmal, das nächste zuerst."],
        ["Flexenden", "Ein Flexende passt zu einem Ende eines Luftauslasses, Formteils oder Zubehörs bis 2 m entfernt, in jeder Richtung, solange dieses Ende nicht von ihm wegzeigt. Der Flex biegt sich; der Auslass bleibt."],
        ["Wer sich bewegt", "Ein Flex biegt sich zum anderen Teil. Sonst kommt ein Formteil zum Rohr oder Kanal, nicht umgekehrt."]
      ],
      tips: [
        "Es wird nicht pro Paar nachgefragt: Der Haken in der Liste ist die Zustimmung.",
        "Schalt vorher [[Offene Enden]] ein, um zu sehen, was noch lose ist, und danach noch einmal zur Kontrolle."
      ],
      issues: [],
      shots: [
        { video: "connect-elements-flex.mp4", still: 5, alt: "Ein Flexkanal und ein Luftauslass: Das Flexende biegt sich auf den Auslass und wird verbunden" }
      ]
    },

    "open-ends": {
      name: "Offene Enden",
      tagline: "Jedes unverbundene Ende im Modell sehen.",
      summary: "Setzt einen orangen Ring an jedes Ende eines Rohrs, Kanals, einer Kabeltrasse, eines Leerrohrs, Formteils oder Zubehörs, das mit nichts verbunden ist. Luftauslässe und Geräte bleiben außen vor, weil ihre freien Anschlüsse meist Absicht sind. Die Ringe werden wie die Kollisionsmarkierungen über die Ansicht gezeichnet: Im Modell kommt nichts dazu.",
      when: [
        "Vor der Übergabe eines Modells, um Leitungen zu finden, die in der Luft enden.",
        "Nach Alle verbinden, um zu sehen, was noch lose ist.",
        "Wenn ein System als nicht verbunden gilt und du nicht siehst, wo."
      ],
      steps: [
        "Klick in der Gruppe Leitungsführung auf dem Reiter TGA des BusyBee-Bereichs oder im gleichen Aufklappmenü der Multifunktionsleiste auf [[Offene Enden]]. Eine Meldung sagt, wie viele offene Enden das Modell hat und wie viele in dieser Ansicht liegen.",
        "Fahr über einen Ring, um das Teil zu sehen; ein Klick wählt es aus und zoomt hin.",
        "Die Ringe folgen dir in andere Ansichten des Modells und werden aktualisiert, wenn du Teile mit Elemente verbinden oder Alle verbinden verbindest.",
        "Klick die Schaltfläche noch einmal, um sie auszublenden."
      ],
      settings: [],
      tips: [
        "Die Ringe erscheinen in Grundrissen, Schnitten und 3D-Ansichten, nicht auf Plänen, in Bauteillisten oder perspektivischen Ansichten.",
        "Kollisionsmarkierungen blenden die Ringe aus, und umgekehrt."
      ],
      issues: [],
      shots: []
    },

    "why-hidden": {
      name: "Warum unsichtbar",
      tagline: "Herausfinden, warum ein Element in einer Ansicht fehlt, und es mit einem Klick beheben.",
      summary: "Wähl ein Element in einer Ansicht, die es zeigt, öffne die Ansicht, in der es fehlt, und klick Aktive Ansicht prüfen. BusyBee prüft alles, was es verbergen kann: Kategorie und Unterkategorie, ganze Kategoriegruppen, In Ansicht ausblenden, temporäres Ausblenden, Ansichtsfilter, Bearbeitungsbereiche, Phasen, Teile, den Zuschneidebereich, den 3D-Schnittbereich, die Schnittlinie und hintere Schnittgrenze, den Ansichtsbereich und Detailelemente, die zu einer anderen Ansicht gehören. Für die meisten Ursachen gibt es eine Schaltfläche, die sie aufhebt.",
      when: [
        "Ein Kanal ist in 3D zu sehen, aber nicht im Grundriss, und Sichtbarkeit/Grafiken sieht gut aus.",
        "Die Ansichtsvorlage oder ein Filter eines Kollegen verbirgt etwas, und du weißt nicht, welcher.",
        "Ein Detailelement scheint verschwunden."
      ],
      steps: [
        "Wähl das Element in einer Ansicht, die es zeigt, und klick in der Gruppe Sichtbarkeit auf dem Reiter Ansichten oder in der Multifunktionsleiste auf [[Warum unsichtbar]]. Oder öffne es und gib die Element-ID ein.",
        "Öffne die Ansicht, in der das Element fehlt, und klick [[Aktive Ansicht prüfen]]. Das Fenster bleibt neben Revit offen.",
        "Jede Ursache steht mit ihren Details da, etwa dem Namen des Filters oder den Höhen des Ansichtsbereichs.",
        "Klick die Schaltfläche einer Ursache, etwa [[Kategorie einblenden]], [[Filter einblenden]], [[Einblenden]], [[Zuschnitt aus]] oder [[Schnittbereich aus]], um sie aufzuheben. Danach wird die Ansicht neu geprüft. Jede Korrektur ist ein Rückgängig-Schritt.",
        "[[Element zeigen]] wählt das Element aus und lässt Revit es auf den Bildschirm holen."
      ],
      settings: [
        ["Ansichtsvorlagen", "Steuert eine Ansichtsvorlage die Einstellung, sagt die Zeile das, und die Korrektur fragt, bevor sie die Vorlage ändert."],
        ["Erklärt, nicht geändert", "Ansichtsbereich, Phasen und geschlossene Bearbeitungsbereiche werden mit Zahlen und Namen erklärt, aber BusyBee ändert sie nicht."],
        ["Entwurfsoptionen", "Revit verrät Add-ins nicht, welche Entwurfsoption eine Ansicht zeigt. Ein Element in einer Nebenoption steht deshalb als mögliche Ursache da."]
      ],
      tips: [
        "Es findet auch eine Kategorie, einen Filter oder einen Bearbeitungsbereich, den die Ansichtsvorlage ausblendet, und die Behebung ändert die Vorlage.",
        "Erklärt nichts das Fehlen, listet das Fenster, was es nicht lesen kann: Planbereiche, gezeichnete Zuschnittformen, Sichtbarkeitseinstellungen von Familien, Anzeigeeinstellungen von Verknüpfungen und die Disziplin."
      ],
      issues: [],
      shots: [
        { src: "why-hidden.webp", alt: "Warum unsichtbar für einen Luftkanal im Heizungsplan: Kategorie aus und ein Ansichtsfilter blendet ihn aus, beides aus der Ansichtsvorlage" }
      ]
    },

    "space-sync": {
      name: "MEP-Räume abgleichen",
      tagline: "MEP-Räume aus den Räumen der Architektur erstellen und aktuell halten.",
      summary: "Nimmt die Räume aus einem verknüpften Modell, oder aus diesem, und sucht den MEP-Raum an der Stelle jedes Raums. Jeder Raum steht als Neuer MEP-Raum, Geändert oder Aktuell in der Liste, MEP-Räume ohne Raum als Kein Raum. Angehakte abgleichen erstellt, ändert und löscht sie in einem Rückgängig-Schritt, mit Nummer, Name, Höhe und den Parametern, die du wählst.",
      when: [
        "MEP-Räume in einem neuen TGA-Modell aus der Architekturverknüpfung anlegen.",
        "Die Architektur hat Räume umbenannt, umnummeriert oder gelöscht, und die MEP-Räume sollen folgen.",
        "Raumparameter wie Nutzung oder Brandabschnitt auf die MEP-Räume übertragen."
      ],
      steps: [
        "Öffne [[MEP-Räume abgleichen]] in der Gruppe Systeme & Räume auf dem Reiter TGA des Bereichs oder in der Multifunktionsleiste.",
        "Wähl unter [[Räume aus]] das verknüpfte Modell (oder dieses Modell). Ist die Verknüpfung nicht raumbegrenzend, klick [[Raumbegrenzend machen]].",
        "Wähl, was übertragen wird: Nummer, Name, Höhe und mit [[Parameter…]] weitere Raumparameter, die in den gleichnamigen Parameter des MEP-Raums kommen.",
        "Klick [[Prüfen]]. Neue und geänderte Zeilen sind angehakt; Änderungen stehen als alt → neu da. Ein Doppelklick zoomt hin.",
        "Klick [[Angehakte abgleichen]]. Abbrechen im Fortschrittsfenster macht alles rückgängig."
      ],
      settings: [
        ["Höhe des MEP-Raums", "Gleiche Oberkante wie der Raum, bis zur Ebene darüber, oder nicht ändern."],
        ["Ebenen", "MEP-Räume kommen auf die Ebene dieses Modells in der Höhe der Raumebene (auf 10 mm genau). Fehlt sie, steht Keine Ebene da: Kopier die Ebenen vorher, zum Beispiel mit Ebenen kopieren."],
        ["Kein Raum", "MEP-Räume, deren Raum gelöscht oder verschoben wurde, sind nie von selbst angehakt. Löschen fragt vorher."],
        ["Phasen", "Räume kommen aus der neuesten Phase des Quellmodells, die Räume hat; MEP-Räume in die letzte Phase dieses Modells."]
      ],
      tips: [
        "Zwei Räume in einem MEP-Raum werden gemeldet, nicht geschrieben.",
        "Neue MEP-Räume ohne Fläche werden im Ergebnis gezählt: Prüf die Raumbegrenzung der Verknüpfung und die Ebenenhöhen."
      ],
      issues: [],
      shots: [
        { src: "space-sync.webp", alt: "MEP-Räume abgleichen nach dem Scan: neue MEP-Räume, geänderte Namen, Nummern und Höhen, aktuelle Zeilen und ein MEP-Raum ohne Raum" }
      ]
    },

    "parameter-manager": {
      name: "Parameter-Manager",
      tagline: "Alle Projekt- und gemeinsam genutzten Parameter in einer Tabelle, mit Nutzung und Auffälligkeiten.",
      summary: "Listet jeden Projekt- und gemeinsam genutzten Parameter des Modells mit Art, Exemplar oder Typ, Gruppe, Datentyp und Kategorien. Nutzung zählen zeigt, wie viele Elemente wirklich einen Wert haben. Weise mehrere Parameter auf einmal anderen Kategorien zu, füg Parameter aus der Parameterdatei hinzu, lösch die, die niemand nutzt, und speichere die Tabelle als Excel-Datei.",
      when: [
        "Ein Modell oder eine Vorlage voller alter Parameter aufräumen.",
        "Vor einer Übergabe prüfen, welche Parameter wirklich gefüllt sind.",
        "Die gemeinsam genutzten Parameter des Büros mehreren Kategorien auf einmal zuweisen."
      ],
      steps: [
        "Öffne [[Parameter-Manager]] in der Gruppe Verwalten auf dem Reiter Parameter des Bereichs oder in der Multifunktionsleiste.",
        "Such nach Name, Gruppe, Kategorie oder GUID. Fahr über die Kategorien, um alle zu sehen.",
        "Klick [[Nutzung zählen]], um die Spalte Gefüllt zu füllen, etwa 12 / 340 (4 %). [[Nur Auffällige]] zeigt doppelte Namen, Parameter ohne Kategorie und nach dem Zählen die nie gefüllten.",
        "Hak Parameter an und nimm [[Kategorien…]], [[Löschen]] oder [[Excel…]]. [[Aus Parameterdatei hinzufügen…]] fügt Parameter hinzu, die das Modell noch nicht hat."
      ],
      settings: [
        ["Kategorien…", "Weist die angehakten Parameter genau den angehakten Kategorien zu; Exemplar oder Typ und die Gruppe bleiben. Es startet mit den Kategorien, die alle gemeinsam haben."],
        ["Aus Parameterdatei hinzufügen…", "Listet die Parameter der aktuellen Parameterdatei von Revit, die das Modell nicht hat. Hak Parameter und Kategorien an, wähl Exemplar oder Typ und die Gruppe in den Eigenschaften."],
        ["Rückgängig", "Jede Änderung ist ein Rückgängig-Schritt."]
      ],
      tips: [
        "Eine Kategorie zu entfernen löscht die Werte des Parameters an diesen Elementen. BusyBee fragt vorher; probier es an einer Kopie.",
        "Ist in Revit keine Parameterdatei eingestellt, sagt Aus Parameterdatei hinzufügen…, wo du sie einstellst."
      ],
      issues: [],
      shots: [
        { src: "parameter-manager.webp", alt: "Parameter-Manager nach Nutzung zählen: wie viel jeder Parameter gefüllt ist, mit einem doppelten Namen, einem ohne Kategorien und zwei nie gefüllten" }
      ]
    },

    "view-templates": {
      name: "Ansichtsvorlagen",
      tagline: "Viele Ansichtsvorlagen auf einmal bearbeiten, aufräumen, Ansichten zuweisen und auf dem Bürostandard halten.",
      summary: "Alles, was der Revit-Dialog Ansichtsvorlagen für eine Vorlage nach der anderen kann, über alle hinweg. Tabellen für Einstellungen, Sichtbarkeit und Grafik der Kategorien, Filter und verknüpfte Modelle zeigen eine Vorlage pro Spalte. Änderungen warten in einer Leiste und gehen als ein Rückgängig-Schritt hinein. Ein Check findet ungenutzte, doppelte und falsch benannte Vorlagen; der Reiter Zuweisen gibt Ansichten nach Typ, Ebene, Plan oder Name eine Vorlage und setzt abgewichene zurück. Eine Büro-Bibliothek und der Excel-Austausch halten Projekte auf dem Standard, und der Verlauf macht jede Änderung auch später rückgängig.",
      when: [
        "Einen neuen Filter, eine Kategorieänderung oder eine Linienfarbe in alle Grundrissvorlagen bringen.",
        "Zwei Vorlagen sollten gleich sein, sind es aber nicht, und du willst wissen, wo.",
        "Ein Projekt aufräumen: ungenutzte und doppelte Vorlagen, leere Filter, Ansichten ohne Vorlage.",
        "Die Vorlagen eines Projekts auf den Bürostandard bringen, ohne das Standardmodell zu öffnen."
      ],
      steps: [
        "Öffne [[Ansichtsvorlagen]] in der Gruppe Ansichten & Pläne auf dem Reiter Ansichten des Bereichs oder in der Multifunktionsleiste.",
        "Durchsuch die Liste links nach Name oder nach dem, was eine Vorlage tut, etwa `ausgeblendet Luftkanäle` oder `Halbton`. Hak die Vorlagen an, mit denen du arbeiten willst; ist keine angehakt, zeigen die Reiter alle aufgelisteten.",
        "[[Einstellungen]], [[Sichtbarkeit]], [[Filter]] und [[Verknüpfungen]] zeigen eine Vorlage pro Spalte. Ändere Zellen oder wähl Zeilen und setz sie in allen Spalten auf einmal. Klick ein Quadrat für Farben, Muster, Linienstärke, Halbton und Transparenz.",
        "Prüf die Leiste unten (drüberfahren zeigt die Liste) und klick [[Änderungen anwenden]]. Es ist ein Rückgängig-Schritt.",
        "[[Check]] findet, was aufgeräumt werden sollte, mit einer Schaltfläche zum Beheben in jeder Zeile. [[Zuweisen]] wählt Ansichten, zeigt, was sie bekommen, und weist zu, findet Abweichungen oder setzt zurück.",
        "[[Standards]] speichert Vorlagen in eine gemeinsame Bibliotheksdatei, vergleicht ein Projekt damit und bringt Vorlagen auf Linie. [[Verlauf]] macht jede frühere Änderung rückgängig.",
        "Schalt oben links auf [[Ansichten]], um stattdessen Ansichten zu bearbeiten: Dieselben Reiter zeigen Ansichten als Spalten, für alles, was ihre Vorlage frei lässt."
      ],
      settings: [
        ["Vergleich", "Beliebig viele Vorlagen nebeneinander, nur die Zeilen, die sich unterscheiden."],
        ["Ansichten-Modus", "Ansichten zuerst nach Name filtern (enthält, beginnt mit oder Regex; `-wort` lässt aus), dann nach Typ, Ebene, Vorlage, Plan, Phase und Disziplin. Was die Vorlage einer Ansicht festlegt, ist ausgeblendet; [[Gesteuerte zeigen]] zeigt es ausgegraut."],
        ["Aus einer Ansicht", "[[Neue Vorlage]] macht aus der markierten Ansicht eine Vorlage. [[In Vorlage…]] bringt die Werte der Ansicht als wartende Änderungen in eine Vorlage, zum Prüfen vor dem Anwenden. [[Freigeben…]] nimmt der Vorlage der Ansicht gewählte Einstellungen ab."],
        ["Gespeicherte Filter", "Namen eingeben und speichern, um die Ansichtsfilter zu behalten; später wählen, um sie wieder zu füllen."],
        ["CAD", "Jede importierte oder verknüpfte DWG, DXF oder DGN als Spalte, mit Sichtbarkeit und Darstellung. [[Layer]] fügt ihre Layer als Zeilen hinzu; [[Nur diese]] zeigt die gewählten Dateien und blendet die anderen aus."],
        ["Kopieren von", "Kopiert gewählte Einstellungen sofort von einer Vorlage in die anderen, auch das, wofür die S/G-Einstellungen stehen, und den Ansichtsbereich."],
        ["Filter", "Eine neue Filterzeile bringt einen Filter in viele Vorlagen; Reihenfolge… setzt die Filterreihenfolge in allen."],
        ["Aktionen", "Zeig's mir (eine Ansicht öffnen, die die Vorlage nutzt, oder sie an der aktuellen Ansicht testen), aus der aktuellen Ansicht erstellen, umbenennen mit Vorschau, mit getauschten Filtern duplizieren, in eine andere Vorlage zusammenführen, in ein anderes Modell kopieren, löschen."],
        ["Check", "Ungenutzte, gleiche und fast gleiche Vorlagen, leere Filter, ungesteuerte Einstellungen, Namen, die nicht zu einem Muster wie `M_##_*` passen, Ansichten ohne Vorlage."],
        ["Excel", "Exportiert Einstellungen, Sichtbarkeit und Filter als drei Blätter; ändere sie in Excel und importier sie mit Vorschau."],
        ["Verlauf", "Die letzten 40 Vorlagenänderungen mit ihrem Zustand davor. Rückgängig holt auch gelöschte Vorlagen zurück und gibt Ansichten ihre alte Vorlage."]
      ],
      tips: [
        "Hak im Feld unter der Vorlagenliste eine Gruppe nach Namen an: Kantendarstellung, Soliddarstellung, Halbton oder einen Gewerkecode wie SAN oder RLT aus den Namen. [[Halbton abhaken]] nimmt die Halbton-Vorlagen wieder heraus.",
        "Auf dem Reiter Filter gibt [[Eine Farbe…]] den gewählten Filtern in allen angehakten Vorlagen eine Farbe: Kantenvorlagen bekommen sie auf die Linien, die anderen als Oberflächen- und Schnittfüllung.",
        "Aktionen → Revit-Verknüpfungen je Ansicht → [[Verknüpfungen freigeben]] nimmt in den angehakten Vorlagen den Haken bei V/G-Überschreibungen RVT-Verknüpfungen weg, sodass jede Ansicht ihre Verknüpfungen selbst einstellt.",
        "Namen und Werte der Einstellungen folgen der Sprache von Revit, wie in seinem eigenen Dialog Ansichtsvorlagen.",
        "Leg die Bibliotheksdatei in einen gemeinsamen Ordner, damit das ganze Büro mit demselben Standard vergleicht."
      ],
      issues: [],
      shots: [
        { src: "view-templates.webp", alt: "Ansichtsvorlagen: Grundrissvorlagen nebeneinander auf dem Reiter Filter" },
        { src: "view-templates-views.webp", alt: "Ansichten-Modus: Ansichten als Spalten, nach Name gefiltert, ohne das, was ihre Vorlage steuert" },
        { src: "view-templates-cad.webp", alt: "Der Reiter CAD: jede verknüpfte DWG als Spalte, mit Sichtbarkeit und Darstellung" }
      ]
    },

    "material-manager": {
      name: "Material-Manager",
      tagline: "Alle Materialien in einer Tabelle, gesammelt aufgeräumt, und neue aus Texturbildern.",
      summary: "Listet alle Materialien des Modells mit Farbe, Klasse, Transparenz, Darstellung und ob thermische Daten vorhanden sind. Nutzung zählen zeigt, wie viele platzierte Elemente jedes Material verwenden, in Schichten, Familien oder als Anstrich. Hinweise gibt es für Kopien wie Beton 1 oder Beton - Kopie, unbenutzte Materialien und Materialien ohne Darstellung. Gesammelt umbenennen, Klasse setzen, löschen und nach Excel speichern, oder einen Ordner mit Texturbildern in Materialien verwandeln.",
      when: [
        "Ein Modell voller doppelter Materialien aus kopierten Familien.",
        "Prüfen, welchen Materialien vor einer Energie- oder Heizlastberechnung noch thermische Daten fehlen.",
        "Heruntergeladene Texturen ins Projekt bringen."
      ],
      steps: [
        "[[Material-Manager]] in der Gruppe Verwalten auf dem Reiter Parameter des Panels oder im Menüband öffnen.",
        "Nach Name, Klasse, Darstellung oder Farbe suchen. [[Nutzung zählen]] füllt die Spalte Verwendet.",
        "Materialien anhaken und [[Umbenennen…]] (Suchen und Ersetzen mit Vorschau), [[Klasse…]], [[Löschen]] oder [[Excel…]] nutzen.",
        "[[Aus Bildern…]] nimmt einen Ordner mit Texturbildern. Zusammengehörige Dateien wie Eiche_Dielen_Albedo.jpg und Eiche_Dielen_Normal.jpg werden ein Material Eiche Dielen mit dem Farbbild und, falls vorhanden, dem Höhenbild als Relief."
      ],
      settings: [
        ["Umbenennen…", "Vergebene oder leere Namen werden übersprungen und gezählt."],
        ["Löschen", "Zeigt die angehakten Materialien vorher und sagt, wie viele benutzt werden."],
        ["Aus Bildern…", "Materialien, deren Name es im Modell schon gibt, werden ausgelassen."]
      ],
      tips: ["Ein Material in ein anderes zusammenführen ist in dieser Version noch nicht dabei."],
      issues: [],
      shots: [
        { src: "material-manager.webp", alt: "Material-Manager nach Nutzung zählen: Farben, Darstellung, thermische Werte und Verwendung, mit Kopien, unbenutzten Materialien und einem ohne Darstellung" }
      ]
    },

    "views-sheets": {
      name: "Ansichten & Pläne",
      tagline: "Ansichten und Pläne gesammelt umbenennen, umnummerieren, duplizieren und kopieren, mit Live-Vorschau.",
      summary: "Alle Ansichten, Pläne, Bauteillisten, Zeichenansichten und Legenden in einer Tabelle mit Typ, Plannummer und dem Plan, auf dem sie liegen. Die angehakten Zeilen umbenennen mit Suchen und Ersetzen, Regex, Präfix, Suffix, Groß- und Kleinschreibung und laufenden Nummern, und die neuen Namen sehen, bevor sich etwas ändert. Ansichten und Pläne in Mengen duplizieren, und Bauteillisten, Zeichenansichten und Pläne in ein anderes offenes Modell kopieren.",
      when: [
        "Die Namenskonvention hat sich geändert und 200 Ansichten brauchen ein neues Präfix.",
        "Einen Plansatz umnummerieren, auch um eins verschoben.",
        "Jeder Grundriss wird noch einmal als Elektro-Kopie gebraucht.",
        "Standard-Bauteillisten oder Details von einem Projekt ins andere bringen."
      ],
      steps: [
        "[[Ansichten & Pläne]] in der Gruppe Ansichten & Pläne auf dem Reiter Ansichten des Panels oder im Menüband öffnen. Suchen, nach Art filtern, Doppelklick öffnet die Ansicht in Revit.",
        "Zeilen anhaken und unter Umbenennen eine Regel eingeben. Die neuen Namen erscheinen beim Tippen. Namen, die kollidieren, leer sind oder Zeichen enthalten, die Revit ablehnt, sind rot und sperren das Umbenennen.",
        "[[Ändern]] auf [[Plannummer]] stellen, um Pläne umzunummerieren. {n} ist eine laufende Nummer mit eigenem Start und Stellen.",
        "[[Duplizieren]] macht bis zu 20 Kopien jeder angehakten Ansicht oder jedes Plans, wahlweise mit der Umbenennungsregel benannt statt Kopie 1.",
        "[[In Modell kopieren…]] kopiert die angehakten Bauteillisten, Zeichenansichten und Pläne in ein anderes offenes Projekt."
      ],
      settings: [
        ["Suchen und Ersetzen", "Normal oder Regex mit $1-Gruppen, mit oder ohne Groß- und Kleinschreibung."],
        ["Tauschen", "Zwei Namen tauschen oder 101 → 102 → 103 klappt: BusyBee benennt in einer Reihenfolge um, die nie kollidiert."],
        ["Ansichten duplizieren", "Als Duplikat, mit Detaillierung oder abhängig. Wo Revit nur eine einfache Kopie erlaubt, wird es die."],
        ["Pläne duplizieren", "Nur Plan, mit Detaillierung, mit Ansichten, mit Ansichten und Detaillierung oder mit abhängigen Ansichten."],
        ["In Modell kopieren…", "Pläne bekommen dieselbe Nummer, denselben Namen, Plankopf und Beschriftung. Ansichten und Bauteillisten darauf werden wieder platziert, wenn sie mitkopiert werden. Namen, die das andere Modell schon hat, werden übersprungen und genannt."]
      ],
      tips: [
        "[[Gewerkeansichten…]] macht aus den angehakten Koordinationsgrundrissen je Gewerk und Variante eine Kopie, benannt wie `E00_OKFB_SAN_MOD` und mit der Vorlage des Gewerks. Die Vorschau zeigt, welche bereit sind, schon existieren oder keine Vorlage haben; die Gewerketabelle ist `%APPDATA%\\BusyBee\\trade_views.json`.",
        "Jedes Umbenennen, Duplizieren oder Kopieren ist ein Rückgängig-Schritt."
      ],
      issues: [],
      shots: [
        { src: "views-sheets.webp", alt: "Ansichten & Pläne mit vier angehakten Grundrissen: die Umbenennungsregel zeigt die neuen Namen, bevor etwas geändert wird" }
      ]
    },

    "heat-load-check": {
      name: "Heizlast-Check",
      tagline: "Ist das Modell bereit für eine Heizlastberechnung? Eine Liste, was im Weg steht.",
      summary: "Prüfen listet, was zwischen dem Modell und einer Heizlastberechnung nach DIN EN 12831 steht, zum Beispiel in liNear: das Schlimmste zuerst, jeweils mit dem, was zu tun ist. Geprüft werden MEP-Räume, Volumen, Nummern und Höhen sowie die thermischen Werte von Wand-, Boden-, Dach-, Fenster- und Türtypen in diesem Modell und in jedem geladenen Link mit Räumen.",
      when: [
        "Vor dem Export der MEP-Räume in ein Heizlastprogramm.",
        "Das Berechnungsprogramm lehnt das Modell ab und man will wissen, warum.",
        "Einen Architektur-Link auf fehlende U-Werte prüfen."
      ],
      steps: [
        "[[Heizlast-Check]] in der Gruppe Systeme & Räume auf dem Reiter TGA des Panels oder im Menüband öffnen und [[Prüfen]] klicken.",
        "Fehler kommen zuerst: keine MEP-Räume, Volumenberechnung aus (mit einem Knopf, der sie einschaltet), verknüpfte Räume ohne MEP-Raum, MEP-Räume nicht platziert, nicht umschlossen oder ohne Volumen.",
        "Danach Warnungen und Hinweise: niedrige Räume, fehlende oder doppelte Nummern, Hüllentypen ohne thermische Werte, Fenster und Türen ohne U-Wert, Räume ohne Namen oder unbeheizt.",
        "Doppelklick auf eine Zeile zoomt zum Raum oder wählt den Typ. [[Excel…]] speichert die Liste."
      ],
      settings: [
        ["Typen", "Gelesen aus diesem Modell und jedem geladenen Link mit Räumen, mit der Anzahl der Platzierungen."],
        ["Verknüpfte Räume", "Räume ohne MEP-Raum verweisen auf Space Sync, das sie anlegt."]
      ],
      tips: ["Die Prüfung ist allgemein. Wenn dein Berechnungsprogramm etwas ablehnt, das sie nicht findet, sag es uns, dann wird es eine Regel."],
      issues: [],
      shots: [
        { src: "heat-load.webp", alt: "Heizlast-Check nach dem Scan: zuerst Fehler, dann Warnungen und Hinweise, jeweils mit dem, was zu tun ist" }
      ]
    },

    "delivery-check": {
      name: "Abgabe-Check",
      tagline: "Ein Knopf, bevor ein Modell rausgeht: 14 Prüfungen, jede grün, gelb oder rot.",
      summary: "Prüft das offene Modell so, wie der Empfänger es sieht: Projektinformationen ausgefüllt, Warnungen, Revit-Links geladen, importiertes CAD, Räume und MEP-Räume platziert und umschlossen, projektinterne Familien, leere Pläne, Ansichten auf keinem Plan, unbenutzte Ansichtsvorlagen, Gruppen und Bereichsrahmen, bereinigbare Elemente und die Startansicht. Die oberste Zeile sagt, ob das Modell abgabebereit ist, und der Bericht geht nach Excel. Am Modell wird nichts geändert.",
      when: [
        "Vor jeder Modellübergabe oder jedem Hochladen in die gemeinsame Datenumgebung.",
        "Ein schneller Zustandsbericht für eine Projektbesprechung.",
        "Bürogrenzen für Abgaben festlegen."
      ],
      steps: [
        "[[Abgabe-Check]] in der Gruppe Modellprüfung auf dem Reiter Prüfen des Panels oder im Menüband öffnen und [[Modell prüfen]] klicken.",
        "Jede Prüfung zeigt einen Punkt, ein kurzes Detail und was zu tun ist: OK, Ansehen oder Beheben. Mit der Maus über einer Zeile stehen ihre Grenzen.",
        "Wo eine Prüfung Elemente hat, etwa Warnungen, CAD-Importe oder nicht umschlossene Räume, wählt [[Auswählen]] sie in Revit aus und zeigt sie.",
        "[[Excel-Bericht]] speichert die Liste mit dem Ergebnis und der Uhrzeit der Prüfung."
      ],
      settings: [
        ["Bürogrenzen", "Eine Datei delivery_check.json in %APPDATA%\\BusyBee mit Prüfungs-ID und zwei Zahlen, zum Beispiel \"warnings\": [20, 100]: gelb über der ersten, rot über der zweiten."],
        ["Projektinformationen", "Name, Nummer, Bauherr, Adresse und Ausgabedatum müssen ausgefüllt sein. Revits Platzhalter-Adresse zählt als leer."],
        ["Bereinigbar", "Gezählt mit Revits eigener Bereinigungsliste, passt also zu Nicht verwendete bereinigen."]
      ],
      tips: ["Modellzustand und Qualitätskontrolle gehen tiefer. Der Abgabe-Check ist die kurze Liste für den Moment vor dem Versenden."],
      issues: [],
      shots: [
        { src: "delivery-check.webp", alt: "Abgabe-Check nach Modell prüfen: grüne und gelbe Prüfungen, mit Auswählen für die Elemente dahinter" }
      ]
    },

    "detour": {
      name: "Umfahren",
      tagline: "Ein Rohr oder einen Kanal mit zwei Klicks über oder unter ein Hindernis führen.",
      summary: "Ein waagerechtes Rohr oder einen Kanal anklicken, dann das, was im Weg ist, auch in einem verknüpften Modell, etwa einen Träger. Über oder unter, 45°- oder 90°-Bögen und den Abstand wählen. Der Strang wird vor und hinter dem Hindernis geschnitten, das Mittelstück geht hoch oder runter, und neue Stücke desselben Typs, derselben Größe und desselben Systems verbinden es mit Bögen wieder. Umfahren geht auch direkt aus einem Kollisionspaar in der Kollisionsprüfung.",
      when: [
        "Ein Kanal läuft durch einen Träger und muss darunter.",
        "Ein Rohr kollidiert mit einem Kanal und soll darüber springen.",
        "Eine Kollisionsliste Paar für Paar abarbeiten."
      ],
      steps: [
        "[[Umfahren]] in der Gruppe Leitungsführung auf dem Reiter TGA oder im Menüband klicken.",
        "Das Rohr oder den Kanal anklicken, dann das Hindernis.",
        "Über oder unter, 45° oder 90° und den Abstand wählen und [[Umfahren]] klicken.",
        "Aus der Kollisionsprüfung: ein Kollisionspaar wählen und [[Umfahren]] neben Durchbrüche setzen klicken. Sind beide Rohre oder Kanäle, bewegt sich das primäre Element."
      ],
      settings: [
        ["Abstand", "Wird über oder unter dem Hindernis und auf beiden Seiten entlang des Strangs eingehalten. Ein sehr kleiner Versatz wird vergrößert, bis zwei Bögen passen."],
        ["Gemerkt", "Die letzte Wahl bleibt für die Revit-Sitzung."],
        ["Verbindungen", "Was an den beiden Enden des Strangs hängt, bleibt verbunden. Ein Rückgängig-Schritt."]
      ],
      tips: ["Geneigte oder senkrechte Stränge, Stränge mit seitlichen Abzweigen und Stränge mit zu wenig gerader Länge neben dem Hindernis werden nicht umfahren. Die Meldung sagt warum und schlägt 90° oder einen kleineren Abstand vor."],
      issues: [],
      shots: []
    },

    "transition": {
      name: "Übergang",
      tagline: "Zwei Kanal- oder Rohrenden verschiedener Größe über einen Abstand verbinden, ohne eines zu verschieben.",
      summary: "Klick den Kanal oder das Rohr, an dem der Übergang beginnt, dann das, was angeschlossen wird. Keines wird verschoben. Ans erste Ende kommt ein Übergang von der ersten auf die zweite Größe. Liegen die beiden gegeneinander versetzt und hat die Übergangsfamilie Versatzparameter, wird der Übergang exzentrisch und gleicht den Versatz selbst aus; sonst übernimmt ein kurzer Versatz mit zwei Bögen. Ein gerades Stück in der zweiten Größe füllt den Rest des Abstands.",
      when: [
        "Ein Hauptkanal wird kleiner und der kleinere liegt tiefer oder seitlich versetzt.",
        "Zwei Rohre verschiedener Größe wurden mit ein paar Zentimetern Abstand und versetzt gezeichnet.",
        "Zwei gleich große Leitungen liegen sich versetzt gegenüber: Du bekommst den Versatz, ohne eine davon zu verschieben."
      ],
      steps: [
        "Klick [[Übergang]] in der Gruppe Leitungsführung auf dem Reiter TGA oder im Aufklappmenü Leitungsführung der Multifunktionsleiste.",
        "Klick den Kanal oder das Rohr, an dem der Übergang beginnt.",
        "Klick den Kanal, das Rohr oder das Formteil, das angeschlossen wird. Das nächste Paar genauso, Esc beendet."
      ],
      settings: [
        ["Exzentrisch", "Nutzt die Versatzparameter der Übergangsfamilie (\"Offset Width\", \"Offset Height\", \"Versatz…\"). Jedes Vorzeichen wird probiert und geprüft, weil Familien sich unterscheiden."],
        ["Bögen", "Ohne solche Parameter: zwei Bögen mit 45°, oder 90°, wenn der Abstand kurz ist."],
        ["Neue Teile", "Vom Typ, der Größe und dem System der zweiten Leitung. Ein Rückgängig-Schritt."]
      ],
      tips: ["Die Enden müssen bis auf 10° aufeinander zeigen und Abstand lassen. Revit schafft Platz für das Formteil, indem es ein Stück kürzt; BusyBee sorgt dafür, dass das ein neues ist und nicht dein erster Kanal."],
      issues: [],
      shots: []
    },

    "rotate-fitting": {
      name: "Formteil drehen",
      tagline: "T-Stücke, Bögen und Armaturen um Hauptstrang oder Abzweig drehen, im Grundriss oder 3D.",
      summary: "Dreht die gewählten Formteile und Zubehörteile (T-Stücke, Bögen, Armaturen; an Rohren, Kanälen, Kabeltrassen und Leerrohren) um einen beliebigen Winkel um ihren Hauptstrang oder Abzweig, ohne einen Schnitt zu zeichnen. Anschlüsse auf der Achse bleiben verbunden. Jeder Klick ist ein Rückgängig-Schritt, und die Fußzeile zeigt die Gesamtdrehung.",
      when: [
        "Der Abzweig eines T-Stücks zeigt nach unten, soll aber nach oben oder zur Seite.",
        "Ein Bogen am Ende eines Strangs soll in eine andere Richtung schwenken.",
        "Der Griff einer Armatur sitzt auf der falschen Seite."
      ],
      steps: [
        "Wähl in Revit Formteile oder Zubehör.",
        "Klick [[Formteil drehen]] in der Gruppe Leitungsführung auf dem Reiter TGA oder im Aufklappmenü Leitungsführung der Multifunktionsleiste.",
        "Klick −90° … +90°, oder gib einen Winkel ein und klick ↺ oder ↻. Jeder Klick dreht die Auswahl einmal.",
        "[[Zurück auf 0°]] dreht dieselbe Auswahl in die Ausgangslage zurück."
      ],
      settings: [
        ["Drehachse", "Hauptstrang: die Linie durch die beiden gegenüberliegenden Anschlüsse (Durchgang eines T-Stücks, Armatur); ein Bogen dreht sich um das Rohr, an dem er hängt. Abzweig: die Achse des Anschlusses neben dem Hauptstrang."],
        ["Abzweigrohr mitdrehen", "An: Rohre oder Kanäle an den mitschwenkenden Anschlüssen drehen mit; ihre anderen Enden werden gelöst. Aus: Sie bleiben stehen, das Ende des Formteils bleibt offen."]
      ],
      tips: ["Strg+Z macht einen Klick nach dem anderen rückgängig."],
      issues: [],
      shots: [
        { src: "rotate-fitting.webp", alt: "Formteil drehen: Drehknöpfe, Drehachse und Gesamtdrehung der Auswahl" }
      ]
    },

    "align-elements": {
      name: "Ausrichten",
      tagline: "Die gewählten Elemente nach ihren Umrissen in der Ansicht ausrichten, verteilen und reihen.",
      summary: "Ein kleines Fenster, das mit den in Revit gewählten Elementen arbeitet: links, mittig, rechts, oben, in der Mitte oder unten ausrichten; gleichmäßig zwischen den äußeren zwei verteilen; oder in eine Reihe oder Spalte mit festem Abstand stellen, Kante an Kante oder Mitte zu Mitte.",
      when: [
        "Luftauslässe, Leuchten oder Geräte im Grundriss in eine Linie bringen.",
        "Eine Reihe Elemente auf genau 600 mm Abstand setzen.",
        "Symbole und Detailelemente auf einer Zeichnung ordnen."
      ],
      steps: [
        "Elemente wählen und [[Ausrichten]] in der Gruppe Beschriftung & Ausrichten auf dem Reiter Ansichten oder im Menüband klicken. Sind zu wenige gewählt, fragt Revit danach.",
        "Einen der sechs Ausrichten-Knöpfe oder den Verteilen-Knopf klicken, oder unter [[Fester Abstand]] einen Abstand eingeben und [[In einer Reihe →]] oder [[In einer Spalte ↑]] klicken.",
        "Das Fenster bleibt neben Revit offen, so kann man weiter wählen und ausrichten."
      ],
      settings: [
        ["Abstand", "In Millimetern, Kante an Kante oder Mitte zu Mitte. Das erste Element bleibt, wo es ist."],
        ["Übersprungen", "Fixierte Elemente, Gruppenmitglieder und gehostete Elemente, die Revit nicht allein bewegt, werden übersprungen und gezählt."]
      ],
      tips: ["Jeder Klick ist ein Rückgängig-Schritt."],
      issues: [],
      shots: []
    },

    "scope-boxes": {
      name: "Bereichsrahmen",
      tagline: "Sehen, wo jeder Bereichsrahmen benutzt wird, ihn genau den richtigen Ansichten zuweisen, unbenutzte löschen.",
      summary: "Listet jeden Bereichsrahmen mit der Anzahl der Ansichten, die auf ihn zugeschnitten sind, und der Raster, Ebenen und Referenzebenen, die er begrenzt. Zeigen, umbenennen, genau den angehakten Ansichten zuweisen oder die löschen, die nichts benutzt.",
      when: [
        "Niemand weiß mehr, welche Ansicht welchen Bereichsrahmen nutzt.",
        "Ein neuer Bauteil braucht seinen Bereichsrahmen auf 40 Grundrissen.",
        "Alte Bereichsrahmen vor einer Übergabe aufräumen."
      ],
      steps: [
        "[[Bereichsrahmen]] in der Gruppe Ebenen & Bereichsboxen auf dem Reiter Ansichten oder im Menüband klicken. Mit der Maus über einer Anzahl stehen die Namen.",
        "[[Zeigen]] wählt den Bereichsrahmen aus und zoomt hin. [[Umbenennen]] gibt ihm einen neuen Namen.",
        "[[Ansichten zuweisen…]] listet Grundrisse, Schnitte, Ansichten und 3D-Ansichten: angehakte bekommen den Bereichsrahmen, nicht angehakte, die ihn hatten, verlieren ihn.",
        "[[Unbenutzte anhaken]] und [[Löschen]] entfernen die, die nichts benutzt."
      ],
      settings: [["Benutzte löschen", "BusyBee sagt vorher, wie viele Ansichten und Bezugselemente ihn verlieren. Fixierte Bereichsrahmen werden gelöst."]],
      tips: ["Jede Aktion ist ein Rückgängig-Schritt. CAD-Importe räumt man im Modellzustand auf."],
      issues: [],
      shots: [
        { src: "scope-boxes.webp", alt: "Bereichsrahmen: jeder Bereichsrahmen mit den Ansichten, die ihn nutzen" }
      ]
    },

    "combine-systems": {
      name: "Systeme zusammenführen",
      tagline: "Mehrere Rohr- oder Kanalsysteme zu einem machen, auch wenn sie nicht verbunden sind.",
      summary: "Listet alle Rohr- und Kanalsysteme mit Klassifizierung, Typ, Auslässen und Geräten und ob sie ein Netz oder mehrere haben. Systeme gleicher Klassifizierung anhaken, das Zielsystem wählen und Zusammenführen: Wie bei Revits Zum System hinzufügen wechseln Auslässe, Sanitärobjekte und Geräte der anderen hinüber und nehmen ihre Leitungen mit. Heraus kommt ein System mit mehreren Netzen. Teilen trennt es wieder.",
      when: [
        "Zwei Zuluftstränge, die auf dem Papier ein System sind, im Modell aber nicht verbunden.",
        "Bauteillisten, Filter und Systemfarben sollen über ein Geschoss einen Systemnamen zeigen.",
        "Ein kopierter Modellteil kam als eigenes System herein."
      ],
      steps: [
        "[[Systeme zusammenführen]] in der Gruppe Systeme & Räume auf dem Reiter TGA oder im Menüband klicken. Nach Name, Klassifizierung oder Typ suchen.",
        "Systeme anhaken. Unter [[In]] das Zielsystem wählen und ihm wahlweise einen [[Neuer Name]] geben.",
        "Die Zeile neben dem Knopf sagt, was passiert. [[Zusammenführen]] klicken und bestätigen.",
        "[[Zeigen]] oder ein Doppelklick wählt die Elemente eines Systems aus. [[Teilen]] trennt ein System mit mehreren Netzen in ein System pro Netz."
      ],
      settings: [
        ["Gleiche Klassifizierung", "Zuluft mit Zuluft, Trinkwasser kalt mit Trinkwasser kalt. Rohr- und Kanalsysteme mischen sich nie."],
        ["Nur Leitungen", "Ein System aus Rohren oder Kanälen ohne Auslass, Sanitärobjekt oder Gerät kann Revit nicht verschieben, es wird übersprungen."],
        ["Rückgängig", "Ein Rückgängig-Schritt für Zusammenführen, einer für Teilen."]
      ],
      tips: ["Das Zielsystem behält Systemtyp und Einstellungen. Den neuen Namen gleich im selben Schritt geben, dann bleiben die Bauteillisten ordentlich."],
      issues: [],
      shots: [
        { src: "combine-systems.webp", alt: "Systeme zusammenführen: Rohrsysteme, die zu einem werden sollen" }
      ]
    },

    "insulation": {
      name: "Dämmung",
      tagline: "Jedes Rohr und jeden Kanal auf die Dämmung prüfen, die sein System braucht, und sie korrigieren.",
      summary: "Liest alle Rohre, Kanäle, Formteile, Zubehör und Flexteile, ermittelt, ob sie in einem beheizten Raum, einem unbeheizten Raum oder einem Schacht liegen (aus MEP-Räumen, Räumen oder Räumen eines verknüpften Modells), und vergleicht ihre Dämmung mit der Regel ihres Systems: GEG-Tabelle (Anlage 8) mal Prozent, eine feste Dicke oder eine Dicke nach Raum. Fehlende, zu dünne und falsche Dämmung wird in einem Rückgängig-Schritt ergänzt oder korrigiert.",
      when: [
        "Vor der Modellübergabe: Sind alle Heizungs-, Warmwasser- und Kälterohre gedämmt, und dick genug?",
        "Trinkwasser kalt braucht 4, 9 oder 13 mm, je nachdem, wo das Rohr verläuft.",
        "Außen- und Fortluftkanäle brauchen überall Dämmung, Zu- und Abluft nur in unbeheizten Räumen."
      ],
      steps: [
        "[[Dämmung]] in der Gruppe Systeme & Räume auf dem Reiter TGA oder im Menüband klicken.",
        "Unter [[Einstellungen]] die Regel jedes Systems prüfen. Neue Systeme bekommen Vorgaben aus der Bürovorlage; [[Speichern]] behält sie für alle Modelle.",
        "Unter [[Prüfen]] auf [[Modell prüfen]] klicken. Die Liste zeigt die Probleme; [[Alle Elemente]] zeigt jedes Element.",
        "Korrigierbare Zeilen sind angehakt. [[Angehakte korrigieren]] klicken und bestätigen. [[In Revit auswählen]] oder ein Doppelklick zeigt ein Element; [[Excel]] speichert die Liste.",
        "[[In der Ansicht einfärben]] färbt die gelisteten Elemente nach Status ein (grün passt, gelb mehr als nötig, orange falscher Typ, rot fehlt oder zu dünn); [[Farben zurücksetzen]] stellt das alte Aussehen wieder her. [[BCF]] speichert die Probleme als ein Thema je System und Status."
      ],
      settings: [
        ["Aktion", "Korrigieren: Probleme lassen sich korrigieren. Nur prüfen: wird angezeigt, nie geändert. Ignorieren: das System wird nicht geprüft (Abwasser, Sprinkler, Entrauchung)."],
        ["Regel", "GEG: Dicke aus der Tabelle nach Innendurchmesser × %. Fest: eine Dicke. Nach Raum: Dicke für beheizt, unbeheizt und Schacht; 0 = nicht nötig."],
        ["λ", "Für GEG-Regeln: die Wärmeleitfähigkeit des Dämmtyps. Die Tabelle gilt für 0,035; ein anderer Wert rechnet die Dicke über den Außendurchmesser auf den gleichen Wärmeverlust um. 0 = 0,035."],
        ["Dämmung entfernen, wo keine nötig ist", "Aus: Dämmung, wo die Regel keine verlangt, wird nur gelistet. An: Korrigieren löscht sie."],
        ["Öffnen… / Speichern unter…", "Die Einstellungen als Datei, z. B. im Projektordner, damit das Team mit denselben Regeln prüft."],
        ["Räume", "Raum- oder MEP-Raumnamen mit den Schachtwörtern sind Schächte, mit den Unbeheizt-Wörtern unbeheizt. Nicht konditionierte MEP-Räume gelten als unbeheizt. Rohre im Deckenhohlraum werden weiter unten geprüft."],
        ["Rückgängig", "Ein Rückgängig-Schritt pro Korrektur."]
      ],
      tips: ["Die Vorgaben sind Vorschläge, bis die HLS-Planer sie bestätigen: unter Einstellungen ändern, sie gelten für alle Modelle.", "Dicker als nötig wird angezeigt, aber nie dünner gemacht."],
      issues: [],
      shots: [
        { src: "insulation.webp", alt: "Dämmung nach der Prüfung: fehlende und zu dünne Dämmung je System, zum Korrigieren angehakt" },
        { src: "insulation-setup.webp", alt: "Dämmung, Einrichtung: die Regel jedes Rohr- und Kanalsystems" }
      ]
    },

    "model-check": {
      name: "Modellprüfung",
      tagline: "Namen, Parameter und den Informationsgrad (LOIN) an einer Stelle prüfen und Fehlendes ergänzen.",
      summary: "Ein Werkzeug für Parameterprüfungen und die LOIN, gemacht für einen zweiten Bildschirm. Ein Prüfset sagt, welche Elemente geprüft werden (Filtersets nach Kategorie und Parameter) und was sie brauchen (Prüfungen wie gefüllt, Muster, Bereich, erlaubte Werte oder eindeutig), ab welcher LPH. Nach dem Prüfen zeigt die Übersicht, wie viel erfüllt ist, aufgebaut wie die LOIN-Arbeitsmappe oder als Heatmap. Beheben listet die fehlerhaften Elemente nach Familientyp, sodass Typwerte einmal für den ganzen Typ geschrieben werden. Sie ersetzt Qualitätskontrolle und LOIN-Check.",
      when: [
        "Bevor ein Modell am Ende einer Phase rausgeht: Ist alles ausgefüllt, was die LOIN des Auftraggebers verlangt?",
        "Parameter finden, die ein Projekt anders nennt als der Standard, und sie zuordnen statt umzubenennen.",
        "Lücken Typ für Typ füllen oder mit einem Klick an die Parameter-Automatisierung übergeben.",
        "Prüfen, ob die IFC-Property-Set-Datei wirklich exportiert, was die LOIN verlangt."
      ],
      steps: [
        "[[Modellprüfung]] in der Gruppe Anforderungen auf dem Reiter Prüfen oder im Menüband klicken. Das Fenster öffnet im Vollbild; zieh es auf den zweiten Bildschirm, es merkt sich den Platz.",
        "Oben ein [[Prüfset]] und die LPH (1–9) wählen. Das Modell merkt sich beides. Um mit der LOIN-Arbeitsmappe des Auftraggebers zu starten, zuerst [[Import]] nutzen (siehe unten).",
        "[[Prüfen]] klicken. Die Karten zeigen den erfüllten Anteil, die geprüften Elemente, Elemente und Typen mit Problemen, Hinweise und nicht zugeordnete Elemente.",
        "Die LOIN-Ansicht lesen: Elemente nebeneinander, Property Sets untereinander, wie in der LOIN-Arbeitsmappe. Ein Property Set aufklappen, um seine Merkmale zu sehen, und auf eine Zelle klicken, um genau dieses Merkmal an diesem Element zu beheben. [[Heatmap]] zeigt stattdessen Filterset gegen Property Set.",
        "Unter [[Beheben]] links einen Familientyp wählen. Typwerte werden einmal für den ganzen Typ geschrieben; Exemplarwerte kommen in die Tabelle, auch mehrere Zeilen auf einmal mit [[Ausgewählte Zeilen füllen]]. [[Werte schreiben]] ist ein Rückgängig-Schritt, danach wird erneut geprüft.",
        "Ein oder mehrere Elemente auswählen, in der Liste oder in Revit, und der Inspektor an der Seite zeigt jeden geprüften Parameter mit Wert, fehlerhafte zuerst. Dort einen Wert ändern und gleich schreiben.",
        "Parameter, die das Modell anders nennt, etwa SWM_Gewerk statt PP_ALG_Gewerk, stehen unter [[Parameter]] mit den wahrscheinlichsten Namen zuerst. Einen wählen, und die nächste Prüfung nutzt ihn. Das Prüfset bleibt, wie es ist.",
        "Das Ergebnis mit [[In Ansicht einfärben]], dem Excel-Bericht oder [[BCF]] weitergeben."
      ],
      settings: [
        ["Prüfsets", "JSON-Dateien in `%APPDATA%\\BusyBee\\ModelCheck\\Sets`, damit sie in jedem Projekt funktionieren. Ein Teamordner auf einem Laufwerk ergänzt die Sets des Teams. Zwei kommen mit BusyBee: das LOIN-Set aus der mitgelieferten LOIN-Matrix und Model basics."],
        ["Filtersets", "Für welche Elemente eine Prüfung gilt: Kategorien und beliebige Parameter, mit UND oder ODER (gleich, ungleich, enthält, beginnt mit, ist leer, ist gefüllt, ist eines von, größer und kleiner). Familie, Typ, Kategorie und Ebene gehen auch. [[Im Modell zählen]] zeigt, wie viele passen."],
        ["Prüfungen", "Gefüllt, leer, Muster, Bereich, erlaubte Werte, eindeutig, Namensvorlage, Datentyp und gleich wie am Typ. Jede hat eine Exemplar- oder Typbindung, eine Start-LPH, ein optionales Nur wenn und kann Neubau oder Bestand auslassen. Die Matrix setzt x (erforderlich) oder z (Hinweis) je Filterset mit einem Klick; Sätze zeigt das Set als Klartext."],
        ["x und z", "x ist erforderlich und zählt in die Bewertung. z ist ein Hinweis: Er senkt die Bewertung nie, aber ein gefüllter Hinweis muss trotzdem den richtigen Datentyp haben."],
        ["Bestandselemente", "Elemente aus der Phase Bestand (weitere Phasen lassen sich ergänzen) werden nur auf das geprüft, was die Spalte Bestandsmodellierung der LOIN ankreuzt."],
        ["Import", "Liest eine LOIN-Excel mit der üblichen Kopfzeile (Attribut / Parameter, Datentyp, ab LPH), auch das Format von 2026 und Arbeitsmappen mit mehreren LOIN-Blättern, als neues Set oder ins aktuelle. Selbst angelegte Prüfungen bleiben. Alte Regeldateien der Qualitätskontrolle lassen sich auch importieren."],
        ["Parameterzuordnung", "Eine Zuordnung kommt in die Prüfset-Datei und ins Modell, sodass ein Projekt trotzdem abweichen kann. Vorschläge sind grau, bis du einen wählst; n sichere Vorschläge zuordnen übernimmt alle, die dasselbe Merkmal mit anderem Präfix sind."],
        ["IFC-Export", "Listet jedes LOIN-Merkmal neben der Zeile der IFC-Property-Set-Datei, die es exportiert. Zeigt, was nicht exportiert wird, anders geschrieben ist, im falschen Set steht oder einen Datentyp oder Parametertyp hat, der falsch herauskäme (ein Zahl-Parameter, als Länge exportiert, kommt 304,8-mal zu groß heraus). [[Korrigierte Kopie speichern…]] schreibt eine korrigierte Kopie und lässt das Original in Ruhe."],
        ["In Ansicht einfärben", "Färbt jedes geprüfte Element nach Ergebnis (fehlerhaft, nur Hinweise, bestanden, in keinem Filterset) oder nach Bewertung, mit Anzahlen. Ein Klick auf eine Zeile wählt diese Elemente aus; Farben entfernen stellt die Ansicht wieder her."],
        ["Vorgeschlagene Füllregeln", "Nach dem Prüfen listet die Übersicht Regeln, die aus den Werten im Modell gelernt sind, etwa ein Wert, den ein ganzes Filterset teilt. In der Parameter-Automatisierung öffnen; geschrieben wird erst, wenn du sie dort ausführst."],
        ["Setup exportieren / importieren", "Eine Datei mit Prüfset, Zuordnungen, den passenden Rezepten der Parameter-Automatisierung, LPH und Merkmalen, um ein Projekt oder eine Kollegin in einem Schritt einzurichten."]
      ],
      tips: [
        "Schreibt die Parameter-Automatisierung Werte, prüft eine offene Modellprüfung von selbst neu, zum Beispiel 39 % → 52 %.",
        "Das Präfix PP_ ist optional: Ein Set, das PP_ALG_Element verlangt, findet auch ALG_Element, und umgekehrt.",
        "Wer einen Parameter in einer Prüfung umbenennt, bekommt das Angebot, ihn in allen Prüfungen und Filterbedingungen des Sets umzubenennen.",
        "Wurde nichts geprüft, steht – statt irreführender 100 %, und die Statusleiste sagt, welchen Filterparameter kein Element hat."
      ],
      issues: [],
      shots: [
        { src: "model-check.webp", alt: "Übersicht der Modellprüfung nach dem Prüfen: 93 % erfüllt, die LOIN-Ansicht mit Property Sets untereinander und Filtersets nebeneinander, rechts Einfärben nach Ergebnis" },
        { src: "model-check-fix.webp", alt: "Beheben: fehlerhafte Elemente nach Familientyp, oben Typwerte, darunter Exemplarwerte in einer Tabelle" },
        { src: "model-check-heatmap.webp", alt: "Die Heatmap: Filtersets gegen Property Sets, jede Zelle der Anteil gefüllter Werte" }
      ]
    },

    "room-list": {
      name: "Raumliste",
      tagline: "Die TGA-Raumliste in Revit: Raumarten, Personen, Luftmengen, Heiz- und Kühllast, RLT-Anlagen und der liNear-Export.",
      summary: "Listet die platzierten MEP-Räume mit Raumart, Personen, Zu- und Abluft, Heiz- und Kühllast, RLT-Anlage und Status. Raumarten kommen aus der Schlüsselbauteilliste der MEP-Räume, von Hand oder aus den Raumnamen vorgeschlagen. Berechnen ermittelt Personen, Luftmengen nach DIN EN 16798-1, Heiz- und Kühllast und Entrauchung aus den Werten der Raumart, und die RLT-Bilanz fasst alles je Anlage zusammen. Für liNear exportieren schreibt die Spalten, die liNear liest.",
      when: [
        "Die Raumliste eines neuen Projekts aus den MEP-Räumen aufbauen.",
        "Luftmengen und Lasten je Raum und je RLT-Anlage ohne eigene Tabelle ermitteln.",
        "Die Raumliste an liNear übergeben."
      ],
      steps: [
        "[[Raumliste]] in der Gruppe Systeme & Räume auf dem Reiter TGA oder im Menüband klicken. Die MEP-Räume stehen nach Ebene und Nummer; ein Doppelklick führt hin.",
        "Räumen eine Raumart geben: Zeilen markieren, die Art wählen und [[Markierten Zeilen zuweisen]] klicken. Oder [[Aus Namen vorschlagen]]: Die Vorschläge stehen zuerst in einer eigenen Spalte, [[Vorschläge übernehmen]] setzt sie.",
        "Eine RLT-Anlage eintippen (die nächste freie ist schon eingetragen) oder eine aus dem Modell wählen und den markierten Zeilen [[Zuweisen]].",
        "[[Berechnen]] klicken. Es werden nur Ergebnisfelder geschrieben, in einem Rückgängig-Schritt, und jeder Wert wird zurückgelesen. Die Zusammenfassung listet Parameter, die dem Projekt fehlen oder ihren Wert nicht behalten haben.",
        "[[RLT-Bilanz]] öffnen: je Anlage Räume, Fläche, Volumen, Personen, Zuluft, Abluft, Luftbilanz und Lasten. Beide Tabellen gehen nach Excel.",
        "[[Für liNear exportieren…]] klicken für eine .xlsx oder .csv in der Spaltenfolge von liNear. Danach listet BusyBee Räume ohne Raumart, belüftete Räume ohne Anlage und nie berechnete Räume."
      ],
      settings: [
        ["Personen", "Die eigene Zahl des Raums, wenn gesetzt, sonst Fläche ÷ Personendichte, aufgerundet."],
        ["Luftmenge", "Die größte aus Luftwechsel × Volumen, DIN EN 16798-1 (Personen und Fläche, bei leeren Feldern aus der Luftqualitätskategorie) und der Mindestluftmenge, aufgerundet auf 10 m³/h. Ein Aufschlag kommt obendrauf. Zu- und Abluft nutzen die Faktoren der Raumart."],
        ["Heizen und Kühlen", "Fläche × W/m² der Raumart, aufgeteilt in den Anteil, den die Luft trägt, und den Rest für Heizflächen. Eine eingetragene Deckenleistung ersetzt den Heizflächenanteil."],
        ["Einheiten", "Luftmengen immer in m³/h und Lasten in W, egal welche Einheiten das Projekt zeigt."],
        ["Regeldatei", "Rundung, Aufschlag, Temperaturdifferenzen, die DIN-Tabelle, Raumart-Regeln, Statustexte und Parameternamen stehen in `%APPDATA%\\BusyBee\\room_list.json`. [[Regeln bearbeiten…]] öffnet sie, [[Regeln neu laden]] liest sie neu."],
        ["Parameter → Excel", "Jeder Parameter des markierten Raums mit Gruppe, Datentyp, Speicherart, GUID und ob er beschreibbar ist."]
      ],
      tips: [
        "Unten rechts sagt die Einrichtung, wie viele der Raumlisten-Parameter die Räume haben und welche fehlen.",
        "[[Revit-Auswahl übernehmen]] markiert die Zeilen der in Revit ausgewählten Räume."
      ],
      issues: [],
      shots: [{ src: "room-list.webp", alt: "Die Raumliste nach Berechnen: Räume mit Raumart, Personen, Zuluft, Abluft, Heizen und Kühlen, RLT-Anlage und Status" }]
    },

    "align-3d": {
      name: "3D-Ansichten ausrichten",
      tagline: "3D-Ansichten und ihre Schnittbereiche nach einem Gebäude drehen, das schräg zum Raster steht.",
      summary: "Bei einem gedrehten Gebäude schneidet ein gerader Schnittbereich es schräg an, und eine isometrische Ansicht schaut auf eine Ecke. 3D-Ansichten ausrichten holt den Gebäudewinkel von einem Bauteil, einer Kante, einer Verknüpfung oder als Zahl, dreht die angehakten Ansichten auf den nächsten Gebäudewinkel plus n × 45° und legt einen mitgedrehten Schnittbereich um den Modellinhalt.",
      when: [
        "Das Gebäude ist um, sagen wir, 23° gedreht, und jede 3D-Ansicht schaut schief darauf.",
        "Schnittbereiche ragen weit über ein gedrehtes Gebäude hinaus oder schneiden Teile ab."
      ],
      steps: [
        "[[3D-Ansichten ausrichten]] in der Gruppe Ebenen & Bereichsboxen auf dem Reiter Ansichten oder im Menüband klicken. 3D-Ansichten anhaken; die aktive ist schon angehakt.",
        "Den Gebäudewinkel holen: [[Bauteil anklicken]] (Wand, Rohr, Kanal, Raster, Linie, Decke, Familie oder CAD-Import), [[Kante anklicken]], [[In Verknüpfung anklicken]] oder in Grad eintippen. Jede der vier Gebäudeseiten ergibt denselben Winkel.",
        "Wählen, was ausgerichtet wird: Blickrichtung, Schnittbereich oder beides, und den Abstand des Schnittbereichs.",
        "[[Ausrichten]] klicken. Alle Ansichten ändern sich in einem Rückgängig-Schritt, offene Ansichten zoomen auf alles."
      ],
      settings: [
        ["Blickrichtung", "Dreht auf den nächsten Gebäudewinkel + n × 45°, damit eine isometrische Ansicht isometrisch bleibt. Gesperrte Ansichten behalten ihre Richtung."],
        ["Schnittbereich", "Mit dem Gebäude gedreht und um den Inhalt im alten Bereich gelegt, mit Abstand (0,30 m vorgegeben). Ansichten ohne Schnittbereich bekommen einen. Hat der alte Bereich das Gebäude schräg angeschnitten, reicht der neue darüber hinaus, und BusyBee sagt, um wie viel."]
      ],
      tips: ["Esc beim Anklicken bricht sauber ab und ändert nichts."],
      issues: [],
      shots: [{ src: "align-3d.webp", alt: "3D-Ansichten ausrichten: drei 3D-Ansichten angehakt, Gebäudewinkel 23°, Blickrichtung und Schnittbereich an" }]
    },

    "wrong-level": {
      name: "Falsche Ebene",
      tagline: "TGA-Elemente auf der falschen Ebene in geprüften Schritten auf die gewählten Ebenen setzen, ohne etwas zu verschieben.",
      summary: "Findet Rohre, Kanäle, Kabeltrassen, Formteile, Armaturen und Geräte, deren Ebene nicht die ist, unter der sie hängen, etwa einen Kanal auf Ebene 0 mit 9 m Versatz, der eigentlich unter Ebene 2 läuft. Du wählst die Zielebenen; jedes Element kommt auf die höchste angehakte Ebene auf oder unter ihm. Die Änderungen laufen in Schritten: Ebene und Höhe darüber ändern sich zusammen, also bewegt sich nichts, und verbundene Stränge ändern sich zusammen, also trennt sich nichts. Nach jedem Versuch prüft das Tool Lage, Verbindungen, neue Warnungen und Fehler, nimmt die Elemente zurück, die eins davon auslösen, und listet sie auf.",
      when: [
        "Ein großes TGA-Modell hat Tausende Elemente auf der falschen Ebene, und alles auf einmal zu ändern ist zu riskant.",
        "Bauteillisten je Ebene zeigen Kanäle und Rohre aus dem Geschoss darüber.",
        "Elemente hängen an Hilfsebenen (z. B. FFB), die wegsollen.",
        "Bevor Geschosswerte in Parameter geschrieben werden."
      ],
      steps: [
        "[[Falsche Ebene]] in der Gruppe Untersuchen auf dem Reiter Prüfen oder im Menüband klicken. Das Fenster öffnet groß.",
        "Unter [[Ebenen]] die Zielebenen anhaken, Gewerke, Toleranz und Elemente pro Schritt wählen. [[Elemente suchen]] klicken.",
        "[[Schritte]] zeigt den Plan: erst Einzelelemente nach Kategorie und Ebene, dann verbundene Stränge. Die eigene 3D-Ansicht nach neuer Ebene einfärben, um ihn zu prüfen.",
        "Einen Schritt wählen, um seine Gruppen zu sehen: Jeder verbundene Strang ist eine Gruppe, Einzelelemente einer Kategorie mit gleichem Ebenenwechsel eine weitere. Passt der Vorschlag nicht, pro Gruppe eine [[Neue Ebene]] wählen, oder die Gruppe abhaken, damit sie bleibt, wo sie ist.",
        "[[Schritt 1 ausführen]] klicken. Ergebnis in der Liste und in der Ansicht prüfen, dann den nächsten Schritt ausführen. [[Markierten Schritt rückgängig]] setzt einen Schritt zurück, auch nach dem Speichern.",
        "[[Probleme]] listet jedes Element, das seine Ebene behalten hat, mit Grund. Von Hand korrigieren und erneut suchen."
      ],
      settings: [
        ["Zielebenen", "Die Ebenen, auf denen Elemente landen dürfen. Pro Modell gespeichert."],
        ["Elemente pro Schritt", "500 vorgegeben. Ein verbundener Strang, der größer ist, bekommt einen eigenen Schritt."],
        ["Neue Ebene", "Pro Gruppe: Vorschlag (was die Prüfung gefunden hat) oder jede Ebene des Modells. Die Höhe nach dem Wechsel steht sofort da, gelb, wenn sie vom Vorschlag abweicht. [[Zurück zum Vorschlag]] setzt den Schritt zurück."],
        ["Gruppen auslassen", "Eine abgehakte Gruppe bleibt beim Schritt auf ihrer Ebene (\"Ausgelassen\"). [[Alle auswählen]] und [[Auswahl aufheben]] stehen über den Gruppen. Schon verschobene Gruppen sind ausgegraut."],
        ["Toleranz", "Wie weit ein Element unter eine Ebene reichen darf und trotzdem auf ihr liegt, z. B. ein Rohr in der Decke. 100 mm vorgegeben. Es zählt die Unterkante."],
        ["Bleibt unverändert", "Gehostete, fixierte, gruppierte und verschachtelte Elemente, Entwurfsoptionen, Fertigungsteile und Elemente anderer Benutzer werden aufgeführt, nie geändert."],
        ["Protokoll", "Jede Änderung landet in einer CSV-Datei pro Modell und Tag in %APPDATA%\\BusyBee\\WrongLevel."]
      ],
      tips: ["Vorher speichern bzw. synchronisieren und alle anderen bitten, nicht im Modell zu arbeiten, während die Schritte laufen.", "Jeder Schritt ist ein Revit-Rückgängig-Schritt. Nach Strg+Z erneut Elemente suchen, damit die Liste zum Modell passt."],
      issues: [],
      shots: [{ src: "wrong-level.webp", alt: "Falsche Ebene: der Plan in vier Schritten, der erste erledigt mit einem zurückgenommenen Element, die Ansicht nach neuer Ebene eingefärbt" }]
    },

    "point-clouds": {
      name: "Punktwolken",
      tagline: "Alle Punktwolken des Modells in einer Liste: zeigen, ausblenden, fixieren, einfärben und eine 3D-Ansicht eines Bereichs.",
      summary: "Listet die Punktwolken des Modells, ob die aktive Ansicht sie zeigt, ob sie fixiert sind und wie sie eingefärbt sind. In der Ansicht aus- oder einblenden, fixieren oder lösen, nach Höhe, Intensität oder Normalen einfärben, und einen Bereich im Grundriss wählen, um eine 3D-Ansicht mit Schnittbereich darum zu bekommen, so hoch wie der Ansichtsbereich des Grundrisses.",
      when: [
        "Ein Scan des Bestands ist verknüpft, und du brauchst ihn in manchen Ansichten, in anderen nicht.",
        "Einen Technikraum aus dem Scan in 3D ansehen, ohne den Rest."
      ],
      steps: [
        "[[Punktwolken]] in der Gruppe Ebenen & Bereichsboxen auf dem Reiter Ansichten oder im Menüband klicken.",
        "Punktwolken anhaken, dann [[In Ansicht ausblenden]] oder einblenden, [[Fixieren]] oder [[Lösen]].",
        "Eine Farbe wählen, zum Beispiel [[Nach Höhe]], und [[Einfärben]] klicken.",
        "Im Grundriss [[Bereich im Grundriss wählen]] klicken und ein Rechteck aufziehen. Eine 3D-Ansicht \"PC - <dein Name>\" öffnet mit Schnittbereich darum."
      ],
      settings: [
        ["Bereich im Grundriss wählen", "So hoch wie der Ansichtsbereich des Grundrisses. Dieselbe Ansicht wird jedes Mal wiederverwendet, jeder Nutzer hat also eine."]
      ],
      tips: [],
      issues: [],
      shots: [{ src: "point-clouds.webp", alt: "Punktwolken: drei Scans, zwei sichtbar, fixiert und nach Höhe eingefärbt, einer in der Ansicht ausgeblendet" }]
    },

    "select-by-id": {
      name: "ID auswählen",
      tagline: "Element-IDs einfügen und direkt hinspringen.",
      summary: "Füg eine oder mehrere Element-IDs ein, etwa aus einem Kollisionsbericht oder einer Warnung. BusyBee wählt die Elemente aus, zoomt hin und kann sie isolieren, in einen Schnittbereich setzen oder hervorheben. Nicht vorhandene IDs werden markiert.",
      when: [
        "Elemente aus einem Navisworks- oder Solibri-Bericht finden.",
        "Jemandem eine Liste von Elementen schicken: „Auswahl holen“ kopiert die IDs."
      ],
      steps: [
        "Klick unten im Bereich auf [[ID auswählen]].",
        "Füg die IDs mit [[Einfügen]] ein oder tipp sie ein, getrennt durch Semikolon, Komma oder Leerzeichen.",
        "Schalt die gewünschten Aktionen ein: [[Zoomen]], [[3D-Schnittbereich]], [[Isolieren]], [[Hervorheben]].",
        "Drück Enter oder [[OK]]. Die Liste zeigt jede ID mit Kategorie, Typ und Ebene.",
        "Ein Klick auf eine Zeile fokussiert das Element. [[Isolierung aufheben]] stellt die Ansicht wieder her."
      ],
      settings: [
        ["Auswahl holen", "Übernimmt die IDs der aktuellen Revit-Auswahl ins Feld und kopiert sie in die Zwischenablage."],
        ["Verlauf", "Deine letzten ID-Listen aus dieser Sitzung."],
        ["Hervorheben", "Gibt den Elementen kräftige temporäre Farben, damit du zwei kollidierende Elemente leicht unterscheidest."]
      ],
      tips: [],
      issues: ["select-id-links"],
      shots: [{ src: "select-id.webp", alt: "ID auswählen mit drei gefundenen Elementen und einer fehlenden ID" }]
    },

    "inspect-categories": {
      name: "Kategorien prüfen",
      tagline: "Sehen, welche Kategorien deine Auswahl enthält.",
      summary: "Listet die Kategorien der ausgewählten Elemente und kopiert sie in die Zwischenablage. Praktisch, wenn du für eine Regel oder einen Filter genaue Kategorienamen brauchst.",
      when: ["Du hast gemischte Elemente ausgewählt und brauchst ihre genauen Kategorienamen."],
      steps: [
        "Wähl Elemente in Revit aus.",
        "Klick unten im Bereich auf [[Kategorien prüfen]].",
        "Mit [[In Zwischenablage kopieren]] fügst du die Liste woanders ein."
      ],
      settings: [],
      tips: ["Die Liste ist eine Momentaufnahme. Für eine neue Auswahl öffnest du das Fenster einfach neu."],
      issues: [],
      shots: [{ src: "object-categories.webp", alt: "Ausgewählte Kategorien: 14 Elemente in fünf Kategorien" }]
    },

    "project-workspace": {
      name: "Multifunktionsleiste und Projekt-Arbeitsbereich",
      tagline: "Wo BusyBee in Revit sitzt und wie du die Einrichtung eines Projekts behältst.",
      summary: "BusyBee hat eine eigene Registerkarte in Revit. [[BusyBee Manager]] öffnet den Bereich mit allen Werkzeugen. Der Bereich ordnet die Werkzeuge in vier Reiter (TGA, Parameter, Ansichten, Prüfen), jeder mit ein paar Gruppen für eine Aufgabe. Die Multifunktionsleiste hat dieselben Reiter als Gruppen und jede Gruppe als Aufklappmenü, sodass du jedes Werkzeug auch ohne den Bereich starten kannst. Der Projekt-Arbeitsbereich speichert die Einstellungen aller offenen Werkzeuge in einem Ordner, etwa Regeln, Höhenbereiche, Kollisionskategorien und LOIN-Zuordnungen. Öffnest du den Ordner später oder gibst ihn weiter, sind die Werkzeuge gleich eingerichtet.",
      when: [
        "Du willst ein Werkzeug schnell starten oder ihm ein Tastenkürzel geben.",
        "Du hast Regeln für ein Projekt eingerichtet und willst sie nächste Woche wieder nutzen.",
        "Jemand übernimmt das Projekt und soll mit denselben Einstellungen arbeiten."
      ],
      steps: [
        "Öffne in Revit die Registerkarte BusyBee. Klick auf [[BusyBee Manager]] für den Bereich oder auf die Schaltfläche eines Werkzeugs, um es direkt zu öffnen.",
        "Um die Einrichtung eines Projekts zu behalten, öffne und richte die Werkzeuge ein, die du behalten willst.",
        "Klick im Bereich auf [[Projekt speichern]] und wähl einen Ordner, zum Beispiel neben dem Modell.",
        "Beim nächsten Mal klickst du auf [[Projekt öffnen]] und wählst denselben Ordner. BusyBee zeigt dir, welche Einstellungen geladen wurden."
      ],
      settings: [
        ["BusyBee Manager", "Öffnet den Bereich. Er dockt wie jeder Revit-Bereich neben dem Projektbrowser an."],
        ["TGA, Parameter, Ansichten, Prüfen", "Eine Gruppe pro Reiter, mit einem Aufklappmenü pro Gruppe, wie im Bereich."],
        ["Hilfe", "Öffnet diese Website."]
      ],
      tips: [
        "Das aktive Projekt mit Öffnen und Speichern steht in der Kopfzeile des Bereichs, neben dem Titel.",
        "Die Sonne oder der Mond in der Kopfzeile wählt eins von vier Farbschemata: BusyBee dunkel oder hell, oder Revit dunkel oder hell. Offene Fenster wechseln sofort.",
        "Die Schaltfläche ⓘ unten öffnet Über BusyBee und diese Anleitung. [[Alte Werkzeuge anzeigen]] holt dort die alten Werkzeuge zurück.",
        "Jedes Werkzeug kann ein Tastenkürzel bekommen: In Revit unter Ansicht > Benutzeroberfläche > Tastaturbefehle nach BusyBee suchen.",
        "Jedes Werkzeug hat zusätzlich eigene Schaltflächen zum Speichern und Laden der Konfiguration.",
        "Einstellungen funktionieren sprachübergreifend: in englischem Revit speichern, in deutschem öffnen.",
        "Alle sollten dieselbe BusyBee-Version nutzen. Einstellungen ab Version 1.9 lassen sich in älteren Versionen nicht richtig laden."
      ],
      issues: ["mixed-versions"],
      shots: [
        { src: "ribbon-de.webp", de: true, alt: "Die Registerkarte BusyBee mit den Gruppen Automatisierung, Prüfung & Qualität, Hilfsmittel und Hilfe" },
        { src: "pane-de.webp", de: true, alt: "BusyBee-Bereich mit Projekt öffnen und Projekt speichern" }
      ]
    }
  },

  issuesPage: {
    title: "Bekannte Probleme",
    lead: "Was noch nicht so funktioniert, wie du es erwarten würdest, und wie du bis dahin drum herum kommst. Findest du etwas, das hier fehlt, sag Sascha Bescheid und schick das heutige Protokoll aus `%LOCALAPPDATA%\\BusyBee\\logs` mit."
  },

  issues: [
    { id: "openings-limits", title: "Durchbrüche setzen überspringt manche Kollisionen",
      body: "Durchbrüche werden nur gesetzt, wo ein gerader Luftkanal, ein Rohr, eine Kabeltrasse oder ein Leerrohr eine Wand oder Decke des geöffneten Modells kreuzt. Gekrümmte Wände, Vorhangfassaden, schräge Elemente (zwischen 17° und 72° zur Horizontalen) und andere Kollisionsarten werden übersprungen und in der Zusammenfassung gezählt. Die Durchbrüche sind einfache Revit-Öffnungen, keine Durchbruchsfamilien oder Hülsen.",
      fix: "Schau nach Durchbrüche setzen in die Zusammenfassung und setz die übersprungenen von Hand." },
    { id: "linked-primary", title: "Kollisionen mit verknüpftem Primärelement lassen sich nicht auswählen oder einfärben",
      body: "Kommen die Primärelemente aus einer Verknüpfung, erlaubt Revit nicht, sie im Hostmodell auszuwählen oder einzufärben.",
      fix: "Nutz 3D-Zoom, 3D-Schnittbereich oder Elemente isolieren, oder exportier BCF." },
    { id: "reports-english", title: "Exportierte Berichte bleiben englisch",
      body: "CSV- und HTML-Berichte, Revits eigene Fehlertexte, die Namen der drei Standardregeln der Qualitätskontrolle und einige feste Listeneinträge wie All Categories, Main Model und All Linked Models bleiben englisch, weil die Werkzeuge sie auch speichern und vergleichen.",
      fix: "Nicht nötig. Alles andere in BusyBee folgt der Sprache, die du wählst." },
    { id: "type-param-writes", title: "Typparameter bekommen den Wert des letzten Exemplars",
      body: "Ist der Zielparameter ein Typparameter, schreibt jedes Exemplar dieses Typs in denselben Wert; das letzte gewinnt. Liegen zum Beispiel zwei Türen eines Typs in verschiedenen Räumen, bekommt der Typ nur eine der beiden Raumnummern.",
      fix: "Schreib elementbezogene Werte in Exemplarparameter. Nimm Typparameter nur für Werte, die für alle Exemplare des Typs gleich sind." },
    { id: "revit-busy", title: "Revit ist während eines Laufs nicht bedienbar",
      body: "Revit lässt immer nur eine Änderung am Modell gleichzeitig zu. Das Fortschrittsfenster reagiert weiter, aber Revit selbst wartet bis zum Ende des Laufs.",
      fix: "Verkleinere bei großen Modellen den Umfang, etwa mit einer 3D-Ansicht nur eines Geschosses. Abbrechen greift nach dem aktuellen Element." },
    { id: "clash-one-link", title: "Ein verknüpftes Modell pro Kollisionslauf",
      body: "Du kannst das Hauptmodell gegen sich selbst oder gegen ein verknüpftes Modell prüfen. Verknüpfung gegen Verknüpfung oder alle Verknüpfungen auf einmal geht noch nicht.",
      fix: "Prüf pro Verknüpfung einmal und sichere jedes Ergebnis mit „Datei → Kollisionen speichern“." },
    { id: "clash-no-bcf", title: "Noch kein BCF-Export",
      body: "Kollisionsergebnisse lassen sich als CSV exportieren oder als BusyBee-Datei speichern, aber nicht als BCF.",
      fix: "Nutz den CSV-Export und „ID auswählen“, um Kollisionen weiterzugeben und zu finden." },
    { id: "health-score-size", title: "Große Modelle bekommen fast 0 Punkte",
      body: "Die Bewertung zieht Punkte pro Warnung ab und berücksichtigt die Modellgröße nicht. Ein großes Modell mit tausend kleinen Warnungen landet nahe 0 %, auch wenn es eigentlich gut in Schuss ist.",
      fix: "Vergleich die Bewertung eines Modells über die Zeit und achte auf die Anzahl kritischer und mittlerer Warnungen statt auf die Summe." },
    { id: "health-low-severity", title: "Viele TGA-Warnungen gelten als niedrig",
      body: "Der Schweregrad kommt aus einer festen Liste von Überlappungs-, Verbindungs-, Ungenauigkeits- und Raumwarnungen. Andere, etwa System- und Durchflusswarnungen, zählen als niedrig.",
      fix: "Filter die niedrigen Warnungen und schau dir die Gruppennamen an; einige sind für TGA-Modelle wichtig." },
    { id: "qc-all-categories", title: "„Alle Kategorien“ meldet Elemente ohne den Parameter",
      body: "Eine Regel mit „Alle Kategorien“ prüft auch Elemente wie Modelllinien, die den Parameter gar nicht haben, und meldet sie als fehlend.",
      fix: "Wähl nur die Kategorien, für die die Regel gedacht ist." },
    { id: "loin-headers", title: "Die LOIN-Matrix braucht feste Überschriften",
      body: "Der Import sucht die Spaltenüberschriften Attribut / Parameter, Datentyp und ab LPH in den ersten 10 Zeilen. Eine Matrix mit anderen Überschriften lädt keine Regeln.",
      fix: "Benenn die Überschriften in deiner Excel-Datei um oder fang mit der Beispielmatrix auf der Seite der LOIN-Qualitätsprüfung an." },
    { id: "spatial-linked-rooms", title: "Räume in verknüpften Modellen werden nicht gefunden",
      body: "Die Raum-Zuordnung findet nur Räume und MEP-Räume im geöffneten Modell. In TGA-Modellen liegen die Räume meist im verknüpften Architekturmodell.",
      fix: "Nutz MEP-Räume im eigenen Modell oder warte auf die Unterstützung verknüpfter Räume." },
    { id: "color-repeat", title: "Farben wiederholen sich nach zwanzig Textwerten",
      body: "Für Textwerte gibt es zwanzig verschiedene Farben. Bei mehr Werten werden Farben wiederverwendet.",
      fix: "Klick in der Legende auf ein Farbfeld, um wichtigen Werten eine eigene Farbe zu geben, oder isolier einen Wert nach dem anderen." },
    { id: "select-id-links", title: "Nur Element-IDs aus dem geöffneten Modell",
      body: "„ID auswählen“ findet keine Elemente in verknüpften Modellen und keine UniqueIds.",
      fix: "Öffne das verknüpfte Modell selbst, um seine IDs nachzuschlagen." },
    { id: "english-messages", title: "Einige Meldungen sind noch auf Englisch",
      body: "Ein paar Ergebnis- und Fehlermeldungen bleiben auf Englisch, auch wenn BusyBee auf Deutsch steht.",
      fix: "Nicht nötig, der Inhalt ist derselbe. Sie werden noch übersetzt." },
    { id: "mixed-versions", title: "Ältere Versionen lesen neue Einstellungen nicht",
      body: "Einstellungen ab BusyBee 1.9 speichern Kategorien und Parameter sprachunabhängig, und das verstehen ältere Versionen nicht.",
      fix: "Achte darauf, dass alle im Projekt die aktuelle Version nutzen." }
  ],

  changes: {
    title: "Änderungen",
    lead: "Was sich in jeder Version geändert hat, die ans Team verteilt wurde. Dazwischen baut Sascha viele Testversionen; die sind hier zusammengefasst."
  },

  roadmap: {
    title: "Roadmap",
    lead: "Was fertig ist, was gerade entsteht und was als Nächstes kommt. Punkte wandern während der Entwicklung von geplant zu veröffentlicht; veröffentlicht heißt, es ist in einer Version, die du installieren kannst."
  }
};
