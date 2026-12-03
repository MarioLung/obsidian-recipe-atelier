"use strict";
/* Recipe Atelier – recipe management for baking, cooking and pastry */
const obsidian = require("obsidian");
const { Plugin, ItemView, Modal, Notice, PluginSettingTab, Setting, TFile, normalizePath, setIcon, Platform, moment, TFolder, arrayBufferToBase64, base64ToArrayBuffer } = obsidian;

const VIEW_DASH = "recipe-atelier-dashboard";
const VIEW_EDIT = "recipe-atelier-editor";
const FENCE = "```";
const BLOCK_LANG = "recipe-manager";

/* ------------------------------------------------------------------ */
/* Sprache (Deutsch / English)                                         */
/* ------------------------------------------------------------------ */
let LANG = "en";
const EN = {
 "Rezepte": "Recipes",
 "Rezepte/Rohstoffe": "Recipes/Ingredients",
 "Rezepte/Bilder": "Recipes/Images",
 "Backen": "Baking",
 "Kochen": "Cooking",
 "Konditorei": "Pastry",
 "Stk.": "pcs.",
 "EL": "tbsp",
 "TL": "tsp",
 "Msp.": "dash",
 "Prise": "pinch",
 "Becher": "cup",
 "Pkg.": "pkg.",
 "Bund": "bunch",
 "Zehe": "clove",
 "Teigtemperatur": "Dough temperature",
 "Teigruhe": "Dough rest",
 "Stockgare": "Bulk proof",
 "Stückgare": "Final proof",
 "Backtemperatur": "Baking temperature",
 "Unterhitze": "Bottom heat",
 "Oberhitze": "Top heat",
 "Backzeit": "Baking time",
 "Programm": "Program",
 "Ausrollen": "Rolling out",
 "Knetzeit": "Kneading time",
 "Reifezeit": "Maturing time",
 "Kerntemperatur": "Core temperature",
 "Form / Blech": "Mold / tray",
 "Haltbarkeit": "Shelf life",
 "Teig": "Dough",
 "Neues Rezept": "New recipe",
 "Mehl": "Flour",
 "Wasser": "Water",
 "Salz": "Salt",
 "Hefe": "Yeast",
 "Masse": "Batter",
 "Zutaten": "Ingredients",
 "Dashboard öffnen": "Open dashboard",
 "Neuer Rohstoff": "New ingredient",
 "Rezepte exportieren …": "Export recipes…",
 "Rezepte importieren …": "Import recipes…",
 "Variante des aktuellen Rezepts erstellen": "Create variant of the current recipe",
 "Aktuelles Rezept im Editor öffnen": "Open current recipe in the editor",
 "Rezeptdaten ungültig: ": "Invalid recipe data: ",
 "Im Rezept-Editor öffnen": "Open in recipe editor",
 "Variante erstellen …": "Create variant…",
 "Rezept exportieren …": "Export recipe…",
 "Sonstige": "Other",
 " (Variante)": " (variant)",
 " (Import)": " (import)",
 "Name fehlt": "Name is missing",
 "Rohstoff existiert bereits": "Ingredient already exists",
 "Bild konnte nicht gespeichert werden: ": "Could not save image: ",
 "Variante von ": "Variant of ",
 "Bearbeiten": "Edit",
 "Gesamtgewicht": "Total weight",
 "Stück à ": "pcs @ ",
 "ca. ": "approx. ",
 "Gebäckgewicht (−": "Baked weight (−",
 "Portionen": "Portions",
 "Blech": "Tray",
 "Materialkosten": "Material cost",
 "pro Stück": "per piece",
 "pro Portion": "per portion",
 "pro Blech": "per tray",
 "Umrechnen:": "Scale:",
 "Stück": "Pieces",
 "× Faktor": "× factor",
 " g pro Stück": " g per piece",
 "Summe": "Total",
 " – Alternative wählen": " – choose alternative",
 "Gesamt (eingerechnete Teile)": "Total (counted parts)",
 "Zubereitung": "Method",
 "Notizen": "Notes",
 "Rohstoffe": "Ingredients",
 "Rezepte suchen …": "Search recipes…",
 "Alle": "All",
 "Keine Rezepte gefunden. Lege mit „Neues Rezept“ dein erstes Rezept an.": "No recipes found. Create your first recipe with “New recipe”.",
 " Teile": " parts",
 "Variante": "Variant",
 " Stk.": " pcs.",
 " Port.": " portions",
 " Blech": " tray",
 "Variante erstellen": "Create variant",
 "Duplizieren": "Duplicate",
 " Kopie": " copy",
 "Löschen": "Delete",
 "Rezept löschen?": "Delete recipe?",
 "“ wird in den Papierkorb verschoben.": "” will be moved to the trash.",
 "Rohstoffe suchen …": "Search ingredients…",
 "Noch keine Rohstoffe. Lege Mehl, Hefe, Butter … mit Preis und Lieferant an.": "No ingredients yet. Add flour, yeast, butter … with price and supplier.",
 "Rohstoff": "Ingredient",
 "Kategorie": "Category",
 "Lieferant": "Supplier",
 "Verpackung": "Packaging",
 "Packungsgewicht": "Package size",
 "Preis": "Price",
 "Preis / kg · Stk.": "Price / kg · pc.",
 " / kg": " / kg",
 " / Stk.": " / pc.",
 "Rohstoff löschen?": "Delete ingredient?",
 "Abbrechen": "Cancel",
 "Ja": "Yes",
 "„": "“",
 "Erstellt eine vollständige Kopie von „": "Creates a complete copy of “",
 "“ (Teile, Zutaten, Schritte, Fotos). Danach kannst du die Variante im Editor ändern; sie bleibt mit dem Original verknüpft.": "” (parts, ingredients, steps, photos). You can then edit the variant in the editor; it stays linked to the original.",
 "Name der Variante": "Variant name",
 "Danach im Editor öffnen": "Open in editor afterwards",
 "Variante anlegen": "Create variant",
 "Variante „": "Variant “",
 "“ angelegt": "” created",
 "Fehler: ": "Error: ",
 "Rezepte exportieren": "Export recipes",
 "Rezepte filtern …": "Filter recipes…",
 "Keine": "None",
 " von ": " of ",
 " Rezepten ausgewählt": " recipes selected",
 "Verwendete Rohstoffe mitnehmen": "Include used ingredients",
 "Preise, Lieferanten, Verpackung der in den Rezepten genutzten Rohstoffe.": "Prices, suppliers and packaging of the ingredients used in the recipes.",
 "Alle Rohstoffe mitnehmen": "Include all ingredients",
 "Bilder mitnehmen": "Include images",
 "Endergebnis- und Schrittfotos (werden in die Datei eingebettet).": "Photos of the result and of the steps (embedded in the file).",
 "Dateiname": "File name",
 "Bitte mindestens ein Rezept auswählen.": "Please select at least one recipe.",
 "Export läuft …": "Exporting…",
 "Gespeichert: ": "Saved: ",
 "Download nicht möglich – bitte „Im Vault speichern“ nutzen.": "Download not possible – please use “Save to vault”.",
 "Export heruntergeladen: ": "Export downloaded: ",
 " Rezepte, ": " recipes, ",
 " Rohstoffe, ": " ingredients, ",
 " Bilder exportiert": " images exported",
 "Export fehlgeschlagen: ": "Export failed: ",
 "Im Vault speichern": "Save to vault",
 "Als Datei herunterladen": "Download as file",
 "Rezepte importieren": "Import recipes",
 "Wähle eine Export-Datei (.rmbundle.json) von deinem Rechner oder aus dem Vault.": "Choose an export file (.rmbundle.json) from your device or from the vault.",
 "Export-Dateien im Vault": "Export files in the vault",
 " Bilder in der Datei.": " images in the file.",
 "Rohstoffe importieren": "Import ingredients",
 "Vorhandene Rohstoffe bleiben unverändert (außer bei „überschreiben“).": "Existing ingredients stay unchanged (except with “overwrite”).",
 "Bilder importieren": "Import images",
 "Wenn ein Rezept schon existiert": "If a recipe already exists",
 "Als Kopie anlegen": "Create as copy",
 "Überspringen": "Skip",
 "Überschreiben": "Overwrite",
 "Andere Datei": "Other file",
 "Importieren": "Import",
 "Keine Rezepte ausgewählt.": "No recipes selected.",
 "Import: ": "Import: ",
 " Bilder neu; ": " new images; ",
 " überschrieben, ": " overwritten, ",
 " übersprungen": " skipped",
 "Import fehlgeschlagen: ": "Import failed: ",
 "Keine Recipe-Atelier-Exportdatei": "Not a Recipe Atelier export file",
 "Datei nicht lesbar: ": "File not readable: ",
 "Titel": "Title",
 "z. B. Roggenbrot": "e.g. rye bread",
 "Anlegen": "Create",
 "Rohstoff bearbeiten": "Edit ingredient",
 "z. B. Weizenmehl W700": "e.g. bread flour",
 "Mehl, Milchprodukte, Gewürze …": "Flour, dairy, spices…",
 "Name des Lieferanten": "Supplier name",
 "Lieferanten-Homepage": "Supplier website",
 "Verpackungseinheit": "Packaging unit",
 "Sack, Karton, Eimer, Packung …": "Bag, box, bucket, pack…",
 "Verpackungsgewicht / -inhalt": "Package weight / content",
 "Preis pro Verpackung": "Price per package",
 "in ": "in ",
 "Artikelnummer": "Article number",
 "Allergene": "Allergens",
 "z. B. Gluten, Milch, Ei": "e.g. gluten, milk, egg",
 "Notiz": "Note",
 "Speichern": "Save",
 "Rezept": "Recipe",
 "Rezept bearbeiten": "Edit recipe",
 "Ungespeichert …": "Unsaved…",
 "Gespeichert ✓": "Saved ✓",
 "Speichern fehlgeschlagen: ": "Saving failed: ",
 "Ansicht": "View",
 "Exportieren": "Export",
 "Variante von: ": "Variant of: ",
 "Rezepttitel": "Recipe title",
 "Tags (Komma getrennt)": "Tags (comma separated)",
 "brot, sauerteig …": "bread, sourdough…",
 "Endergebnis (Foto)": "Result (photo)",
 "Beschreibung / Info": "Description / info",
 "Kurzbeschreibung, Herkunft, Hinweise …": "Short description, origin, notes…",
 "Zutaten & Teile": "Ingredients & parts",
 "Ein Rezept kann aus mehreren Teilen bestehen (z. B. Teig, Ziehfett, Füllung). Im Prozent-Modus wird die Menge aus dem Anteil berechnet; ändert man eine Menge, werden alle anderen proportional umgerechnet. Im Mengen-Modus gibst du Mengen ein und die Anteile werden berechnet.": "A recipe can consist of several parts (e.g. dough, laminating fat, filling). In percent mode the amount is calculated from the percentage; if you change an amount, all others are rescaled proportionally. In amount mode you enter amounts and the percentages are calculated.",
 "Teil hinzufügen (z. B. Füllung)": "Add part (e.g. filling)",
 "Teil ": "Part ",
 "Ausbeute & Stückberechnung": "Yield & piece calculation",
 "Backen / Herstellung – Parameter": "Baking / production parameters",
 "Herstellungsschritte": "Method steps",
 "Zusatzinfos / Notizen": "Additional info / notes",
 "Tipps, Varianten, Lagerung, Allergene …": "Tips, variants, storage, allergens…",
 "Keine Kosten berechenbar": "No cost available",
 "Lege Rohstoffe mit Preis an – Zutaten mit gleichem Namen werden automatisch zugeordnet.": "Add ingredients with a price – recipe ingredients with the same name are matched automatically.",
 "Materialkosten: ": "Material cost: ",
 " pro Stück": " per piece",
 " pro Portion": " per portion",
 " pro kg Gesamtgewicht": " per kg total weight",
 "Entfernen": "Remove",
 "Foto wählen oder hierher ziehen": "Choose a photo or drop it here",
 "Name des Teils": "Part name",
 "Prozent-Modus (Anteil → Menge)": "Percent mode (share → amount)",
 "Mengen-Modus (Menge → Anteil)": "Amount mode (amount → share)",
 "Nach oben": "Move up",
 "Nach unten": "Move down",
 "Teil löschen": "Delete part",
 "Teil löschen?": "Delete part?",
 "“ mit allen Zutaten entfernen?": "” with all ingredients?",
 "Bezug (= 100 %)": "Reference (= 100 %)",
 "Eine Zutat (z. B. Mehl)": "One ingredient (e.g. flour)",
 "Eigene Bezugsmenge": "Own reference amount",
 "Summe eines anderen Teils": "Total of another part",
 "Gesamtgewicht dieses Teils": "Total weight of this part",
 "Eine Zutat": "One ingredient",
 "Teil": "Part",
 "Bezugsmenge ": "Reference amount ",
 "Summenzeile (Bezeichnung)": "Total row (label)",
 "z. B. Mischteig, Fülle": "e.g. mixed dough, filling",
 "Alternative zu (Gruppe)": "Alternative to (group)",
 "z. B. Füllung": "e.g. Filling",
 "Menge pro Stück (g)": "Amount per piece (g)",
 "z. B. 20": "e.g. 20",
 "In Gesamtgewicht einrechnen": "Count towards total weight",
 "Anteil in Ansicht zeigen": "Show share in view",
 "Basis": "Base",
 "Zutat": "Ingredient",
 "Menge": "Amount",
 "Einheit": "Unit",
 "Anteil %": "Share %",
 "Kosten": "Cost",
 "z. B. 5 Stück": "e.g. 5 pieces",
 "Verknüpfung lösen": "Remove link",
 "Mit Summe eines anderen Teils verknüpfen (z. B. Poolish)": "Link to the total of another part (e.g. poolish)",
 "Es gibt keinen anderen Teil zum Verknüpfen.": "There is no other part to link to.",
 "Zutat entfernen": "Remove ingredient",
 "Bezeichnung des Gesamtgewichts": "Label of the total weight",
 "z. B. Blätterteig, Rezeptgewicht": "e.g. puff pastry, recipe weight",
 "Gesamtgewicht (": "Total weight (",
 ") – änderbar, skaliert alle Mengen": ") – editable, scales all amounts",
 "Ausgabe": "Output",
 "Stück (z. B. Brot, Gebäck)": "Pieces (e.g. bread, pastries)",
 "Portionen (z. B. Kochen)": "Portions (e.g. cooking)",
 "Blech (z. B. 60 x 40 cm)": "Tray (e.g. 60 x 40 cm)",
 "keine Angabe": "not specified",
 "Stückgewicht / Pressgewicht (g)": "Piece weight (g)",
 "Stückzahl – änderbar, skaliert alle Mengen": "Number of pieces – editable, scales all amounts",
 "Backverlust (%) – optional": "Baking loss (%) – optional",
 " Stück": " pieces",
 "Gebäckgewicht je Stück ≈ ": "Baked weight per piece ≈ ",
 "Blechgröße": "Tray size",
 "Anzahl Bleche – änderbar, rechnet alle Mengen neu": "Number of trays – editable, recalculates all amounts",
 "Alle Mengen mit Faktor multiplizieren": "Multiply all amounts by a factor",
 "Anwenden": "Apply",
 "Faktor > 0 eingeben": "Enter a factor > 0",
 "Skaliert auch die Portionenzahl (z. B. 2 Portionen → ×3 = 6 Portionen).": "Also scales the number of portions (e.g. 2 portions → ×3 = 6 portions).",
 "Bezeichnung": "Label",
 "Wert (z. B. 230 °C, 35 Min.)": "Value (e.g. 230 °C, 35 min)",
 "Parameter": "Parameters",
 "Standard-Backparameter einfügen": "Insert standard baking parameters",
 "Arbeitsschritt beschreiben …": "Describe the step…",
 "Schritt löschen": "Delete step",
 "Schritt hinzufügen": "Add step",
 "Rezeptordner": "Recipe folder",
 "Hier werden neue Rezepte angelegt.": "New recipes are created here.",
 "Rohstoffordner": "Ingredient folder",
 "Rohstoffe werden als Notizen mit Eigenschaften gespeichert.": "Ingredients are stored as notes with properties.",
 "Bilderordner": "Image folder",
 "Fotos von Endergebnis und Arbeitsschritten.": "Photos of the result and of the steps.",
 "Mengenanzeige (Prozent-Modus)": "Weight display (percent mode)",
 "Einheit für Mengen in Bäckerrezepten.": "Unit used for amounts in baker's recipes.",
 "Kilogramm (0,470 kg)": "Kilograms (0.470 kg)",
 "Gramm (470 g)": "Grams (470 g)",
 "Währungssymbol": "Currency symbol",
 "Kosten anzeigen": "Show costs",
 "Materialkosten aus den Rohstoffpreisen berechnen.": "Calculate material costs from ingredient prices.",
 "Rezepte nach Kategorie sortieren": "Sort recipes by category",
 "Verschiebt alle vorhandenen Rezepte in Unterordner ihrer Kategorie.": "Moves all existing recipes into sub-folders of their category.",
 "Jetzt sortieren": "Sort now",
 " Rezept(e) verschoben": " recipe(s) moved",
 "Kategorien": "Categories",
 "Komma getrennt. Jede Kategorie bekommt einen Unterordner im Rezeptordner.": "Comma separated. Each category gets a sub-folder in the recipe folder.",
 "Sprache": "Language",
 "Sprache der Oberfläche. „Automatisch“ folgt der Sprache von Obsidian.": "Language of the interface. “Automatic” follows the language of Obsidian.",
 "Automatisch (wie Obsidian)": "Automatic (same as Obsidian)",
 "1 Rezept": "1 recipe",
 " Rezepte": " recipes",
 "Verwendet in 1 Rezept": "Used in 1 recipe",
 "Verwendet in ": "Used in ",
 " Rezepten": " recipes",
 "Verwendet": "Used",
 "Nach Verwendung sortieren": "Sort by usage",
 "Nicht verwendet": "Not used",
 "Verwendung: ": "Usage: ",
 "Keine Rezepte verwenden diesen Rohstoff.": "No recipe uses this ingredient.",
 "Gesamt in allen Rezepten: ": "Total across all recipes: ",
 "Rezepte mit diesem Rohstoff": "Recipes using this ingredient",
 "Auswählen oder eigenen Text eingeben": "Choose or type your own",
 "Sack": "Bag",
 "Karton": "Box",
 "Kiste": "Crate",
 "Eimer": "Bucket",
 "Kanister": "Canister",
 "Fass": "Barrel",
 "Flasche": "Bottle",
 "Packung": "Pack",
 "Beutel": "Pouch",
 "Dose": "Can",
 "Glas": "Jar",
 "Tube": "Tube",
 "Tray": "Tray",
 "Palette": "Pallet",
 "Block": "Block",
 "Würfel": "Cube",
 "Stange": "Stick",
 "Tetra Pak": "Carton",
 "Bag-in-Box": "Bag-in-box",
 "Eigenschaften": "Properties",
 "Rohstoff umbenannt – Rezepte angepasst: ": "Ingredient renamed – recipes updated: ",
 "Nr.": "No.",
 "Feste Rohstoffnummer – wird automatisch vergeben und kann nicht geändert werden": "Fixed ingredient number – assigned automatically and cannot be changed",
 "wird beim Speichern vergeben": "assigned on save",
 "Rohstoffnummern vergeben: ": "Ingredient numbers assigned: ",
 " · Rezepte verknüpft: ": " · recipes linked: ",
 "Rezepte mit Rohstoffnummern verknüpfen": "Link recipes to ingredient numbers",
 "Vergibt fehlende Rohstoffnummern und verknüpft alle Zutaten der Rezepte mit der Nummer des gleichnamigen Rohstoffs.": "Assigns missing ingredient numbers and links all recipe ingredients to the number of the ingredient with the same name.",
 "Jetzt verknüpfen": "Link now",
 "Fertig": "Done",
 "Gewicht pro Stück (g)": "Weight per piece (g)",
 "Zum Umrechnen von Stück in Gramm, z. B. Ei ≈ 55 g. Nötig, wenn der Preis pro Stück gilt, das Rezept aber in kg/g rechnet.": "Used to convert pieces to grams, e.g. egg ≈ 55 g. Needed when the price is per piece but the recipe uses kg/g.",
 "Preis vorhanden, aber nicht umrechenbar – beim Rohstoff „Gewicht pro Stück“ bzw. die passende Einheit eintragen": "Price available but cannot be converted – enter “Weight per piece” or a matching unit on the ingredient",
 "Brot": "Bread",
 "Kleingebäck & Semmeln": "Rolls & small pastries",
 "Sauerteig & Vorteige": "Sourdough & preferments",
 "Zöpfe & Hefegebäck": "Braids & yeast pastries",
 "Suppen": "Soups",
 "Hauptspeisen": "Main dishes",
 "Beilagen": "Side dishes",
 "Saucen": "Sauces",
 "Hefeteig": "Yeast dough",
 "Plunder & Strudel": "Laminated dough & strudel",
 "Mürb- & Brandteig": "Short crust & choux",
 "Kuchen & Blechkuchen": "Cakes & tray bakes",
 "Rouladen & Massen": "Rolls & batters",
 "Füllungen & Cremen": "Fillings & creams",
 "Weihnachtsgebäck": "Christmas pastry",
 "Rahmen": "Frame",
 "Kastenform": "Loaf pan",
 "Gugelhupfform": "Bundt pan",
 "Wähenform": "Tart pan",
 "Bereich": "Area",
 "Unterbereich": "Subarea",
 "Tag": "Tag",
 "Unterordner je Unterbereich": "Sub-folders per subarea",
 "Legt Rezepte in Bereich/Unterbereich-Ordnern ab (sonst nur Bereich).": "Stores recipes in area/subarea folders (otherwise area only).",
 "Bereiche und Unterbereiche": "Areas and subareas",
 "Eine Zeile je Bereich: „Bereich: Unterbereich 1, Unterbereich 2“.": "One line per area: “Area: subarea 1, subarea 2”.",
 "Tag-Vorschläge": "Tag suggestions",
 "Komma getrennt. Zusätzlich werden alle bereits verwendeten Tags vorgeschlagen.": "Comma separated. All tags already in use are suggested as well.",
 "Blechgrößen und Formen": "Tray sizes and pans",
 "Eine Zeile je Größe: „Name | Faktor“. Der Faktor rechnet beim Wechsel der Größe die Mengen um (60 x 40 cm = 1).": "One line per size: “Name | factor”. The factor rescales amounts when you change the size (60 x 40 cm = 1).",
 "Blechgröße / Form – beim Wechseln werden die Mengen umgerechnet": "Tray size / pan – amounts are rescaled when you change it",
 "Mengen umgerechnet ×": "Amounts rescaled ×",
 "Stück pro Preß – optional": "Pieces per press – optional",
 "Preßzahl – änderbar, skaliert alle Mengen": "Press count – editable, scales all amounts",
 "Preß (à ": "Press (of ",
 " Stk.)": " pcs.)",
 "Zielwert (Zielwertsuche)": "Target value (goal seek)",
 "Wähle eine Größe und den gewünschten Wert – alle Mengen werden so umgerechnet, dass der Wert erreicht wird.": "Choose a quantity and the value you want – all amounts are rescaled so that it is reached.",
 "Gesamtgewicht (Rezeptgewicht)": "Total weight (recipe weight)",
 "Stückzahl": "Number of pieces",
 "Anzahl Bleche": "Number of trays",
 "Formen mit Teigeinlage (optional): eine Zeile je Form „Name | Gewicht in g“": "Moulds with dough weight (optional): one line per mould \"Name | weight in g\"",
 "z. B. Gugelhupfform | 2820": "e.g. Bundt pan | 2820",
 "je Stück/Form": "per piece/mould",
 "Teigeinlage (g): ": "Dough weight (g): ",
 "Stückzahl ca.: ": "Pieces approx.: ",
 "Beschreibung unter der Tabelle (eine Zeile je Zeile)": "Description below the table (one line per row)",
 "z. B. TA = 200 %": "e.g. dough yield 200 %",
 "Stück pro Blech (optional)": "Pieces per tray (optional)",
 "Stück pro Portion (optional)": "Pieces per portion (optional)",
 "Stück pro Blech": "Pieces per tray",
 "Stück pro Portion": "Pieces per portion",
 "Stückzahl = ": "Piece count = ",
 "Summe: ": "Total: ",
 "Zielwert": "Target value",
 "aktuell: ": "current: ",
 "Auf Zielwert umrechnen": "Scale to target value",
 "Bitte einen Zielwert > 0 eingeben.": "Please enter a target value > 0.",
 "Format": "Format",
 "Plugin-Datei zum Wiederimportieren oder Excel-Mappe mit Formeln (Faktor, Zielwert, Kosten).": "Plugin file for re-importing, or an Excel workbook with formulas (factor, target value, costs).",
 "Plugin-Datei (.rmbundle.json)": "Plugin file (.rmbundle.json)",
 "Excel (.xlsx) mit Formeln": "Excel (.xlsx) with formulas",
 " Rezepte als Excel exportiert": " recipes exported to Excel",
 "← Inhaltsverzeichnis": "← Table of contents",
 "Faktor (1 = Rezept wie gespeichert)": "Factor (1 = recipe as saved)",
 "Wunschwert: ": "Desired value: ",
 "leer lassen = Faktor oben verwenden – oder hier den gewünschten Wert eintragen (Zielwert)": "leave empty = use the factor above – or enter the desired value here (target value)",
 "Wirksamer Faktor": "Effective factor",
 "Gespeicherter Wert: ": "Saved value: ",
 "Gesamtgewicht (kg)": "Total weight (kg)",
 "Alternative zu ": "Alternative to ",
 "nicht im Rezeptgewicht": "not in recipe weight",
 "Basismenge": "Base amount",
 "Gramm": "Grams",
 "Preis € / kg bzw. Stk.": "Price € / kg or pc.",
 "Kosten €": "Cost €",
 "Bezugsmenge (= 100 %)": "Reference amount (= 100 %)",
 "Zielmenge = Gramm je Stück × Stückzahl": "Target amount = grams per piece × pieces",
 "Rezeptgewicht (Summe der eingerechneten Teile)": "Recipe weight (sum of counted parts)",
 "Stückgewicht / Teigeinlage (g)": "Piece weight / dough weight (g)",
 "Stückzahl ca.": "Pieces approx.",
 "Stück pro Preß": "Pieces per press",
 "Preßzahl ca.": "Press count approx.",
 "Backverlust (%)": "Baking loss (%)",
 "Gebäckgewicht je Stück (g)": "Baked weight per piece (g)",
 "Materialkosten (erste Alternative)": "Material cost (first alternative)",
 "Kosten pro Stück": "Cost per piece",
 "Kosten pro Blech": "Cost per tray",
 "Kosten pro Portion": "Cost per portion",
 "Zielwertsuche in Excel: Daten → Was-wäre-wenn-Analyse → Zielwertsuche – Zielzelle: Stückzahl bzw. Rezeptgewicht, veränderbare Zelle: B4. Einfacher: Wunschwert in B5 eintragen.": "Goal seek in Excel: Data → What-If Analysis → Goal Seek – set cell: pieces or recipe weight, changing cell: B4. Easier: enter the desired value in B5.",
 "Inhaltsverzeichnis": "Table of contents",
 "Rezeptmappe": "Recipe folder",
 " Rezepte · exportiert ": " recipes · exported ",
 "Tags": "Tags",
 "Rezeptgewicht (kg)": "Recipe weight (kg)",
 "Materialkosten €": "Material cost €",
 "Rezepte als Excel exportieren …": "Export recipes to Excel…",
 "Rezeptgewicht (gesamt, ohne diesen Teil)": "Recipe weight (all, without this part)",
 "Anteil der Summe in %": "Share of the total in %",
  "Statt der Summe nur eine Zutat dieses Teils verwenden": "Use one ingredient of this part instead of the total",
  "Summe des Teils": "Total of the part",
  "Verknüpfung bearbeiten": "Edit link",
  "Hinweis zum Stückgewicht": "Note on piece weight",
  "Wird bei „≈ n Stück“ angezeigt, z. B. Größe M (53 bis unter 63 g).": "Shown next to “≈ n pieces”, e.g. size M (53 to under 63 g).",
  "Umbenennen nicht möglich: ": "Rename not possible: ",
  "Umbenennen nicht möglich": "Rename not possible",
  "Es gibt schon ein Rezept mit diesem Namen.": "A recipe with this name already exists.",
  "Rezepte für die Suche optimieren": "Optimize recipes for search",
  " Rezepte umgestellt": " recipes converted",
  "Weitere Angaben": "More details",
  "Bemerkung zur Teigeinlage": "Note for the dough weight",
  "z. B. Pressen und 2 zusammenschleifen": "e.g. press and roll two together",
  "Bemerkung": "Note",
  "Bemerkung zur Summenzeile": "Note for the total row",
  "z. B. 24 Stunden Quellzeit": "e.g. 24 hours soaking time",
  "Teigeinlage": "Dough weight",
  "je Preß": "per press",
  "je Stück": "per piece",
  "Preß": "presses",
  "Teigeinlage je Preß": "Dough weight per press",
  "Teigeinlage je Stück": "Dough weight per piece",
  "Stückzahl ca. (Preßzahl × ": "Pieces approx. (presses × ",
  "Teigeinlage je Preß (g)": "Dough weight per press (g)",
  "Preßzahl ca. = Gesamtgewicht ÷ Teigeinlage = ": "Presses approx. = total weight ÷ dough weight = ",
  "Stückzahl ca. = Preßzahl × ": "Pieces approx. = presses × ",
  "Stückzahl ca. = Gesamtgewicht ÷ Teigeinlage = ": "Pieces approx. = total weight ÷ dough weight = ",
  "Entspricht auch (anderer Rohstoff)": "Also equals (other ingredient)",
  "Zeigt im Rezept die Menge in einem anderen Rohstoff, z. B. Hefe Frisch → Hefe Trocken.": "Shows the amount in another ingredient in the recipe, e.g. fresh yeast → dry yeast.",
  "Umrechnungsfaktor": "Conversion factor",
  "1 g dieses Rohstoffs entspricht … g des anderen, z. B. 0,333 (ein Drittel).": "1 g of this ingredient equals … g of the other, e.g. 0.333 (one third).",
  "PATT-Programm (Gärunterbrechung)": "Retarder-proofer (PATT) program",
  "PATT-Programm anlegen (S0 – S4)": "Add PATT program (S0 – S4)",
  "PATT-Programm entfernen": "Remove PATT program",
  "Sammeln": "Collecting",
  "z. B. + 8 °C und 85 % Feuchte": "e.g. + 8 °C and 85 % humidity",
  "Stufe": "Stage",
  "Zeit": "Time",
  "Temperatur": "Temperature",
  "Feuchte": "Humidity",
  "Hinweise zum PATT (z. B. Endzeit, Stehzeiten)": "PATT notes (e.g. end time, standing times)",
  "Foto der Einstellung": "Photo of the settings",
  "diese Teile, Zeilen darüber": "this part, rows above",
  "Basis (100 %) des Teils": "Base (100 %) of the part",
  "Nicht in die Kosten einrechnen": "Exclude from cost",
  "Für Aufteilungen eines Gesamtrezepts (z. B. Sauerteig, Teig), damit die Kosten nicht doppelt zählen": "For breakdowns of a total recipe (e.g. sourdough, dough) so costs are not counted twice",
  "Glied entfernen": "Remove term",
  "Weiteres Glied (+/−) hinzufügen": "Add another term (+/−)",
 "% der Summe": "% of the total",
 "Eine Zutat dieses Teils von der Summe abziehen": "Subtract one ingredient of this part from the total",
 "− nichts abziehen": "− subtract nothing",
 "Rezeptgewicht": "Recipe weight"
};
/** Schlüssel sind die deutschen Texte; bei Englisch wird übersetzt. */
const tx = (k) => (LANG === "de" ? k : EN[k] !== undefined ? EN[k] : k);
function setLang(pref) {
  if (pref === "de" || pref === "en") { LANG = pref; return; }
  let l = "en";
  try { l = String(moment.locale() || "en").toLowerCase(); } catch (e) { /* ignorieren */ }
  LANG = l.indexOf("de") === 0 ? "de" : "en";
}
const numLocale = () => (LANG === "de" ? "de-DE" : "en-US");

function defaultSettings() {
  return {
    language: "auto",
    recipeFolder: tx("Rezepte"),
    ingredientFolder: tx("Rezepte/Rohstoffe"),
    imageFolder: tx("Rezepte/Bilder"),
    weightUnit: "kg",
    currency: "€",
    areas: defaultAreas(),
    tagList: [],
    trays: defaultTrays(),
    subFolders: true,
    showCost: true,
  };
}
const packagingChoices = () => [
  "Sack", "Karton", "Kiste", "Eimer", "Kanister", "Fass", "Flasche", "Packung", "Beutel", "Dose", "Glas", "Tube", "Becher",
  "Tray", "Palette", "Block", "Würfel", "Stange", "Tetra Pak", "Bag-in-Box",
].map((x) => tx(x));
function defaultAreas() {
  return [
    { name: tx("Backen"), subs: [tx("Brot"), tx("Kleingebäck & Semmeln"), tx("Sauerteig & Vorteige"), tx("Zöpfe & Hefegebäck")] },
    { name: tx("Kochen"), subs: [tx("Suppen"), tx("Hauptspeisen"), tx("Beilagen"), tx("Saucen")] },
    { name: tx("Konditorei"), subs: [tx("Hefeteig"), tx("Plunder & Strudel"), tx("Mürb- & Brandteig"), tx("Kuchen & Blechkuchen"), tx("Rouladen & Massen"), tx("Füllungen & Cremen"), tx("Weihnachtsgebäck")] },
  ];
}
function defaultTrays() {
  const b = tx("Blech") + " ";
  return [
    { name: b + "60 x 40 cm", factor: 1 }, { name: b + "76 x 48 cm", factor: 1.52 }, { name: b + "75 x 47 cm", factor: 1.47 },
    { name: b + "40 x 30 cm", factor: 0.5 }, { name: tx("Rahmen") + " 20 x 60 cm", factor: 0.5 },
    { name: tx("Kastenform") + " 26 x 11 cm", factor: 1 }, { name: tx("Gugelhupfform"), factor: 1 }, { name: tx("Wähenform"), factor: 1 },
  ];
}
/** Texte ↔ Einstellungen (ein Eintrag pro Zeile) */
function areasToText(areas) { return areas.map((a) => a.name + (a.subs && a.subs.length ? ": " + a.subs.join(", ") : "")).join("\n"); }
function textToAreas(t) {
  return String(t || "").split("\n").map((l) => l.trim()).filter(Boolean).map((l) => {
    const i = l.indexOf(":");
    const name = (i < 0 ? l : l.slice(0, i)).trim();
    const subs = i < 0 ? [] : l.slice(i + 1).split(",").map((x) => x.trim()).filter(Boolean);
    return { name, subs };
  }).filter((a) => a.name);
}
function traysToText(trays) { return trays.map((t) => t.name + " | " + String(t.factor).replace(".", ",")).join("\n"); }
function textToTrays(t) {
  return String(t || "").split("\n").map((l) => l.trim()).filter(Boolean).map((l) => {
    const p = l.split("|");
    return { name: p[0].trim(), factor: p[1] ? parseNum(p[1]) || 1 : 1 };
  }).filter((x) => x.name);
}
const unitChoices = () => ["g", "kg", "ml", "l", "m³", tx("Stk."), tx("EL"), tx("TL"), tx("Msp."), tx("Prise"), tx("Becher"), tx("Pkg."), tx("Bund"), tx("Zehe")];
const packUnits = () => ["g", "kg", "ml", "l", "m³", tx("Stk.")];
const paramSuggestions = () => [
  tx("Teigtemperatur"), tx("Teigruhe"), tx("Stockgare"), tx("Stückgare"), tx("Backtemperatur"), tx("Unterhitze"), tx("Oberhitze"),
  tx("Backzeit"), tx("Programm"), tx("Ausrollen"), tx("Knetzeit"), tx("Reifezeit"), tx("Kerntemperatur"), tx("Form / Blech"), tx("Haltbarkeit"),
];
/** Kategorie-Art unabhängig von der Sprache */
function catKind(c) {
  c = String(c || "").toLowerCase();
  if (["backen", "baking", "bakery", "bread"].includes(c) || /brot|gebäck/.test(c) && !/fein/.test(c)) return "bake";
  if (["kochen", "cooking", "kitchen"].includes(c) || /pikant|suppe/.test(c)) return "cook";
  if (["konditorei", "pastry", "confectionery"].includes(c) || /fein|füllung|creme|sonstig/.test(c)) return "pastry";
  return "";
}

/* ------------------------------------------------------------------ */
/* Hilfsfunktionen                                                     */
/* ------------------------------------------------------------------ */
const uid = () => Math.random().toString(36).slice(2, 9);

function parseNum(s) {
  if (typeof s === "number") return isFinite(s) ? s : 0;
  s = String(s == null ? "" : s).trim().replace(/\s/g, "");
  const lc = s.lastIndexOf(","), ld = s.lastIndexOf(".");
  if (lc >= 0 && ld >= 0) s = lc > ld ? s.replace(/\./g, "").replace(",", ".") : s.replace(/,/g, "");
  else if (lc >= 0) s = s.replace(",", ".");
  const n = parseFloat(s);
  return isFinite(n) ? n : 0;
}
function fmt(n, max) {
  if (n == null || !isFinite(n)) return "";
  if (max == null) max = 2;
  const f = Math.pow(10, max);
  return (Math.round(n * f) / f).toLocaleString(numLocale(), { maximumFractionDigits: max, useGrouping: false });
}
function fmtFix(n, d) {
  if (n == null || !isFinite(n)) return "";
  return n.toLocaleString(numLocale(), { minimumFractionDigits: d, maximumFractionDigits: d, useGrouping: false });
}
function slug(s) {
  return String(s || "bild").toLowerCase().replace(/[^a-z0-9äöüß]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40) || "bild";
}
function safeName(s) {
  return String(s || "").replace(/[\\/:*?"<>|#^\[\]]/g, " ").replace(/\s+/g, " ").trim();
}

function downloadText(name, text, type) {
  try {
    const blob = new Blob([text], { type: type || "application/json" });
    const url = URL.createObjectURL(blob);
    const a = activeDocument.createElement("a");
    a.href = url; a.download = name;
    activeDocument.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 3000);
    return true;
  } catch (e) { return false; }
}

/** Einheiten: Faktor nach Gramm (Masse/Volumen als Gewicht gerechnet) */
function unitInfo(u) {
  const k = String(u || "g").toLowerCase().replace(/\./g, "").trim();
  if (k === "g") return { f: 1, kind: "mass" };
  if (k === "kg") return { f: 1000, kind: "mass" };
  if (k === "ml") return { f: 1, kind: "mass" };
  if (k === "l") return { f: 1000, kind: "mass" };
  if (k === "m³" || k === "m3") return { f: 1000000, kind: "mass" };
  if (k === "stk" || k === "pcs" || k === "piece" || k === "pieces") return { f: null, kind: "count" };
  return { f: null, kind: "other" };
}
function toGrams(amount, unit) {
  const i = unitInfo(unit);
  return i.f == null ? null : (amount || 0) * i.f;
}

/* ------------------------------------------------------------------ */
/* Datenmodell                                                         */
/* ------------------------------------------------------------------ */
function newIng(extra) {
  return Object.assign({ id: uid(), name: "", amount: 0, unit: "g", percent: 0, base: false, note: "", refPart: "", refPct: 100, refMinus: "", refIng: "", refTerms: [] }, extra || {});
}
function descLines(p) { return String((p && p.desc) || "").split(/\r?\n/).map((x) => x.trim()).filter(Boolean); }
function newPart(name, mode) {
  const p = {
    id: uid(), name: name || tx("Teig"), mode: mode || "percent",
    baseRef: "free", basePartId: "", baseAmount: 1000, totalLabel: "", desc: "", inTotal: true, showPercent: false, perPiece: 0, altGroup: "",
    ingredients: [],
  };
  return p;
}
function newRecipe(title, category) {
  const r = {
    v: 1, title: title || tx("Neues Rezept"), category: category || tx("Backen"), subcategory: "", description: "", tags: [],
    yield: { mode: catKind(category) === "cook" ? "portions" : "pieces", pieceWeight: 0, portions: catKind(category) === "cook" ? 4 : 0, bakeLoss: 0 },
    totalLabel: "", parts: [], params: [], steps: [], photo: "", notes: "",
  };
  if (catKind(category) === "bake") {
    const p = newPart(tx("Teig"), "percent");
    p.baseRef = "ingredient";
    p.ingredients.push(newIng({ name: tx("Mehl"), percent: 100, base: true }));
    p.ingredients.push(newIng({ name: tx("Wasser"), percent: 60 }));
    p.ingredients.push(newIng({ name: tx("Salz"), percent: 2 }));
    p.ingredients.push(newIng({ name: tx("Hefe"), percent: 2 }));
    r.parts.push(p);
  } else {
    const p = newPart(catKind(category) === "pastry" ? tx("Masse") : tx("Zutaten"), "amount");
    p.baseRef = "total";
    p.ingredients.push(newIng({ name: "", amount: 0, unit: "g" }));
    r.parts.push(p);
  }
  return r;
}
function normalizeRecipe(d) {
  const base = newRecipe(d && d.title, d && d.category);
  const r = Object.assign({}, base, d || {});
  r.yield = Object.assign({ mode: "none", pieceWeight: 0, portions: 0, bakeLoss: 0, unitPieces: 0, forms: [] }, (d && d.yield) || {});
  r.parts = ((d && d.parts) || []).map((p) => {
    const np = Object.assign(newPart(p.name, p.mode), p);
    np.id = np.id || uid();
    np.ingredients = (p.ingredients || []).map((i) => Object.assign(newIng(), i, { id: i.id || uid() }));
    return np;
  });
  r.params = (d && d.params) || [];
  r.patt = d && d.patt ? Object.assign({ collect: "", stages: [], notes: "", photo: "" }, d.patt, { stages: ((d.patt.stages) || []).map((x) => Object.assign({ name: "", time: "", temp: "", humidity: "" }, x)) }) : null;
  r.steps = (d && d.steps) || [];
  r.tags = (d && d.tags) || [];
  return r;
}

/* ------------------------------------------------------------------ */
/* Berechnung                                                          */
/* ------------------------------------------------------------------ */
/** auf ganze Gramm runden (Halbe nach oben; winziger Zuschlag gegen Gleitkomma-Fehler) */
const roundG = (x) => Math.round(x + 1e-9);
function calcRecipe(r, sel) {
  const res = { parts: {}, total: 0 };
  /* Alternativen (Varianten): nur die gewählte (sonst die erste) zählt im Rezeptgewicht */
  const altNo = altSkipIds(r, sel || {});
  const counts = (x) => x.inTotal && !altNo[x.id];
  const visiting = {};
  function calcPart(p) {
    if (res.parts[p.id]) return res.parts[p.id];
    if (visiting[p.id]) return { base: 0, rows: [], total: 0 };
    visiting[p.id] = true;
    const pct = p.mode === "percent";
    /* Summen-Verknüpfung einer Zutat: Teil-Summe (oder Rezeptgewicht) × Anteil % − optional eine Zutat dieses Teils */
    const done = {}; /* bereits berechnete Zeilen dieses Teils (Gramm), für Verweise auf Zeilen darüber */
    const refGrams = (q, ingId) => {
      if (q.id === p.id) return ingId === "__base__" ? base : ingId ? done[ingId] || 0 : null;
      const c = calcPart(q);
      if (!ingId) return c.total;
      if (ingId === "__base__") return c.base || 0;
      const rr = c.rows.find((x) => x.ing.id === ingId);
      return rr && rr.grams ? rr.grams : 0;
    };
    const linkGrams = (i) => {
      if (!i.refPart) return null;
      let g = 0;
      if (i.refPart === "__total__") {
        r.parts.forEach((x) => { if (counts(x) && x.id !== p.id) g += calcPart(x).total; });
      } else {
        const q = r.parts.find((x) => x.id === i.refPart);
        if (!q) return null;
        const v = refGrams(q, i.refIng || "");
        if (v == null) return null;
        g = v;
        if (i.refMinus) g -= refGrams(q, i.refMinus) || 0;
      }
      /* weitere Glieder: + / − Teilsumme, Zutat oder Basis eines Teils (oder Rezeptgewicht) */
      (i.refTerms || []).forEach((t) => {
        const sg = t.s < 0 ? -1 : 1;
        if (t.part === "__total__") { r.parts.forEach((x) => { if (counts(x) && x.id !== p.id) g += sg * calcPart(x).total; }); return; }
        const q2 = r.parts.find((x) => x.id === t.part);
        if (!q2) return;
        const v2 = refGrams(q2, t.ing || "");
        if (v2 != null) g += sg * v2;
      });
      return (g * (i.refPct > 0 ? i.refPct : 100)) / 100;
    };
    let base = 0;
    if (p.baseRef === "part") {
      const q = r.parts.find((x) => x.id === p.basePartId && x.id !== p.id);
      base = q ? calcPart(q).total : 0;
    } else if (p.baseRef === "ingredient" && !pct) {
      const b = p.ingredients.find((i) => i.base);
      base = b ? toGrams(b.amount, b.unit) || 0 : 0;
    } else {
      base = p.baseAmount || 0;
    }
    if (p.baseRef === "ingredient") {
      const bIng = p.ingredients.find((i) => i.base);
      if (bIng && bIng.refPart) { const gb = linkGrams(bIng); if (gb != null) base = gb; }
    }
    const mkRow = (i) => {
      /* gerechnet wird in ganzen Gramm: jede Zutat wird auf ganze g gerundet (exact = ungerundeter Wert) */
      const g0 = i.refPart ? linkGrams(i) : null;
      if (g0 != null) {
        const g = roundG(g0);
        if (pct) return { ing: i, unit: "g", amount: g, grams: g, exact: g0, percent: p.baseRef === "ingredient" && i.base ? 100 : base > 0 ? (g0 / base) * 100 : 0, cost: null, linked: true };
        return { ing: i, unit: i.unit, amount: g / (unitInfo(i.unit).f || 1), grams: g, exact: g0, percent: null, cost: null, linked: true };
      }
      let percent = i.percent || 0;
      if (pct && p.baseRef === "ingredient" && i.base) percent = 100;
      if (pct) {
        const g0p = (base * percent) / 100, g = roundG(g0p);
        return { ing: i, unit: "g", amount: g, grams: g, exact: g0p, percent, cost: null };
      }
      const tg = toGrams(i.amount, i.unit);
      if (tg == null) return { ing: i, unit: i.unit, amount: i.amount || 0, grams: null, percent: null, cost: null };
      const gr = roundG(tg);
      return { ing: i, unit: i.unit, amount: gr / (unitInfo(i.unit).f || 1), grams: gr, exact: tg, percent: null, cost: null };
    };
    const rows = p.ingredients.map((i) => { const rw = mkRow(i); done[i.id] = rw.grams || 0; return rw; });
    let total = rows.reduce((s, x) => s + (x.grams || 0), 0);
    if (!pct) {
      const ref = p.baseRef === "total" || !base ? total : base;
      rows.forEach((x) => { x.percent = x.grams != null && ref > 0 ? (x.grams / ref) * 100 : null; });
      base = ref;
    }
    /* Menge pro Stück: Teil (nicht im Gesamtgewicht) wird aus der Stückzahl berechnet */
    if (!p.inTotal && p.perPiece > 0 && r.yield && r.yield.pieceWeight > 0) {
      let t = 0;
      r.parts.forEach((q) => { if (counts(q) && q.id !== p.id) t += calcPart(q).total; });
      const target = p.perPiece * (t / r.yield.pieceWeight);
      const exTot = rows.reduce((s2, x) => s2 + (x.exact != null ? x.exact : x.grams || 0), 0);
      if (total > 0 && target > 0 && exTot > 0) {
        const f = target / exTot;
        rows.forEach((x) => {
          if (x.grams != null) { x.exact = (x.exact != null ? x.exact : x.grams) * f; x.grams = roundG(x.exact); x.amount = x.grams / (unitInfo(x.unit).f || 1); }
          else x.amount *= f;
        });
        total = rows.reduce((s2, x) => s2 + (x.grams || 0), 0);
        base *= f;
      }
    }
    visiting[p.id] = false;
    return (res.parts[p.id] = { base, rows, total, pct });
  }
  r.parts.forEach(calcPart);
  r.parts.forEach((p) => { if (counts(p)) res.total += res.parts[p.id].total; });
  const y = r.yield || {};
  res.pieces = y.pieceWeight > 0 ? res.total / y.pieceWeight : null;
  res.unitCount = (y.mode === "trays" || y.mode === "portions") && y.unitPieces > 0 && y.portions > 0 ? y.unitPieces * y.portions : null;
  res.forms = (y.forms || []).filter((f) => f && f.weight > 0).map((f) => ({ name: f.name || "", weight: f.weight, count: res.total / f.weight }));
  res.bakedPiece = y.pieceWeight > 0 && y.bakeLoss > 0 ? y.pieceWeight * (1 - y.bakeLoss / 100) : null;
  return res;
}

function scaleRecipe(r, f, keepYield) {
  if (!(f > 0) || !isFinite(f)) return;
  r.parts.forEach((p) => {
    if (p.mode === "percent") {
      if (p.baseRef !== "part") p.baseAmount = (p.baseAmount || 0) * f;
    } else {
      p.ingredients.forEach((i) => { i.amount = (i.amount || 0) * f; });
      if (p.baseRef === "free") p.baseAmount = (p.baseAmount || 0) * f;
    }
  });
  if (!keepYield && r.yield && r.yield.portions) r.yield.portions = r.yield.portions * f;
}

function setTotalWeight(r, targetG) {
  const t = calcRecipe(r).total;
  if (t > 0 && targetG > 0) scaleRecipe(r, targetG / t);
}
function setPieces(r, pieces) {
  const pw = r.yield.pieceWeight;
  if (pw > 0 && pieces > 0) setTotalWeight(r, pieces * pw);
}

/** Menge einer Zutat ändern (Wert in Gramm bei Prozent-Modus, sonst in der Einheit der Zeile) */
function setIngAmount(r, p, ing, value) {
  if (ing.refPart) return;
  if (p.mode === "percent") {
    const base = calcRecipe(r).parts[p.id].base;
    if (p.baseRef === "part" || !(ing.percent > 0) && p.baseRef !== "ingredient") {
      ing.percent = base > 0 ? (value / base) * 100 : 0;
    } else if (p.baseRef === "ingredient" && ing.base) {
      p.baseAmount = value;
    } else if (ing.percent > 0) {
      p.baseAmount = (value * 100) / ing.percent;
    } else {
      ing.percent = base > 0 ? (value / base) * 100 : 0;
    }
  } else {
    ing.amount = value;
  }
}
/** Prozent einer Zutat ändern */
function setIngPercent(r, p, ing, value) {
  if (ing.refPart) return;
  if (p.mode === "percent") {
    ing.percent = value;
  } else {
    const pc = calcRecipe(r).parts[p.id];
    const g = (pc.base * value) / 100;
    const i = unitInfo(ing.unit);
    if (i.f && pc.base > 0) ing.amount = g / i.f;
  }
}
function convertPartMode(r, p, mode, unit) {
  unit = unit || "g";
  const uf = unitInfo(unit).f || 1;
  if (p.mode === mode) return;
  const pc = calcRecipe(r).parts[p.id];
  if (mode === "amount") {
    pc.rows.forEach((x) => { x.ing.amount = (x.grams || 0) / uf; x.ing.unit = unit; });
    if (p.baseRef === "ingredient" && !p.ingredients.some((i) => i.base) && p.ingredients[0]) p.ingredients[0].base = true;
    p.baseAmount = pc.base;
  } else {
    p.baseAmount = pc.base || p.baseAmount;
    if (p.baseRef === "total") { p.baseRef = "free"; p.baseAmount = pc.total; }
    pc.rows.forEach((x) => { x.ing.percent = x.percent == null ? 0 : x.percent; });
    if (p.baseRef === "ingredient") {
      const b = p.ingredients.find((i) => i.base);
      if (b) { p.baseAmount = toGrams(b.amount, b.unit) || p.baseAmount; b.percent = 100; }
      else p.baseRef = "free";
    }
  }
  p.mode = mode;
}

/* Kosten */
function lineCost(row, idx) {
  if (row.ing.refPart && !row.ing.refIng && !(row.ing.refTerms && row.ing.refTerms.length)) return null;
  const name = (row.ing.name || "").trim().toLowerCase();
  const info = (row.ing.ingId && idx.get("#" + row.ing.ingId)) || (name && idx.get(name));
  if (!info) return null;
  const k = unitInfo(row.unit).kind;
  if (info.kind === "mass" && row.grams != null) return row.grams * info.perUnit;
  if (info.kind === "count" && k === "count") return row.amount * info.perUnit;
  /* Umrechnung Stück ↔ Gramm über das Gewicht pro Stück */
  if (info.kind === "count" && info.pieceWeight > 0 && row.grams != null) return (row.grams / info.pieceWeight) * info.perUnit;
  if (info.kind === "mass" && info.pieceWeight > 0 && k === "count") return row.amount * info.pieceWeight * info.perUnit;
  return null;
}
/** Es gibt einen Rohstoff mit Preis, aber die Einheit lässt sich nicht umrechnen */
function costMissingConversion(row, idx) {
  if (row.cost != null || row.ing.refPart) return false;
  const name = (row.ing.name || "").trim().toLowerCase();
  return !!((row.ing.ingId && idx.get("#" + row.ing.ingId)) || (name && idx.get(name)));
}
/** Bei Alternativen-Gruppen zählt nur die gewählte (sonst die erste) Alternative */
function altSkipIds(r, sel) {
  const skip = {}, groups = {};
  r.parts.forEach((p) => { if (p.altGroup) (groups[p.altGroup] = groups[p.altGroup] || []).push(p); });
  Object.keys(groups).forEach((g) => {
    const l = groups[g];
    if (l.length < 2) return;
    const chosen = sel && l.some((x) => x.id === sel[g]) ? sel[g] : l[0].id;
    l.forEach((x) => { if (x.id !== chosen) skip[x.id] = true; });
  });
  return skip;
}
function recipeCost(r, calc, idx, skip) {
  let total = 0, any = false;
  skip = skip || altSkipIds(r, {});
  r.parts.forEach((p) => {
    if (skip[p.id]) return;
    if (p.noCost) { calc.parts[p.id].rows.forEach((row) => { row.cost = null; }); return; }
    calc.parts[p.id].rows.forEach((row) => {
      row.cost = lineCost(row, idx);
      if (row.cost != null) { total += row.cost; any = true; }
    });
  });
  return any ? total : null;
}

/* ------------------------------------------------------------------ */
/* Datei-Format                                                        */
/* ------------------------------------------------------------------ */
/* Der Datenblock wird als Base64 gespeichert: die Obsidian-Suche findet dann den lesbaren Zusammenfassungs-Kommentar
   (Codeblock rm-search, in der Ansicht unsichtbar) und nicht den JSON-Text. Alte Notizen mit JSON im Block werden weiterhin gelesen. */
const B64_PREFIX = "b64:";
const SUMMARY_RE = /\n*(?:%% rm-summary[\s\S]*?%%|```rm-search\n[\s\S]*?\n```)[ \t]*/;
function utf8ToB64(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = "";
  for (let i = 0; i < bytes.length; i += 8192) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 8192));
  return btoa(bin);
}
function b64ToUtf8(b) {
  const bin = atob(String(b).replace(/\s+/g, ""));
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}
function parseBlockSource(src) {
  const t = String(src).trim();
  return JSON.parse(t.startsWith(B64_PREFIX) ? b64ToUtf8(t.slice(B64_PREFIX.length)) : t);
}
function encodeBlockSource(data) {
  const b = utf8ToB64(JSON.stringify(data));
  const lines = [];
  for (let i = 0; i < b.length; i += 110) lines.push(b.slice(i, i + 110));
  return B64_PREFIX + "\n" + lines.join("\n");
}
/** Lesbare Kurzfassung für die Suche (Obsidian-Kommentar: wird in der Ansicht nicht angezeigt) */
function summaryComment(d) {
  let calc = null;
  try { calc = calcRecipe(d); } catch (e) { calc = null; }
  const L = [d.title + (d.category ? " – " + d.category + (d.subcategory ? " / " + d.subcategory : "") : "")];
  if ((d.tags || []).length) L.push(d.tags.map((x) => "#" + x).join(" "));
  if (d.description) L.push(d.description);
  d.parts.forEach((p) => {
    const rows = calc && calc.parts[p.id] ? calc.parts[p.id].rows : [];
    const items = p.ingredients.map((i, k) => {
      const r = rows[k];
      const g = r && r.grams > 0 ? " " + (r.grams >= 1000 ? (r.grams / 1000).toFixed(3).replace(/\.?0+$/, "") + " kg" : Math.round(r.grams * 10) / 10 + " g") : "";
      return (i.name || "") + g + (i.note ? " (" + i.note + ")" : "");
    }).filter((x) => x.trim());
    if (items.length) L.push(p.name + ": " + items.join(", "));
  });
  /* Kennwerte wie in der Ansicht: Teigeinlage, Preßzahl, Stückzahl */
  const y = d.yield || {};
  const wt = (g) => (g >= 1000 ? (g / 1000).toFixed(3).replace(/\.?0+$/, "") + " kg" : Math.round(g * 10) / 10 + " g");
  if (calc && y.mode === "pieces" && y.pieceWeight > 0 && calc.pieces != null) {
    if (y.pressSize > 0) {
      L.push("Teigeinlage: " + wt(y.pieceWeight * y.pressSize) + " je Preß" + (y.pieceNote ? " – " + y.pieceNote : ""));
      L.push("Preßzahl ca.: " + (calc.pieces / y.pressSize).toFixed(2));
      L.push("Stückzahl ca.: " + calc.pieces.toFixed(1) + " (Preßzahl × " + y.pressSize + ")");
    } else {
      L.push("Teigeinlage: " + wt(y.pieceWeight) + " je Stück" + (y.pieceNote ? " – " + y.pieceNote : ""));
      L.push("Stückzahl ca.: " + calc.pieces.toFixed(1));
    }
  } else if (y.mode === "trays" && y.portions) L.push("Blech: " + (y.traySize || "") + " " + y.portions);
  else if (y.mode === "portions" && y.portions) L.push("Portionen: " + y.portions);
  if (calc) (calc.forms || []).forEach((f) => L.push("Stückzahl ca. " + f.name + ": " + f.count.toFixed(1) + " (Teigeinlage " + wt(f.weight) + ")"));
  if (calc && calc.unitCount) L.push("Stückzahl: " + Math.round(calc.unitCount) + " (" + y.unitPieces + " Stück je " + (y.mode === "trays" ? "Blech" : "Portion") + ")");
  d.parts.forEach((p) => { if (p.totalLabel || p.totalNote) L.push((p.totalLabel || "") + (p.totalNote ? ": " + p.totalNote : "")); descLines(p).forEach((ln) => L.push(ln)); });
  if (d.patt && ((d.patt.stages || []).length || d.patt.collect || d.patt.notes)) {
    L.push("PATT-Programm (Gärunterbrechung)" + (d.patt.collect ? " Sammeln: " + d.patt.collect : ""));
    (d.patt.stages || []).forEach((x) => L.push(x.name + ": " + [x.time, x.temp, x.humidity].filter(Boolean).join(", ")));
    if (d.patt.notes) L.push(d.patt.notes);
  }
  (d.params || []).forEach((x) => { if (x.label || x.value) L.push((x.label || "") + ": " + (x.value || "")); });
  (d.steps || []).forEach((x, i) => { if (x.text) L.push((i + 1) + ". " + x.text); });
  if (d.notes) L.push(d.notes);
  /* als Codeblock „rm-search“: wird in der Ansicht nicht angezeigt (siehe Prozessor), die Suche findet den Text */
  return "```rm-search\n" + L.join("\n").replace(/`{3,}/g, "'") + "\n```";
}
function extractData(text) {
  const re = new RegExp(FENCE + BLOCK_LANG + "\\n([\\s\\S]*?)\\n" + FENCE);
  const m = re.exec(text);
  if (!m) return null;
  try { return normalizeRecipe(parseBlockSource(m[1])); } catch (e) { return null; }
}
function injectBlock(text, data) {
  const block = FENCE + BLOCK_LANG + "\n" + encodeBlockSource(data) + "\n" + FENCE + "\n\n" + summaryComment(data);
  const t = text.replace(SUMMARY_RE, "");
  const re = new RegExp(FENCE + BLOCK_LANG + "\\n[\\s\\S]*?\\n" + FENCE);
  if (re.test(t)) return t.replace(re, () => block).replace(/\s*$/, "\n");
  return t.replace(/\s*$/, "") + "\n\n" + block + "\n";
}

/* ------------------------------------------------------------------ */
/* Excel-Export (.xlsx) mit Formeln – ohne externe Bibliothek          */
/* ------------------------------------------------------------------ */
const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; }
  return t;
})();
function crc32(buf) { let c = 0xffffffff; for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; }
/** ZIP ohne Kompression (STORE) */
function zipStore(files) {
  const enc = new TextEncoder();
  const parts = [], central = [];
  let offset = 0;
  const u16 = (v) => new Uint8Array([v & 255, (v >> 8) & 255]);
  const u32 = (v) => new Uint8Array([v & 255, (v >> 8) & 255, (v >> 16) & 255, (v >>> 24) & 255]);
  const cat = (...a) => { let n = 0; a.forEach((x) => (n += x.length)); const o = new Uint8Array(n); let p = 0; a.forEach((x) => { o.set(x, p); p += x.length; }); return o; };
  files.forEach((f) => {
    const name = enc.encode(f.name), data = typeof f.data === "string" ? enc.encode(f.data) : f.data;
    const crc = crc32(data);
    const dosTime = 0, dosDate = (46 << 9) | (1 << 5) | 1;
    const local = cat(u32(0x04034b50), u16(20), u16(0x0800), u16(0), u16(dosTime), u16(dosDate), u32(crc), u32(data.length), u32(data.length), u16(name.length), u16(0), name, data);
    central.push(cat(u32(0x02014b50), u16(20), u16(20), u16(0x0800), u16(0), u16(dosTime), u16(dosDate), u32(crc), u32(data.length), u32(data.length), u16(name.length), u16(0), u16(0), u16(0), u16(0), u32(0), u32(offset), name));
    parts.push(local); offset += local.length;
  });
  const cd = cat(...central);
  return cat(...parts, cd, u32(0x06054b50), u16(0), u16(0), u16(files.length), u16(files.length), u32(cd.length), u32(offset), u16(0));
}
const xmlEsc = (s) => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "");
function colName(n) { let s = ""; while (n > 0) { const m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1) / 26); } return s; }
const addr = (r, c, abs) => (abs ? "$" + colName(c) + "$" + r : colName(c) + r);
/* Zellformate (Index in cellXfs) */
const XS = { def: 0, bold: 1, title: 2, input: 3, num3: 4, pct: 5, head: 6, note: 7, sum: 8, inText: 9, link: 10, num1: 11, money: 12, wrap: 13, sumMoney: 14, inPct: 15 };
const XLSX_STYLES = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
<numFmts count="4"><numFmt numFmtId="164" formatCode="0.000"/><numFmt numFmtId="165" formatCode="0.0##"/><numFmt numFmtId="166" formatCode="0.0"/><numFmt numFmtId="167" formatCode="#,##0.00##\\ &quot;€&quot;"/></numFmts>
<fonts count="6"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="16"/><name val="Calibri"/></font><font><i/><sz val="10"/><color rgb="FF666666"/><name val="Calibri"/></font><font><u/><sz val="11"/><color rgb="FF0563C1"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FF1F3864"/><name val="Calibri"/></font></fonts>
<fills count="4"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FFFFF2CC"/><bgColor indexed="64"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFD9E2F3"/><bgColor indexed="64"/></patternFill></fill></fills>
<borders count="3"><border><left/><right/><top/><bottom/><diagonal/></border><border><left/><right/><top/><bottom style="thin"><color auto="1"/></bottom><diagonal/></border><border><left/><right/><top style="thin"><color auto="1"/></top><bottom style="double"><color auto="1"/></bottom><diagonal/></border></borders>
<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
<cellXfs count="16">
<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>
<xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/>
<xf numFmtId="0" fontId="2" fillId="0" borderId="0" xfId="0" applyFont="1"/>
<xf numFmtId="165" fontId="0" fillId="2" borderId="0" xfId="0" applyNumberFormat="1" applyFill="1"/>
<xf numFmtId="164" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/>
<xf numFmtId="165" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/>
<xf numFmtId="0" fontId="5" fillId="3" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1"/>
<xf numFmtId="0" fontId="3" fillId="0" borderId="0" xfId="0" applyFont="1"/>
<xf numFmtId="164" fontId="1" fillId="0" borderId="2" xfId="0" applyNumberFormat="1" applyFont="1" applyBorder="1"/>
<xf numFmtId="0" fontId="0" fillId="2" borderId="0" xfId="0" applyFill="1"/>
<xf numFmtId="0" fontId="4" fillId="0" borderId="0" xfId="0" applyFont="1"/>
<xf numFmtId="166" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/>
<xf numFmtId="167" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/>
<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0" applyAlignment="1"><alignment wrapText="1" vertical="top"/></xf>
<xf numFmtId="167" fontId="1" fillId="0" borderId="2" xfId="0" applyNumberFormat="1" applyFont="1" applyBorder="1"/>
<xf numFmtId="165" fontId="0" fillId="2" borderId="0" xfId="0" applyNumberFormat="1" applyFill="1"/>
</cellXfs>
<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>
</styleSheet>`;

class XSheet {
  constructor(name) { this.name = name; this.cells = new Map(); this.links = []; this.widths = {}; }
  set(r, c, o) { this.cells.set(r + ":" + c, Object.assign({ r, c }, o)); }
  text(r, c, v, s) { if (v !== "" && v != null) this.set(r, c, { v: String(v), t: "s", s: s || 0 }); }
  num(r, c, v, s) { this.set(r, c, { v, t: "n", s: s || 0 }); }
  f(r, c, formula, v, s) { this.set(r, c, { f: formula, v, t: typeof v === "string" ? "str" : "n", s: s || 0 }); }
  link(r, c, label, target, s) { this.set(r, c, { v: label, t: "s", s: s || XS.link }); this.links.push({ ref: addr(r, c), location: "'" + String(target).replace(/'/g, "''") + "'!A1", label }); }
  xml() {
    const rows = new Map();
    this.cells.forEach((cell) => { if (!rows.has(cell.r)) rows.set(cell.r, []); rows.get(cell.r).push(cell); });
    let sd = "";
    Array.from(rows.keys()).sort((a, b) => a - b).forEach((r) => {
      sd += '<row r="' + r + '">';
      rows.get(r).sort((a, b) => a.c - b.c).forEach((cell) => {
        const ref = addr(cell.r, cell.c), st = cell.s ? ' s="' + cell.s + '"' : "";
        if (cell.f != null) {
          const isStr = cell.t === "str";
          const val = cell.v == null || cell.v === "" || (typeof cell.v === "number" && !isFinite(cell.v)) ? (isStr ? "" : null) : cell.v;
          sd += '<c r="' + ref + '"' + st + (isStr ? ' t="str"' : "") + "><f>" + xmlEsc(cell.f) + "</f>" + (val === null ? "" : "<v>" + xmlEsc(val) + "</v>") + "</c>";
        } else if (cell.t === "s") {
          sd += '<c r="' + ref + '"' + st + ' t="inlineStr"><is><t xml:space="preserve">' + xmlEsc(cell.v) + "</t></is></c>";
        } else if (cell.v === "" || cell.v == null) {
          sd += '<c r="' + ref + '"' + st + "/>";
        } else {
          sd += '<c r="' + ref + '"' + st + "><v>" + (typeof cell.v === "number" ? (isFinite(cell.v) ? cell.v : 0) : xmlEsc(cell.v)) + "</v></c>";
        }
      });
      sd += "</row>";
    });
    const cols = Object.keys(this.widths).sort((a, b) => a - b).map((c) => '<col min="' + c + '" max="' + c + '" width="' + this.widths[c] + '" customWidth="1"/>').join("");
    const links = this.links.length ? "<hyperlinks>" + this.links.map((l) => '<hyperlink ref="' + l.ref + '" location="' + xmlEsc(l.location) + '" display="' + xmlEsc(l.label) + '"/>').join("") + "</hyperlinks>" : "";
    return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"/></sheetViews><sheetFormatPr defaultRowHeight="15"/>' + (cols ? "<cols>" + cols + "</cols>" : "") + "<sheetData>" + sd + "</sheetData>" + links + '<pageMargins left="0.7" right="0.7" top="0.75" bottom="0.75" header="0.3" footer="0.3"/></worksheet>';
  }
}
function xlsxSheetName(name, used) {
  let n = String(name || "Rezept").replace(/[\[\]:*?\/\\]/g, " ").replace(/\s+/g, " ").trim().slice(0, 31) || "Rezept";
  let base = n, i = 2;
  while (used.has(n.toLowerCase())) { const suf = " (" + i++ + ")"; n = base.slice(0, 31 - suf.length) + suf; }
  used.add(n.toLowerCase());
  return n;
}

/** Ein Rezeptblatt mit lebendigen Formeln. Rückgabe: Adressen für das Inhaltsverzeichnis */
function buildRecipeSheet(sh, plugin, data, idx, tocName) {
  const calc = calcRecipe(data);
  recipeCost(data, calc, idx, {}); /* Zeilenkosten für alle Teile (auch nicht gewählte Alternativen) */
  const skip = altSkipIds(data, {});
  const wu = plugin.settings.weightUnit === "g" ? "g" : "kg", wuf = wu === "kg" ? 1000 : 1;
  const y = data.yield || {};
  sh.widths = { 1: 34, 2: 13, 3: 9, 4: 11, 5: 13, 6: 28, 7: 11, 8: 13, 9: 12 };
  sh.text(1, 1, data.title, XS.title);
  sh.link(1, 7, tx("← Inhaltsverzeichnis"), tocName);
  const meta = [data.category, data.subcategory].filter(Boolean).join(" › ") + ((data.tags || []).length ? "   #" + data.tags.join(" #") : "");
  if (meta) sh.text(2, 1, meta, XS.note);
  if (data.description) sh.text(3, 1, data.description, XS.note);
  /* Steuerzellen: Faktor, Wunschwert */
  let mode = "weight", basis = calc.total / 1000, label = tx("Gesamtgewicht (kg)");
  if (y.mode === "pieces" && calc.pieces > 0) { mode = "pieces"; basis = calc.pieces; label = tx("Stückzahl"); }
  else if (y.mode === "trays" && y.portions > 0) { mode = "trays"; basis = y.portions; label = tx("Anzahl Bleche"); }
  else if (y.mode === "portions" && y.portions > 0) { mode = "portions"; basis = y.portions; label = tx("Portionen"); }
  sh.text(4, 1, tx("Faktor (1 = Rezept wie gespeichert)"), XS.bold); sh.num(4, 2, 1, XS.input);
  sh.text(5, 1, tx("Wunschwert: ") + label, XS.bold); sh.set(5, 2, { v: "", t: "n", s: XS.input });
  sh.text(5, 3, tx("leer lassen = Faktor oben verwenden – oder hier den gewünschten Wert eintragen (Zielwert)"), XS.note);
  sh.text(6, 1, tx("Wirksamer Faktor"), XS.bold); sh.f(6, 2, "IF(AND(ISNUMBER(B5),B5>0,B7>0),B5/B7,B4)", 1, XS.num3);
  sh.text(7, 1, tx("Gespeicherter Wert: ") + label, XS.note); sh.num(7, 2, basis, XS.num3);
  const FAC = "$B$6";
  /* Layout vorab berechnen (für Verweise zwischen Teilen) */
  let r = 9;
  const L = {};
  data.parts.forEach((p) => {
    const pc = calc.parts[p.id];
    const pct = p.mode === "percent";
    const perPiece = !p.inTotal && p.perPiece > 0 && y.mode === "pieces" && y.pieceWeight > 0;
    const o = { head: r, col: r + 1 };
    let cur = r + 2;
    if (pct && !perPiece && (p.baseRef === "free" || p.baseRef === "part")) { o.bezug = cur++; }
    if (perPiece) { o.target = cur++; }
    o.first = cur; o.last = cur + p.ingredients.length - 1; cur += p.ingredients.length;
    o.total = cur; o.perPiece = perPiece; o.pct = pct;
    L[p.id] = o; r = cur + 2 + descLines(p).length;
  });
  const Y0 = r; /* Rezeptgewicht-Zeile */
  const pwRow = Y0 + 1, stkRow = Y0 + 2;
  const STK = "$B$" + stkRow;
  const baseIng = (p) => { const i = p.ingredients.findIndex((x) => x.base); return i >= 0 ? i : 0; };
  const costCells = [];
  data.parts.forEach((p) => {
    const pc = calc.parts[p.id], o = L[p.id], pct = o.pct;
    const head = p.name + (p.altGroup ? "  [" + tx("Alternative zu ") + p.altGroup + "]" : "") + (!p.inTotal ? "  (" + tx("nicht im Rezeptgewicht") + ")" : "") + (p.perPiece > 0 && !p.inTotal ? "  – " + fmt(p.perPiece, 1) + tx(" g pro Stück") : "");
    sh.text(o.head, 1, head, XS.bold);
    ["Zutat", "Menge", "Einheit", "Anteil %", "Basismenge", "Notiz", "Gramm", "Preis € / kg bzw. Stk.", "Kosten €"].forEach((h, i) => sh.text(o.col, i + 1, tx(h), XS.head));
    const uf = pct ? wuf : 1;
    let baseCell = null, baseG = null;
    if (pct && !o.perPiece) {
      const bi = baseIng(p);
      if (p.baseRef === "ingredient") baseCell = "$B$" + (o.first + bi);
      else if (o.bezug) {
        baseCell = "$B$" + o.bezug;
        sh.text(o.bezug, 1, tx("Bezugsmenge (= 100 %)"), XS.bold); sh.text(o.bezug, 3, wu); sh.num(o.bezug, 4, 100, XS.pct);
        if (p.baseRef === "free") { sh.num(o.bezug, 5, pc.base / wuf, XS.input); sh.f(o.bezug, 2, "E" + o.bezug + "*" + FAC, pc.base / wuf, XS.num3); }
        else {
          const q = data.parts.find((x) => x.id === p.basePartId), lo = q && L[q.id];
          if (lo) sh.f(o.bezug, 2, "B" + lo.total + "*1000/" + wuf, (calc.parts[q.id].total) / wuf, XS.num3); else sh.num(o.bezug, 2, pc.base / wuf, XS.num3);
        }
      }
    }
    if (o.target) {
      sh.text(o.target, 1, tx("Zielmenge = Gramm je Stück × Stückzahl"), XS.bold); sh.text(o.target, 3, wu);
      sh.f(o.target, 2, p.perPiece + "*" + STK + "/" + wuf, pc.rows.reduce((s2, x) => s2 + (x.exact != null ? x.exact : x.grams || 0), 0) / wuf, XS.num3);
    }
    pc.rows.forEach((row, i) => {
      const rr = o.first + i, ing = row.ing;
      sh.text(rr, 1, ing.name);
      const unit = pct ? wu : ing.unit;
      sh.text(rr, 3, unit);
      if (ing.note) sh.text(rr, 6, ing.note);
      const gf = unitInfo(unit).f;
      const isTot = ing.refPart === "__total__";
      const linked = ing.refPart && (isTot ? true : L[ing.refPart]);
      const q = linked && !isTot ? data.parts.find((x) => x.id === ing.refPart) : null;
      const extraN = (ing.refTerms || []).length + (ing.refIng ? 1 : 0);
      const exactG = row.exact != null ? row.exact : row.grams || 0;
      const baseStored = pct ? exactG / wuf : gf ? exactG / gf : row.amount;
      if (linked) {
        /* Ausdruck aus Gliedern: erste Zutat/Summe, − abgezogene Zutat, weitere Glieder (alles in Gramm) */
        const termExpr = (partId, ingId) => {
          if (partId === "__total__") {
            const others = data.parts.filter((x) => x.inTotal && !skip[x.id] && x.id !== p.id);
            return others.length ? "(" + others.map((x) => "B" + L[x.id].total).join("+") + ")*1000" : "0";
          }
          const qq = data.parts.find((x) => x.id === partId);
          if (!qq || !L[qq.id]) return "0";
          if (ingId === "__base__") {
            const lq = L[qq.id];
            if (qq.mode !== "percent") return "0";
            if (qq.baseRef === "ingredient") { const bq = qq.ingredients.findIndex((x) => x.base); return "G" + (lq.first + (bq >= 0 ? bq : 0)); }
            return lq.bezug ? "B" + lq.bezug + "*" + wuf : "0";
          }
          if (ingId) { const mi = qq.ingredients.findIndex((x) => x.id === ingId); return mi >= 0 ? "G" + (L[qq.id].first + mi) : "0"; }
          if (qq.id === p.id) return "0";
          return "B" + L[qq.id].total + "*1000";
        };
        let totExpr = termExpr(ing.refPart, isTot ? "" : ing.refIng), minus = "";
        if (!isTot && ing.refMinus) minus += "-" + termExpr(ing.refPart, ing.refMinus);
        (ing.refTerms || []).forEach((t) => { minus += (t.s < 0 ? "-" : "+") + termExpr(t.part, t.ing); });
        const lp = ing.refPct > 0 && ing.refPct !== 100 ? "*" + ing.refPct + "/100" : "";
        sh.f(rr, 2, "(" + totExpr + minus + ")" + lp + "/" + (gf || 1), exactG / (gf || 1), XS.num3);
        sh.text(rr, 6, "⛓ " + (isTot ? tx("Rezeptgewicht") : q.name) + (ing.refIng && q ? " · " + ((q.ingredients.find((x) => x.id === ing.refIng) || {}).name || "") : "") + (extraN > (ing.refIng ? 1 : 0) ? " ±" : "") + (lp ? " " + ing.refPct + " %" : ""), XS.note);
      } else if (pct && o.perPiece) {
        sh.num(rr, 4, row.percent || 0, XS.inPct);
        sh.f(rr, 2, "$B$" + o.target + "*D" + rr + "/SUM($D$" + o.first + ":$D$" + o.last + ")", exactG / wuf, XS.num3);
      } else if (pct) {
        const isBase = p.baseRef === "ingredient" && i === baseIng(p);
        if (isBase) { sh.num(rr, 4, 100, XS.pct); sh.num(rr, 5, pc.base / wuf, XS.input); sh.f(rr, 2, "E" + rr + "*" + FAC, pc.base / wuf, XS.num3); }
        else { sh.num(rr, 4, row.percent || 0, XS.inPct); sh.f(rr, 2, baseCell + "/100*D" + rr, exactG / wuf, XS.num3); }
      } else {
        sh.num(rr, 5, baseStored, XS.input);
        sh.f(rr, 2, "E" + rr + "*" + FAC, baseStored, XS.num3);
      }
      /* Gramm-Hilfsspalte */
      if (gf) sh.f(rr, 7, "ROUND(B" + rr + "*" + gf + ",0)", row.grams || 0, XS.num1);
      /* Anteil im Mengenmodus / bei verknüpften Zeilen berechnen */
      if ((!pct || linked) && gf) {
        let den = null, dv = 0;
        if (p.baseRef === "total" || !p.baseRef) { den = "(B" + o.total + "*1000)"; dv = pc.total; }
        else if (p.baseRef === "ingredient") { den = "$G$" + (o.first + baseIng(p)); dv = pc.rows[baseIng(p)] ? pc.rows[baseIng(p)].grams : 0; }
        else if (p.baseRef === "free") { den = "(" + pc.base + "*" + FAC + ")"; dv = pc.base; }
        else if (p.baseRef === "part") { const qq = data.parts.find((x) => x.id === p.basePartId), lq = qq && L[qq.id]; den = lq ? "(B" + lq.total + "*1000)" : null; dv = qq ? calc.parts[qq.id].total : 0; }
        if (den) sh.f(rr, 4, "IF(" + den + ">0,G" + rr + "/" + den + "*100,0)", dv > 0 ? ((row.grams || 0) / dv) * 100 : 0, XS.pct);
      }
      /* Preis und Kosten */
      const name = String(ing.name || "").trim().toLowerCase();
      const info = p.noCost || (ing.refPart && !ing.refIng && !(ing.refTerms && ing.refTerms.length)) ? null : (ing.ingId && idx.get("#" + ing.ingId)) || (name && idx.get(name)) || null;
      if (info) {
        let H = null, formula = null;
        if (row.grams != null) {
          H = info.kind === "mass" ? info.perUnit * 1000 : info.pieceWeight > 0 ? (info.perUnit / info.pieceWeight) * 1000 : null;
          if (H != null) formula = "G" + rr + "/1000*H" + rr;
        } else {
          H = info.kind === "count" ? info.perUnit : info.pieceWeight > 0 ? info.perUnit * info.pieceWeight : null;
          if (H != null) formula = "B" + rr + "*H" + rr;
        }
        if (H != null) { sh.num(rr, 8, H, XS.input); sh.f(rr, 9, formula, row.cost != null ? row.cost : 0, XS.money); }
      }
    });
    sh.text(o.total, 1, p.totalLabel || tx("Summe"), XS.bold);
    sh.f(o.total, 2, "SUM(G" + o.first + ":G" + o.last + ")/1000", pc.total / 1000, XS.sum);
    sh.text(o.total, 3, "kg", XS.bold);
    if (p.totalNote) sh.text(o.total, 6, p.totalNote, XS.note);
    descLines(p).forEach((ln, i) => sh.text(o.total + 1 + i, 2, ln, XS.note));
    const pcost = pc.rows.reduce((s, x) => s + (x.cost || 0), 0);
    if (pc.rows.some((x) => x.cost != null)) {
      sh.f(o.total, 9, "SUM(I" + o.first + ":I" + o.last + ")", pcost, XS.sumMoney);
      if (!skip[p.id]) costCells.push({ ref: "I" + o.total, v: pcost });
    }
  });
  /* Rezeptgewicht, Stück, Preß, Blech, Kosten */
  const inT = data.parts.filter((p) => p.inTotal && !skip[p.id]);
  sh.text(Y0, 1, tx("Rezeptgewicht (Summe der eingerechneten Teile)"), XS.bold);
  sh.f(Y0, 2, inT.length ? inT.map((p) => "B" + L[p.id].total).join("+") : "0", calc.total / 1000, XS.sum); sh.text(Y0, 3, "kg", XS.bold);
  let yr = Y0 + 1;
  if (y.mode === "pieces") {
    sh.text(pwRow, 1, tx("Stückgewicht / Teigeinlage (g)"), XS.bold); sh.num(pwRow, 2, y.pieceWeight || 0, XS.input);
    sh.text(stkRow, 1, tx("Stückzahl ca."), XS.bold);
    sh.f(stkRow, 2, "IF(B" + pwRow + ">0,B" + Y0 + "*1000/B" + pwRow + ',"")', calc.pieces == null ? "" : calc.pieces, XS.num1);
    yr = stkRow + 1;
    if (y.pressSize > 0) {
      sh.text(yr, 1, tx("Stück pro Preß"), XS.bold); sh.num(yr, 2, y.pressSize, XS.input); yr++;
      sh.text(yr, 1, tx("Preßzahl ca."), XS.bold); sh.f(yr, 2, "IF(ISNUMBER(B" + stkRow + "),B" + stkRow + "/B" + (yr - 1) + ',"")', calc.pieces == null ? "" : calc.pieces / y.pressSize, XS.num1); yr++;
    }
    if (y.bakeLoss > 0) {
      sh.text(yr, 1, tx("Backverlust (%)"), XS.bold); sh.num(yr, 2, y.bakeLoss, XS.input); yr++;
      sh.text(yr, 1, tx("Gebäckgewicht je Stück (g)"), XS.bold); sh.f(yr, 2, "B" + pwRow + "*(1-B" + (yr - 1) + "/100)", (y.pieceWeight || 0) * (1 - y.bakeLoss / 100), XS.num1); yr++;
    }
  } else if (y.mode === "trays" || y.mode === "portions") {
    sh.text(yr, 1, y.mode === "trays" ? tx("Anzahl Bleche") + (y.traySize ? " (" + y.traySize + ")" : "") : tx("Portionen"), XS.bold);
    sh.f(yr, 2, "B7*B6", (y.portions || 0), XS.num3); yr++;
    if (y.unitPieces > 0) {
      const trRow = yr - 1;
      sh.text(yr, 1, y.mode === "trays" ? tx("Stück pro Blech") : tx("Stück pro Portion"), XS.bold); sh.num(yr, 2, y.unitPieces, XS.input); yr++;
      sh.text(yr, 1, tx("Stückzahl"), XS.bold); sh.f(yr, 2, "B" + trRow + "*B" + (yr - 1), y.unitPieces * (y.portions || 0), XS.num1); yr++;
    }
  }
  (calc.forms || []).forEach((f) => {
    sh.text(yr, 1, tx("Teigeinlage (g): ") + f.name, XS.bold); sh.num(yr, 2, f.weight, XS.input); yr++;
    sh.text(yr, 1, tx("Stückzahl ca.: ") + f.name, XS.bold); sh.f(yr, 2, "IF(B" + (yr - 1) + ">0,B" + Y0 + "*1000/B" + (yr - 1) + ',"")', f.count, XS.num1); yr++;
  });
  const costTotal = costCells.reduce((s, x) => s + x.v, 0);
  let costRef = null;
  if (costCells.length) {
    sh.text(yr, 1, tx("Materialkosten (erste Alternative)"), XS.bold);
    sh.f(yr, 2, costCells.map((c) => c.ref).join("+"), costTotal, XS.sumMoney); costRef = "B" + yr; yr++;
    if (y.mode === "pieces") { sh.text(yr, 1, tx("Kosten pro Stück")); sh.f(yr, 2, 'IF(ISNUMBER(B' + stkRow + "),B" + (yr - 1) + "/B" + stkRow + ',"")', calc.pieces ? costTotal / calc.pieces : "", XS.money); yr++; }
    else if (y.mode === "trays" || y.mode === "portions") { sh.text(yr, 1, y.mode === "trays" ? tx("Kosten pro Blech") : tx("Kosten pro Portion")); sh.f(yr, 2, "IF(B7*B6>0,B" + (yr - 1) + "/(B7*B6),\"\")", y.portions ? costTotal / y.portions : "", XS.money); yr++; }
  }
  yr++;
  sh.text(yr, 1, tx("Zielwertsuche in Excel: Daten → Was-wäre-wenn-Analyse → Zielwertsuche – Zielzelle: Stückzahl bzw. Rezeptgewicht, veränderbare Zelle: B4. Einfacher: Wunschwert in B5 eintragen."), XS.note); yr += 2;
  if ((data.params || []).filter((x) => x.label || x.value).length) {
    sh.text(yr, 1, tx("Parameter"), XS.bold); yr++;
    data.params.forEach((x) => { if (x.label || x.value) { sh.text(yr, 1, x.label); sh.text(yr, 2, x.value); if (x.note) sh.text(yr, 3, x.note); yr++; } });
    yr++;
  }
  if (data.patt && ((data.patt.stages || []).length || data.patt.collect || data.patt.notes)) {
    sh.text(yr, 1, tx("PATT-Programm (Gärunterbrechung)"), XS.bold); yr++;
    if (data.patt.collect) { sh.text(yr, 1, tx("Sammeln")); sh.text(yr, 2, data.patt.collect); yr++; }
    if ((data.patt.stages || []).length) {
      [tx("Stufe"), tx("Zeit"), tx("Temperatur"), tx("Feuchte")].forEach((h, i) => sh.text(yr, i + 1, h, XS.head)); yr++;
      data.patt.stages.forEach((x) => { sh.text(yr, 1, x.name || ""); sh.text(yr, 2, x.time || ""); sh.text(yr, 3, x.temp || ""); sh.text(yr, 4, x.humidity || ""); yr++; });
    }
    if (data.patt.notes) { sh.text(yr, 1, data.patt.notes); yr++; }
    yr++;
  }
  if ((data.steps || []).some((x) => x.text)) {
    sh.text(yr, 1, tx("Herstellungsschritte"), XS.bold); yr++;
    data.steps.forEach((x, i) => { if (x.text) { sh.text(yr, 1, (i + 1) + ". " + x.text); yr++; } });
    yr++;
  }
  if (data.notes) { sh.text(yr, 1, tx("Zusatzinfos / Notizen"), XS.bold); yr++; sh.text(yr, 1, data.notes); }
  return { weightRef: "B" + Y0, costRef, costValue: costTotal, weight: calc.total / 1000 };
}

/** Komplette Arbeitsmappe: Inhaltsverzeichnis (Bereiche/Unterbereiche/Tags) + ein Blatt je Rezept */
function buildWorkbook(plugin, items, idx) {
  const used = new Set();
  const tocName = xlsxSheetName(tx("Inhaltsverzeichnis"), used);
  const toc = new XSheet(tocName);
  const sheets = [toc];
  const recs = items.slice().sort((a, b) => (a.data.category || "").localeCompare(b.data.category || "", LANG) || (a.data.subcategory || "").localeCompare(b.data.subcategory || "", LANG) || (a.data.title || "").localeCompare(b.data.title || "", LANG));
  toc.widths = { 1: 26, 2: 28, 3: 38, 4: 30, 5: 16, 6: 14 };
  toc.text(1, 1, tx("Rezeptmappe"), XS.title);
  toc.text(2, 1, recs.length + tx(" Rezepte · exportiert ") + new Date().toISOString().slice(0, 10), XS.note);
  [tx("Bereich"), tx("Unterbereich"), tx("Rezept"), tx("Tags"), tx("Rezeptgewicht (kg)"), tx("Materialkosten €")].forEach((h, i) => toc.text(4, i + 1, h, XS.head));
  recs.forEach((it, i) => {
    const sh = new XSheet(xlsxSheetName(it.data.title, used));
    const info = buildRecipeSheet(sh, plugin, it.data, idx, tocName);
    sheets.push(sh);
    const row = 5 + i, ref = "'" + sh.name.replace(/'/g, "''") + "'!";
    toc.text(row, 1, it.data.category); toc.text(row, 2, it.data.subcategory);
    toc.link(row, 3, it.data.title, sh.name);
    toc.text(row, 4, (it.data.tags || []).map((t) => "#" + t).join(" "));
    toc.f(row, 5, ref + info.weightRef, info.weight, XS.num3);
    if (info.costRef) toc.f(row, 6, ref + info.costRef, info.costValue, XS.money);
  });
  const ct = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>' + sheets.map((_, i) => '<Override PartName="/xl/worksheets/sheet' + (i + 1) + '.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>').join("") + "</Types>";
  const rels = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>';
  const wb = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><bookViews><workbookView/></bookViews><sheets>' + sheets.map((s, i) => '<sheet name="' + xmlEsc(s.name) + '" sheetId="' + (i + 1) + '" r:id="rId' + (i + 1) + '"/>').join("") + '</sheets><calcPr calcId="191029" fullCalcOnLoad="1"/></workbook>';
  const wbRels = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' + sheets.map((_, i) => '<Relationship Id="rId' + (i + 1) + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet' + (i + 1) + '.xml"/>').join("") + '<Relationship Id="rId' + (sheets.length + 1) + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>';
  const files = [{ name: "[Content_Types].xml", data: ct }, { name: "_rels/.rels", data: rels }, { name: "xl/workbook.xml", data: wb }, { name: "xl/_rels/workbook.xml.rels", data: wbRels }, { name: "xl/styles.xml", data: XLSX_STYLES }];
  sheets.forEach((s, i) => files.push({ name: "xl/worksheets/sheet" + (i + 1) + ".xml", data: s.xml() }));
  return zipStore(files);
}

/* ------------------------------------------------------------------ */
/* Plugin                                                              */
/* ------------------------------------------------------------------ */
class RecipeManagerPlugin extends Plugin {
  async onload() {
    const saved = await this.loadData();
    setLang(saved && saved.language);
    this.settings = Object.assign({}, defaultSettings(), saved || {});
    if (saved && !Array.isArray(saved.areas)) {
      /* ältere Einstellungen: Kategorien → Bereiche ohne Unterbereiche */
      this.settings.areas = (Array.isArray(saved.categories) && saved.categories.length ? saved.categories : this.settings.areas.map((a) => a.name)).map((n) => ({ name: n, subs: [] }));
    }
    delete this.settings.categories;
    if (!saved) await this.saveSettings();

    this.registerView(VIEW_DASH, (leaf) => new DashboardView(leaf, this));
    this.registerView(VIEW_EDIT, (leaf) => new RecipeEditorView(leaf, this));

    this.addRibbonIcon("chef-hat", "Recipe Atelier", () => this.openDashboard());

    this.addCommand({ id: "open-dashboard", name: tx("Dashboard öffnen"), callback: () => this.openDashboard() });
    this.addCommand({ id: "new-recipe", name: tx("Neues Rezept"), callback: () => new NewRecipeModal(this.app, this).open() });
    this.addCommand({ id: "new-ingredient", name: tx("Neuer Rohstoff"), callback: () => new IngredientModal(this.app, this, null).open() });
    this.addCommand({ id: "export-excel", name: tx("Rezepte als Excel exportieren …"), callback: () => new ExportModal(this.app, this, []).open() });
    this.addCommand({ id: "export-recipes", name: tx("Rezepte exportieren …"), callback: () => new ExportModal(this.app, this, []).open() });
    this.addCommand({ id: "import-recipes", name: tx("Rezepte importieren …"), callback: () => new ImportModal(this.app, this).open() });
    this.addCommand({ id: "optimize-search", name: tx("Rezepte für die Suche optimieren"), callback: async () => { const n = await this.optimizeForSearch(); new Notice(n + tx(" Rezepte umgestellt")); } });
    this.addCommand({
      id: "create-variant", name: tx("Variante des aktuellen Rezepts erstellen"),
      checkCallback: (checking) => {
        const f = this.app.workspace.getActiveFile();
        if (!f || !this.isRecipeFile(f)) return false;
        if (!checking) new VariantModal(this.app, this, f).open();
        return true;
      },
    });
    this.addCommand({
      id: "edit-current", name: tx("Aktuelles Rezept im Editor öffnen"),
      checkCallback: (checking) => {
        const f = this.app.workspace.getActiveFile();
        if (!f || !this.isRecipeFile(f)) return false;
        if (!checking) this.openEditor(f);
        return true;
      },
    });

    this.registerMarkdownCodeBlockProcessor("rm-search", (src, el) => {
      el.empty(); el.addClass("rm-hidden-block");
      /* auch den umgebenden Block der Live-Vorschau ausblenden (ohne :has im CSS) */
      const hide = () => { const p = el.closest(".cm-embed-block, .cm-preview-code-block"); if (p) p.addClass("rm-hidden-block"); };
      hide(); window.setTimeout(hide, 0); window.setTimeout(hide, 250);
    });
    this.registerMarkdownCodeBlockProcessor(BLOCK_LANG, (src, el, ctx) => {
      let data;
      try { data = normalizeRecipe(parseBlockSource(src)); } catch (e) { el.createEl("pre", { text: tx("Rezeptdaten ungültig: ") + e.message }); return; }
      renderRecipeCard(el, data, this, ctx.sourcePath);
    });

    this.registerEvent(this.app.workspace.on("file-menu", (menu, file) => {
      if (file instanceof TFile && this.isRecipeFile(file)) {
        menu.addItem((i) => i.setTitle(tx("Im Rezept-Editor öffnen")).setIcon("chef-hat").onClick(() => this.openEditor(file)));
        menu.addItem((i) => i.setTitle(tx("Variante erstellen …")).setIcon("git-branch").onClick(() => new VariantModal(this.app, this, file).open()));
        menu.addItem((i) => i.setTitle(tx("Rezept exportieren …")).setIcon("upload").onClick(() => new ExportModal(this.app, this, [file]).open()));
      }
    }));
    this.cards = new Set();
    this.priceTimer = null;
    const refresh = () => this.app.workspace.getLeavesOfType(VIEW_DASH).forEach((l) => l.view.scheduleRefresh && l.view.scheduleRefresh());
    /* Rohstoff geändert (Preis, Packung, Name …) → Kosten in Rezeptansicht, Editor und Dashboard neu rechnen */
    const onIngredient = (file) => {
      if (!(file instanceof TFile) || file.extension !== "md") return;
      if (!this.isIngredientFile(file) && !String(file.path).startsWith(normalizePath(this.settings.ingredientFolder) + "/")) return;
      clearTimeout(this.priceTimer);
      this.priceTimer = setTimeout(() => this.refreshPrices(), 300);
    };
    this.registerEvent(this.app.metadataCache.on("changed", (f) => { refresh(); onIngredient(f); }));
    this.registerEvent(this.app.vault.on("delete", (f) => { refresh(); onIngredient(f); }));
    this.registerEvent(this.app.vault.on("rename", (f, oldPath) => {
      refresh();
      const dir = normalizePath(this.settings.ingredientFolder) + "/";
      if (f instanceof TFile && f.extension === "md" && String(oldPath).startsWith(dir) && f.path.startsWith(dir)) {
        const base = (p) => String(p).split("/").pop().replace(/\.md$/, "");
        const o = base(oldPath), n = base(f.path);
        const mid = parseInt(this.fm(f)["ingredient-id"], 10) || 0;
        if (o !== n) this.renameIngredientInRecipes(o, n, mid);
      }
      onIngredient(f);
    }));

    this.app.workspace.onLayoutReady(() => setTimeout(() => this.migrateIds(), 1500));
    this.addSettingTab(new RMSettingTab(this.app, this));
  }

  onunload() { clearTimeout(this.priceTimer); }

  /** Verwendung eines Rohstoffs (per Nummer und per Name, zusammengeführt) */
  usageOf(idx, ing) {
    const out = new Map();
    [ing.id ? "#" + ing.id : null, String(ing.name || "").trim().toLowerCase()].forEach((k) => {
      const e = k && idx.get(k);
      if (!e) return;
      e.forEach((u, path) => {
        const x = out.get(path);
        if (!x) out.set(path, Object.assign({}, u, { parts: u.parts.slice(), amounts: u.amounts.slice() }));
        else { x.grams += u.grams; x.parts.push(...u.parts); x.amounts.push(...u.amounts); }
      });
    });
    return Array.from(out.values());
  }

  /** Rohstoff wurde umbenannt → Zutatennamen in allen Rezepten anpassen */
  async renameIngredientInRecipes(oldName, newName, ingId) {
    const key = String(oldName).trim().toLowerCase();
    const open = new Map();
    this.app.workspace.getLeavesOfType(VIEW_EDIT).forEach((l) => { if (l.view && l.view.file) open.set(l.view.file.path, l.view); });
    let n = 0;
    for (const f of this.recipeFiles()) {
      const view = open.get(f.path);
      if (view && view.data) {
        if (view.applyIngredientRename(key, newName, ingId)) n++;
        continue;
      }
      let data = null;
      try { data = extractData(await this.app.vault.read(f)); } catch (e) { data = null; }
      if (!data) continue;
      let changed = false;
      data.parts.forEach((p) => p.ingredients.forEach((i) => {
        if (!i.refPart && ((ingId && i.ingId === ingId) || String(i.name || "").trim().toLowerCase() === key)) { i.name = newName; if (ingId) i.ingId = ingId; changed = true; }
      }));
      if (changed) { await this.saveRecipe(f, data); n++; }
    }
    if (n) new Notice(tx("Rohstoff umbenannt – Rezepte angepasst: ") + n);
    this.refreshPrices();
  }

  /** Kosten überall neu berechnen, wo Rezepte geöffnet sind */
  refreshPrices() {
    this.cards.forEach((c) => { if (c.root.isConnected) { try { c.draw(); } catch (e) { /* ignorieren */ } } else this.cards.delete(c); });
    this.app.workspace.getLeavesOfType(VIEW_EDIT).forEach((l) => l.view.refreshPrices && l.view.refreshPrices());
    this.app.workspace.getLeavesOfType(VIEW_DASH).forEach((l) => l.view.scheduleRefresh && l.view.scheduleRefresh());
  }
  async saveSettings() { await this.saveData(this.settings); }

  /* --- Navigation --- */
  async openDashboard() {
    const ex = this.app.workspace.getLeavesOfType(VIEW_DASH)[0];
    if (ex) { this.app.workspace.revealLeaf(ex); return; }
    const leaf = this.app.workspace.getLeaf("tab");
    await leaf.setViewState({ type: VIEW_DASH, active: true });
    this.app.workspace.revealLeaf(leaf);
  }
  async openEditor(file) {
    const leaf = this.app.workspace.getLeaf("tab");
    await leaf.setViewState({ type: VIEW_EDIT, active: true, state: { file: file.path } });
    this.app.workspace.revealLeaf(leaf);
  }
  async openNote(file) {
    const leaf = this.app.workspace.getLeaf("tab");
    await leaf.openFile(file);
  }

  /* --- Dateien --- */
  async ensureFolder(path) {
    path = normalizePath(path);
    const parts = path.split("/");
    let cur = "";
    for (const p of parts) {
      cur = cur ? cur + "/" + p : p;
      if (!this.app.vault.getAbstractFileByPath(cur)) {
        try { await this.app.vault.createFolder(cur); } catch (e) { /* existiert */ }
      }
    }
  }
  fm(file) {
    const c = this.app.metadataCache.getFileCache(file);
    return (c && c.frontmatter) || {};
  }
  isRecipeFile(f) { return f.extension === "md" && this.fm(f)["rm-type"] === "recipe"; }
  isIngredientFile(f) { return f.extension === "md" && this.fm(f)["rm-type"] === "ingredient"; }
  /** Notizen nur in den konfigurierten Ordnern (Rezepte + Rohstoffe) durchsuchen – nicht den ganzen Vault */
  filesIn(folderPaths, ext) {
    const out = [], seen = new Set();
    const walk = (folder) => {
      for (const ch of folder.children) {
        if (ch instanceof TFolder) walk(ch);
        else if (ch instanceof TFile && ch.extension === ext && !seen.has(ch.path)) { seen.add(ch.path); out.push(ch); }
      }
    };
    for (const p of folderPaths) {
      const folder = p ? this.app.vault.getFolderByPath(normalizePath(p)) : null;
      if (folder) walk(folder);
    }
    return out;
  }
  noteFiles() { return this.filesIn([this.settings.recipeFolder, this.settings.ingredientFolder], "md"); }
  recipeFiles() { return this.noteFiles().filter((f) => this.isRecipeFile(f)); }

  async loadRecipe(file) {
    const text = await this.app.vault.read(file);
    return extractData(text) || newRecipe(file.basename, tx("Backen"));
  }
  async saveRecipe(file, data) {
    await this.app.vault.process(file, (t) => injectBlock(t, data));
    await this.app.fileManager.processFrontMatter(file, (fm) => {
      fm["rm-type"] = "recipe";
      fm["category"] = data.category; delete fm["kategorie"];
      if (data.subcategory) fm["subcategory"] = data.subcategory; else delete fm["subcategory"];
      if (data.tags && data.tags.length) fm["tags"] = data.tags; else delete fm["tags"];
    });
  }
  areaNames() { return (this.settings.areas || []).map((a) => a.name); }
  subsOf(area) { const a = (this.settings.areas || []).find((x) => x.name === area); return a ? a.subs || [] : []; }
  trayFactor(name) {
    const t = (this.settings.trays || []).find((x) => x.name === name);
    return t && t.factor > 0 ? t.factor : 1;
  }
  /** Alle verwendeten Tags (aus den Rezeptnotizen) + Vorschlagsliste */
  allTags() {
    const set = new Set((this.settings.tagList || []).map((x) => String(x).replace(/^#/, "")));
    this.recipeFiles().forEach((f) => {
      const t = this.fm(f).tags;
      (Array.isArray(t) ? t : t ? [t] : []).forEach((x) => set.add(String(x).replace(/^#/, "")));
    });
    return Array.from(set).sort((a, b) => a.localeCompare(b, LANG));
  }
  categoryFolder(category, sub) {
    let p = this.settings.recipeFolder + "/" + (safeName(category) || tx("Sonstige"));
    if (this.settings.subFolders && sub && safeName(sub)) p += "/" + safeName(sub);
    return normalizePath(p);
  }
  /** Umbenennen; auf Dateisystemen ohne Groß-/Kleinschreibung (und z. B. ß = ss) über einen Zwischennamen */
  async renameSafe(file, np) {
    const orig = file.path;
    try { await this.app.fileManager.renameFile(file, np); return true; } catch (e) { /* ggf. gleicher Name für das Dateisystem */ }
    const tmp = normalizePath(file.parent.path + "/rm-umbenennen-" + Date.now().toString(36) + ".md");
    try {
      await this.app.fileManager.renameFile(file, tmp);
      await this.app.fileManager.renameFile(file, np);
      return true;
    } catch (e2) {
      try { if (file.path !== orig) await this.app.fileManager.renameFile(file, orig); } catch (e3) { /* bleibt unter dem Zwischennamen */ }
      new Notice(tx("Umbenennen nicht möglich: ") + e2.message);
      return false;
    }
  }
  /** Rezeptdatei in den Ordner seines Bereichs (und Unterbereichs) verschieben */
  async moveToCategoryFolder(file, category, sub) {
    const dir = this.categoryFolder(category, sub);
    if (file.parent && file.parent.path === dir) return;
    await this.ensureFolder(dir);
    let path = normalizePath(dir + "/" + file.name);
    let n = 2;
    while (this.app.vault.getAbstractFileByPath(path)) path = normalizePath(dir + "/" + file.basename + " " + n++ + ".md");
    await this.app.fileManager.renameFile(file, path);
  }
  async moveAllToCategoryFolders() {
    let n = 0;
    for (const f of this.recipeFiles()) {
      const data = await this.loadRecipe(f);
      const before = f.path;
      await this.moveToCategoryFolder(f, data.category, data.subcategory);
      if (f.path !== before) n++;
    }
    return n;
  }
  async createRecipe(title, category, sub) {
    title = safeName(title) || tx("Neues Rezept");
    const dir = this.categoryFolder(category, sub);
    await this.ensureFolder(dir);
    let path = normalizePath(dir + "/" + title + ".md");
    let n = 2;
    while (this.app.vault.getAbstractFileByPath(path)) path = normalizePath(dir + "/" + title + " " + n++ + ".md");
    const data = newRecipe(title, category);
    data.subcategory = sub || "";
    const content = "---\nrm-type: recipe\ncategory: " + category + (sub ? "\nsubcategory: " + sub : "") + "\n---\n\n" + FENCE + BLOCK_LANG + "\n" + encodeBlockSource(data) + "\n" + FENCE + "\n\n" + summaryComment(data) + "\n";
    return await this.app.vault.create(path, content);
  }

  /* --- Variante --- */
  async createVariant(file, title) {
    const orig = await this.app.vault.read(file);
    const data = extractData(orig) || (await this.loadRecipe(file));
    const copy = JSON.parse(JSON.stringify(data));
    copy.title = safeName(title) || file.basename + tx(" (Variante)");
    copy.variantOf = { title: file.basename, path: file.path };
    const nf = await this.createRecipe(copy.title, copy.category);
    await this.app.vault.modify(nf, orig);
    copy.title = nf.basename;
    await this.saveRecipe(nf, copy);
    return nf;
  }

  /* --- Export / Import --- */
  async exportXlsx(files) {
    const idx = this.costIndex();
    const items = [];
    for (const f of files) items.push({ file: f, data: await this.loadRecipe(f) });
    return buildWorkbook(this, items, idx);
  }
  async buildBundle(files, opts) {
    const bundle = { format: "recipe-manager-bundle", version: 1, created: new Date().toISOString(), recipes: [], ingredients: [], images: [] };
    const imgs = new Set(), names = new Set();
    for (const f of files) {
      const text = await this.app.vault.read(f);
      const data = extractData(text) || newRecipe(f.basename, tx("Backen"));
      bundle.recipes.push({ name: f.basename, category: data.category, subcategory: data.subcategory || "", content: text });
      if (data.photo) imgs.add(data.photo);
      (data.steps || []).forEach((st) => st.photo && imgs.add(st.photo));
      if (data.patt && data.patt.photo) imgs.add(data.patt.photo);
      data.parts.forEach((p) => p.ingredients.forEach((i) => { if (i.name && !i.refPart) names.add(i.name.trim().toLowerCase()); }));
    }
    if (opts.ingredients || opts.allIngredients) {
      for (const ing of this.ingredients()) {
        if (opts.allIngredients || names.has(ing.name.toLowerCase())) {
          bundle.ingredients.push({ name: ing.name, content: await this.app.vault.read(ing.file) });
        }
      }
    }
    if (opts.images) {
      for (const p of imgs) {
        const f = this.app.vault.getAbstractFileByPath(p);
        if (f instanceof TFile) bundle.images.push({ path: p, data: arrayBufferToBase64(await this.app.vault.readBinary(f)) });
      }
    }
    return bundle;
  }

  async importBundle(bundle, opts) {
    const res = { recipes: 0, ingredients: 0, images: 0, skipped: 0, overwritten: 0 };
    const exists = (p) => this.app.vault.getAbstractFileByPath(p);
    const free = (dir, base) => {
      let p = normalizePath(dir + "/" + base + ".md"), n = 2;
      while (exists(p)) p = normalizePath(dir + "/" + base + " " + n++ + ".md");
      return p;
    };
    if (opts.images) {
      for (const im of bundle.images || []) {
        const p = normalizePath(im.path);
        if (exists(p)) continue;
        await this.ensureFolder(p.split("/").slice(0, -1).join("/") || "/");
        await this.app.vault.createBinary(p, base64ToArrayBuffer(im.data));
        res.images++;
      }
    }
    /* Rohstoffe: Zuordnung über die feste Nummer (alte Nummer → lokale Nummer) */
    const idMap = {};
    const idOf = (content) => { const m = /^ingredient-id:\s*(\d+)/m.exec(content || ""); return m ? parseInt(m[1], 10) : 0; };
    const setId = (content, id) => (/^ingredient-id:/m.test(content) ? content.replace(/^ingredient-id:.*$/m, "ingredient-id: " + id) : content.replace(/^---\n/, "---\ningredient-id: " + id + "\n"));
    if (opts.ingredients) {
      const local = this.ingredients();
      let next = local.reduce((m, l) => Math.max(m, l.id || 0), 0) + 1;
      for (const ing of bundle.ingredients || []) {
        const dir = this.settings.ingredientFolder;
        await this.ensureFolder(dir);
        const oldId = idOf(ing.content);
        const nm = String(ing.name).trim().toLowerCase();
        const byId = oldId ? local.find((l) => l.id === oldId) : null;
        const target = byId && byId.name.trim().toLowerCase() === nm ? byId : local.find((l) => l.name.trim().toLowerCase() === nm);
        if (target) {
          if (oldId) idMap[oldId] = target.id;
          if (opts.mode === "overwrite") { await this.app.vault.modify(target.file, setId(ing.content, target.id || next)); res.overwritten++; } else res.skipped++;
        } else {
          const nid = oldId && !local.some((l) => l.id === oldId) ? oldId : next;
          next = Math.max(next, nid + 1);
          const p = normalizePath(dir + "/" + safeName(ing.name) + ".md");
          const file = await this.app.vault.create(p, setId(ing.content, nid));
          if (oldId) idMap[oldId] = nid;
          local.push({ id: nid, name: ing.name, file });
          res.ingredients++;
        }
      }
    }
    for (const i of opts.recipes) {
      const r = bundle.recipes[i];
      if (!r) continue;
      const dir = this.categoryFolder(r.category, r.subcategory);
      await this.ensureFolder(dir);
      let p = normalizePath(dir + "/" + safeName(r.name) + ".md");
      let content = r.content;
      /* Rohstoffnummern der Rezepte auf die lokalen Nummern umstellen (ohne importierte Rohstoffe: Nummer entfernen, Zuordnung per Name) */
      {
        const rd = extractData(content);
        if (rd) {
          rd.parts.forEach((pt) => pt.ingredients.forEach((ig) => {
            if (!ig.ingId) return;
            if (opts.ingredients && idMap[ig.ingId] !== undefined) ig.ingId = idMap[ig.ingId]; else delete ig.ingId;
          }));
          content = injectBlock(content, rd);
        }
      }
      const ex = exists(p);
      if (ex instanceof TFile) {
        if (opts.mode === "overwrite") { await this.app.vault.modify(ex, content); res.overwritten++; continue; }
        if (opts.mode === "skip") { res.skipped++; continue; }
        p = free(dir, safeName(r.name) + tx(" (Import)"));
        const d = extractData(content);
        if (d) { d.title = p.split("/").pop().replace(/\.md$/, ""); content = injectBlock(content, d); }
      }
      await this.app.vault.create(p, content);
      res.recipes++;
    }
    await new Promise((r) => setTimeout(r, 300));
    await this.linkAllRecipes();
    return res;
  }

  /* --- Rohstoffe --- */
  ingredients() {
    const list = [];
    for (const f of this.noteFiles()) {
      if (!this.isIngredientFile(f)) continue;
      const m = this.fm(f);
      const g = (...ks) => { for (const k of ks) if (m[k] !== undefined && m[k] !== null && m[k] !== "") return m[k]; return ""; };
      list.push({
        file: f, id: parseInt(m["ingredient-id"], 10) || 0, name: f.basename, kategorie: g("category", "kategorie"), lieferant: g("supplier", "lieferant"),
        url: g("supplier-url", "lieferant-url"), verpackung: g("packaging", "verpackung"),
        stueck: parseNum(g("piece-weight")), stueckNote: String(g("piece-note") || ""), altName: String(g("alt-name") || ""), altFaktor: parseNum(g("alt-factor")), gewicht: parseNum(g("package-size", "packungsgewicht")), einheit: g("package-unit", "packungseinheit") || "kg",
        preis: parseNum(g("price", "preis")), artikel: g("article-number", "artikelnr"), allergene: g("allergens", "allergene"), notiz: g("notes", "notiz"),
      });
    }
    return list.sort((a, b) => a.name.localeCompare(b.name, LANG));
  }
  /** Preis pro Gramm (Masse) bzw. pro Stück */
  pricePerBase(ing) {
    if (!(ing.gewicht > 0) || !(ing.preis > 0)) return null;
    const u = unitInfo(ing.einheit);
    if (u.kind === "mass") return { kind: "mass", perUnit: ing.preis / (ing.gewicht * u.f) };
    if (u.kind === "count") return { kind: "count", perUnit: ing.preis / ing.gewicht };
    return null;
  }
  /** Rohstoff → Gewicht pro Stück in g (z. B. Ei 50 g) für die Anzeige „≈ n Stück“ */
  pieceIndex() {
    const m = new Map();
    this.ingredients().forEach((i) => {
      const alt = i.altName && i.altFaktor > 0;
      if (!(i.stueck > 0) && !alt) return;
      const v = { pw: i.stueck || 0, pwNote: i.stueckNote || "", altName: alt ? i.altName : "", altFaktor: alt ? i.altFaktor : 0 };
      m.set(i.name.trim().toLowerCase(), v);
      if (i.id) m.set("#" + i.id, v);
    });
    return m;
  }
  costIndex() {
    const m = new Map();
    this.ingredients().forEach((i) => {
      const p = this.pricePerBase(i);
      if (!p) return;
      const info = Object.assign({}, p, { pieceWeight: i.stueck || 0 });
      m.set(i.name.trim().toLowerCase(), info);
      if (i.id) m.set("#" + i.id, info);
    });
    return m;
  }
  /** Rohstoff-Verwendung: Name (klein) → Map(Rezeptpfad → {file, title, category, parts, grams, amounts}) */
  async usageIndex() {
    const idx = new Map();
    for (const f of this.recipeFiles()) {
      let data = null;
      try { data = extractData(await this.app.vault.cachedRead(f)); } catch (e) { data = null; }
      if (!data) continue;
      const calc = calcRecipe(data);
      data.parts.forEach((p) => {
        const pc = calc.parts[p.id];
        if (!pc) return;
        pc.rows.forEach((row) => {
          const n = row.ing.ingId ? "#" + row.ing.ingId : String(row.ing.name || "").trim().toLowerCase();
          if (!n || row.ing.refPart) return;
          let e = idx.get(n);
          if (!e) { e = new Map(); idx.set(n, e); }
          let u = e.get(f.path);
          if (!u) { u = { file: f, title: data.title || f.basename, category: data.category, parts: [], grams: 0, amounts: [] }; e.set(f.path, u); }
          u.parts.push(p.name);
          if (row.grams != null) u.grams += row.grams;
          else if (row.amount) u.amounts.push(fmt(row.amount, 3) + " " + row.unit);
        });
      });
    }
    return idx;
  }

  /** Nächste freie Rohstoffnummer */
  nextIngredientId() {
    return this.ingredients().reduce((m, i) => Math.max(m, i.id || 0), 0) + 1;
  }
  /** Rohstoffen ohne Nummer eine feste Nummer geben (einmalig, nie ändern) */
  async assignMissingIds() {
    const missing = this.ingredients().filter((i) => !i.id);
    if (!missing.length) return 0;
    let next = this.nextIngredientId();
    for (const i of missing) {
      const id = next++;
      await this.app.fileManager.processFrontMatter(i.file, (fm) => { if (!fm["ingredient-id"]) fm["ingredient-id"] = id; });
    }
    return missing.length;
  }
  /** Zutaten in Rezepten mit der Rohstoffnummer verknüpfen (über den Namen) */
  async linkAllRecipes() {
    const byName = new Map();
    this.ingredients().forEach((i) => { if (i.id) byName.set(i.name.trim().toLowerCase(), i.id); });
    let n = 0;
    for (const f of this.recipeFiles()) {
      let data = null;
      try { data = extractData(await this.app.vault.read(f)); } catch (e) { data = null; }
      if (!data) continue;
      let changed = false;
      data.parts.forEach((p) => p.ingredients.forEach((i) => {
        if (i.refPart) return;
        const id = byName.get(String(i.name || "").trim().toLowerCase());
        if (id && i.ingId !== id) { i.ingId = id; changed = true; }
      }));
      if (changed) { await this.app.vault.process(f, (t) => injectBlock(t, data)); n++; }
    }
    return n;
  }
  /** Bestehende Rezeptnotizen auf das Suchformat umstellen (Base64-Datenblock + lesbare Kurzfassung) */
  async optimizeForSearch() {
    let n = 0;
    for (const f of this.recipeFiles()) {
      try {
        const text = await this.app.vault.read(f);
        const data = extractData(text);
        if (!data) continue;
        const next = injectBlock(text, data);
        if (next !== text) { await this.app.vault.modify(f, next); n++; }
      } catch (e) { /* nächste Datei */ }
    }
    return n;
  }
  async migrateIds() {
    try {
      const a = await this.assignMissingIds();
      if (a || !this.settings.idsLinked) {
        await new Promise((r) => setTimeout(r, 400));
        const l = await this.linkAllRecipes();
        this.settings.idsLinked = true;
        await this.saveSettings();
        if (a || l) new Notice(tx("Rohstoffnummern vergeben: ") + a + tx(" · Rezepte verknüpft: ") + l);
        this.refreshPrices();
      }
    } catch (e) { /* ignorieren */ }
  }

  async saveIngredient(existing, v) {
    const name = safeName(v.name);
    if (!name) throw new Error(tx("Name fehlt"));
    let file = existing && existing.file;
    if (file) {
      if (file.basename !== name) {
        const np = normalizePath(file.parent.path + "/" + name + ".md");
        const ex = this.app.vault.getAbstractFileByPath(np);
        if (ex && ex !== file) throw new Error(tx("Rohstoff existiert bereits"));
        if (!(await this.renameSafe(file, np))) throw new Error(tx("Umbenennen nicht möglich"));
      }
    } else {
      await this.ensureFolder(this.settings.ingredientFolder);
      const path = normalizePath(this.settings.ingredientFolder + "/" + name + ".md");
      if (this.app.vault.getAbstractFileByPath(path)) throw new Error(tx("Rohstoff existiert bereits"));
      file = await this.app.vault.create(path, "---\nrm-type: ingredient\n---\n");
    }
    const newId = this.nextIngredientId();
    await this.app.fileManager.processFrontMatter(file, (fm) => {
      fm["rm-type"] = "ingredient";
      if (!fm["ingredient-id"]) fm["ingredient-id"] = newId; /* feste Nummer: wird nie geändert */
      const set = (k, val) => { if (val === "" || val == null || val === 0) delete fm[k]; else fm[k] = val; };
      ["kategorie", "lieferant", "lieferant-url", "verpackung", "packungsgewicht", "packungseinheit", "preis", "artikelnr", "allergene", "notiz"].forEach((k) => delete fm[k]);
      set("category", v.kategorie); set("supplier", v.lieferant); set("supplier-url", v.url);
      set("packaging", v.verpackung); set("piece-weight", v.stueck); set("piece-note", v.stueckNote); set("alt-name", v.altName); set("alt-factor", v.altFaktor); set("package-size", v.gewicht); set("package-unit", v.einheit);
      set("price", v.preis); set("article-number", v.artikel); set("allergens", v.allergene); set("notes", v.notiz);
    });
    return file;
  }

  /* --- Bilder --- */
  imgSrc(path) {
    if (!path) return "";
    const f = this.app.vault.getAbstractFileByPath(path);
    return f instanceof TFile ? this.app.vault.getResourcePath(f) : "";
  }
  pickImage(title) {
    return new Promise((resolve) => {
      const inp = activeDocument.createElement("input");
      inp.type = "file"; inp.accept = "image/*";
      inp.onchange = async () => {
        const f = inp.files && inp.files[0];
        if (!f) return resolve(null);
        resolve(await this.storeImage(f, title));
      };
      inp.click();
    });
  }
  async storeImage(file, title) {
    try {
      const ext = (file.name.split(".").pop() || "png").toLowerCase().replace(/[^a-z0-9]/g, "") || "png";
      await this.ensureFolder(this.settings.imageFolder);
      const path = normalizePath(this.settings.imageFolder + "/" + slug(title) + "-" + Date.now().toString(36) + "." + ext);
      await this.app.vault.createBinary(path, await file.arrayBuffer());
      return path;
    } catch (e) {
      new Notice(tx("Bild konnte nicht gespeichert werden: ") + e.message);
      return null;
    }
  }

  weightText(g) {
    if (g == null) return "";
    return this.settings.weightUnit === "g" ? fmt(g, 1) + " g" : fmtFix(g / 1000, 3) + " kg";
  }
  weightInput(g) {
    return this.settings.weightUnit === "g" ? fmt(g, 1) : fmtFix(g / 1000, 3);
  }
  weightFactor() { return this.settings.weightUnit === "g" ? 1 : 1000; }
  money(v) {
    if (v == null) return "";
    const av = Math.abs(v);
    const d = av > 0 && av < 0.01 ? 5 : av > 0 && av < 0.1 ? 4 : 2;
    return fmtFix(v, d) + " " + this.settings.currency;
  }
}

/* ------------------------------------------------------------------ */
/* Rezeptkarte (Lesemodus, Code-Block)                                 */
/* ------------------------------------------------------------------ */
function renderRecipeCard(container, data, plugin, sourcePath) {
  const root = container.createDiv("rm-card");
  let factor = 1;
  const altSel = {};

  const draw = () => {
    root.empty();
    const r = JSON.parse(JSON.stringify(data));
    scaleRecipe(r, factor);
    const calc = calcRecipe(r, altSel);
    const idx = plugin.settings.showCost ? plugin.costIndex() : new Map();
    const cost = plugin.settings.showCost ? recipeCost(r, calc, idx, altSkipIds(r, altSel)) : null;
    const hasCost = cost != null;

    const head = root.createDiv("rm-card-head");
    const titleBox = head.createDiv("rm-card-titlebox");
    const noteName = String(sourcePath || "").split("/").pop().replace(/\.md$/, "");
    if (r.title !== noteName) titleBox.createEl("div", { cls: "rm-card-title", text: r.title });
    const meta = titleBox.createDiv("rm-chips");
    if (r.category) meta.createSpan({ cls: "rm-chip rm-chip-accent", text: r.category });
    if (r.subcategory) meta.createSpan({ cls: "rm-chip", text: r.subcategory });
    (r.tags || []).forEach((t) => meta.createSpan({ cls: "rm-chip", text: "#" + t }));
    if (r.variantOf) {
      const vc = meta.createSpan({ cls: "rm-chip rm-chip-btn", text: tx("Variante von ") + r.variantOf.title });
      vc.onclick = () => {
        const f = plugin.app.vault.getAbstractFileByPath(r.variantOf.path) || plugin.recipeFiles().find((x) => x.basename === r.variantOf.title);
        if (f instanceof TFile) plugin.openNote(f);
      };
    }
    const btn = head.createEl("button", { cls: "rm-btn", text: tx("Bearbeiten") });
    setIcon(btn.createSpan({ cls: "rm-btn-icon" }), "pencil");
    btn.prepend(btn.querySelector(".rm-btn-icon"));
    btn.onclick = () => {
      const f = plugin.app.vault.getAbstractFileByPath(sourcePath);
      if (f instanceof TFile) plugin.openEditor(f);
    };

    if (r.photo && plugin.imgSrc(r.photo)) {
      const img = root.createEl("img", { cls: "rm-hero" });
      img.src = plugin.imgSrc(r.photo);
    }
    if (r.description) root.createDiv({ cls: "rm-desc", text: r.description });

    /* Kennzahlen + Skalierung */
    const stats = root.createDiv("rm-stats");
    const stat = (label, value) => {
      const s = stats.createDiv("rm-stat");
      s.createDiv({ cls: "rm-stat-value", text: value });
      s.createDiv({ cls: "rm-stat-label", text: label });
    };
    if (calc.total > 0) stat(r.totalLabel || tx("Gesamtgewicht"), plugin.weightText(calc.total));
    if (r.yield.mode === "pieces" && calc.pieces != null) {
      /* Teigeinlage / Preßzahl / Stückzahl stehen in der Kennwert-Tabelle unter der Rezeptur */
      if (calc.bakedPiece) stat(tx("Gebäckgewicht (−") + fmt(r.yield.bakeLoss, 1) + " %)", fmt(calc.bakedPiece, 1) + " g");
    }
    if (r.yield.mode === "portions" && r.yield.portions) stat(tx("Portionen"), fmt(r.yield.portions, 1));
    if (r.yield.mode === "trays" && r.yield.portions) stat(tx("Blech") + (r.yield.traySize ? " " + r.yield.traySize : ""), fmt(r.yield.portions, 2));
    if (calc.unitCount) stat(tx("Stückzahl"), fmt(calc.unitCount, 0) + " " + tx("Stück"));
    if (hasCost) {
      stat(tx("Materialkosten"), plugin.money(cost));
      if (r.yield.mode === "pieces" && calc.pieces) stat(tx("pro Stück"), plugin.money(cost / calc.pieces));
      if (r.yield.mode === "portions" && r.yield.portions) stat(tx("pro Portion"), plugin.money(cost / r.yield.portions));
      if (r.yield.mode === "trays" && r.yield.portions) stat(tx("pro Blech"), plugin.money(cost / r.yield.portions));
      if (calc.unitCount) stat(tx("pro Stück"), plugin.money(cost / calc.unitCount));
    }

    const scaler = root.createDiv("rm-scaler");
    scaler.createSpan({ text: tx("Umrechnen:") });
    const baseOut = data.yield.mode === "pieces" && data.yield.pieceWeight > 0
      ? { label: tx("Stück"), base: calcRecipe(data).pieces }
      : data.yield.mode === "portions" && data.yield.portions ? { label: tx("Portionen"), base: data.yield.portions }
      : data.yield.mode === "trays" && data.yield.portions ? { label: tx("Blech"), base: data.yield.portions } : null;
    if (baseOut && baseOut.base > 0) {
      const inp = scaler.createEl("input", { cls: "rm-input rm-input-sm", type: "text" });
      inp.value = fmt(baseOut.base * factor, 2);
      scaler.createSpan({ text: baseOut.label });
      inp.onchange = () => { const v = parseNum(inp.value); if (v > 0) { factor = v / baseOut.base; draw(); } };
    }
    const fin = scaler.createEl("input", { cls: "rm-input rm-input-sm", type: "text" });
    fin.value = fmt(factor, 3);
    scaler.createSpan({ text: tx("× Faktor") });
    fin.onchange = () => { const v = parseNum(fin.value); if (v > 0) { factor = v; draw(); } };
    [0.5, 1, 2, 3].forEach((f) => {
      const b = scaler.createEl("button", { cls: "rm-btn rm-btn-sm", text: f === 0.5 ? "½" : f + "×" });
      b.onclick = () => { factor = f; draw(); };
    });

    /* Teile */
    const showCostCol = hasCost;
    const pidx = plugin.pieceIndex();
    const pieceTxt = (row) => {
      if (row.ing.refPart && !row.ing.refIng) return "";
      const cv0 = (row.ing.ingId && pidx.get("#" + row.ing.ingId)) || pidx.get(String(row.ing.name || "").trim().toLowerCase());
      const own = row.ing.pw > 0 ? row.ing.pw : 0; /* abweichendes Gewicht pro Stück nur in diesem Rezept */
      const cv = cv0 ? Object.assign({}, cv0, own ? { pw: own } : {}) : own ? { pw: own, altName: "", altFaktor: 0 } : null;
      if (!cv || !(row.grams > 0)) return "";
      const out = [];
      if (cv.pw > 0) { const n = row.grams / cv.pw; out.push("≈ " + Math.ceil(n - 1e-9) + " " + tx("Stück") + (cv.pwNote && !own ? " (" + cv.pwNote + ")" : "")); } /* Stückware nur in ganzen Zahlen, immer aufgerundet */
      if (cv.altName) { const ag = Math.round(row.grams) * cv.altFaktor; out.push("≈ " + Math.ceil(ag - 1e-6) + " g " + cv.altName); } /* Menge zuerst auf ganze g gerundet (wie in der Tabelle), dann umgerechnet und aufgerundet */
      return out.join(" · ");
    };
    const drawPart = (p, host) => {
      const pc = calc.parts[p.id];
      const box = host.createDiv("rm-part-view");
      box.createEl("h3", { text: p.name + (p.perPiece > 0 && !p.inTotal && r.yield.pieceWeight > 0 ? " – " + fmt(p.perPiece, 1) + tx(" g pro Stück") : "") });
      const t = box.createEl("table", { cls: "rm-table" });
      const showPct = true; /* alle Teile gleich: Zutat | Bemerkung | Menge | % */
      const tb = t.createEl("tbody");
      pc.rows.forEach((row) => {
        const tr = tb.createEl("tr");
        const amountTxt = row.grams != null ? (row.grams > 0 ? plugin.weightText(row.grams) : "–") : fmt(row.amount, 3) + " " + row.unit; /* „–“ = ohne Mengenangabe (z. B. Maggi, Salz nach Bedarf) */
        /* eine einheitliche Tabellenform für alle Teile: Zutat | Bemerkung | Menge | % */
        tr.createEl("td", { text: row.ing.name });
        tr.createEl("td", { cls: "rm-muted", text: [row.ing.note || "", pieceTxt(row)].filter(Boolean).join(" · ") });
        tr.createEl("td", { cls: "rm-num", text: amountTxt });
        if (showPct) tr.createEl("td", { cls: "rm-num rm-muted", text: row.percent != null && row.grams !== 0 ? fmt(row.percent, 1) + " %" : "" });
        if (showCostCol) {
          const miss = costMissingConversion(row, idx);
          tr.createEl("td", { cls: "rm-num rm-muted rm-cost", text: row.cost != null ? plugin.money(row.cost) : miss ? "⚠" : "", attr: miss ? { title: tx("Preis vorhanden, aber nicht umrechenbar – beim Rohstoff „Gewicht pro Stück“ bzw. die passende Einheit eintragen") } : {} });
        }
      });
      if (pc.total > 0 && (p.mode === "percent" || p.totalLabel)) {
        const tr = tb.createEl("tr", { cls: "rm-total" });
        tr.createEl("td", { text: p.totalLabel || tx("Summe") });
        tr.createEl("td", { cls: "rm-muted", text: p.totalNote || "" });
        tr.createEl("td", { cls: "rm-num", text: plugin.weightText(pc.total) });
        if (showPct) tr.createEl("td");
        if (showCostCol) tr.createEl("td", { cls: "rm-cost" });
      }
      const dl = descLines(p);
      if (dl.length) { const dv = box.createDiv("rm-part-desc"); dl.forEach((ln) => dv.createDiv({ text: ln })); }
    };
    const doneGroups = {};
    r.parts.forEach((p) => {
      if (!p.altGroup) return drawPart(p, root);
      if (doneGroups[p.altGroup]) return;
      doneGroups[p.altGroup] = true;
      const grp = r.parts.filter((x) => x.altGroup === p.altGroup);
      if (grp.length < 2) return drawPart(p, root);
      const sel = grp.some((x) => x.id === altSel[p.altGroup]) ? altSel[p.altGroup] : grp[0].id;
      const gb = root.createDiv("rm-alt");
      gb.createDiv({ cls: "rm-alt-title", text: p.altGroup + tx(" – Alternative wählen") });
      const tabs = gb.createDiv("rm-tabs");
      grp.forEach((x) => {
        const b = tabs.createEl("button", { cls: "rm-tab" + (x.id === sel ? " is-active" : ""), text: x.name });
        b.onclick = () => { altSel[p.altGroup] = x.id; draw(); };
      });
      drawPart(grp.find((x) => x.id === sel), gb);
    });
    if (r.parts.length > 1 && calc.total > 0) {
      const g = root.createDiv("rm-grand");
      g.createSpan({ text: r.totalLabel || tx("Gesamt (eingerechnete Teile)") });
      g.createSpan({ cls: "rm-num", text: plugin.weightText(calc.total) });
    }

    /* Berechnung: genau 3 Zeilen × 3 Spalten – Beschreibung | Wert | Bemerkung/Formel */
    const params = (r.params || []).filter((x) => x.label || x.value);
    const hasCalc = r.yield.mode === "pieces" && r.yield.pieceWeight > 0 && calc.pieces != null && calc.total > 0;
    const hasForms = (calc.forms || []).length > 0 && calc.total > 0;
    if (hasCalc || hasForms) {
      const cb = root.createDiv("rm-calc");
      const line = (lab, val, note) => {
        const row = cb.createDiv("rm-calc-row");
        row.createDiv({ cls: "rm-calc-label", text: lab });
        const vc = row.createDiv("rm-calc-val");
        const dsep = (1.5).toLocaleString(numLocale()).charAt(1) === "," ? "," : ".";
        const mm = new RegExp("^(-?\\d*)(" + (dsep === "," ? "," : "\\.") + "\\d+)?\\s*(.*)$").exec(String(val));
        vc.createSpan({ cls: "rm-cv-int", text: mm[1] }); vc.createSpan({ cls: "rm-cv-frac", text: mm[2] || "" }); vc.createSpan({ cls: "rm-cv-unit", text: mm[3] || "" });
        row.createDiv({ cls: "rm-calc-formula rm-muted", text: note || "" });
      };
      const ps = r.yield.pressSize;
      const pn = r.yield.pieceNote || "";
      if (!hasCalc) { /* nur Formen */ } else if (ps > 0) {
        const pe = r.yield.pieceWeight * ps;
        line(tx("Teigeinlage"), plugin.weightText(pe), pn || tx("je Preß"));
        line(tx("Preßzahl ca."), fmt(calc.pieces / ps, 2) + " " + tx("Preß"), plugin.weightText(calc.total) + " ÷ " + plugin.weightText(pe));
        line(tx("Stückzahl ca."), fmt(calc.pieces, 1) + " " + tx("Stück"), fmt(calc.pieces / ps, 2) + " × " + fmt(ps, 0));
      } else {
        line(tx("Teigeinlage"), fmt(r.yield.pieceWeight, 1) + " g", pn || tx("je Stück"));
        line(tx("Stückzahl ca."), fmt(calc.pieces, 1) + " " + tx("Stück"), plugin.weightText(calc.total) + " ÷ " + fmt(r.yield.pieceWeight, 1) + " g");
      }
      (calc.forms || []).forEach((f) => {
        line(tx("Teigeinlage") + " " + f.name, plugin.weightText(f.weight), tx("je Stück/Form"));
        line(tx("Stückzahl ca.") + " " + f.name, fmt(f.count, 1) + " " + tx("Stück"), plugin.weightText(calc.total) + " ÷ " + plugin.weightText(f.weight));
      });
    }

    /* Herstellungsdaten: feste Vorlage mit den Gruppen Teig / Backen / Weitere (bei allen Rezepten gleich) */
    if (params.length) {
      const groups = [
        { key: "dough", title: tx("Teig"), icon: "wheat", re: /teigtemp|teigruhe|mischzeit|misch|knet|stehzeit|ballengare|pressenruhe|stanzen|touren|gare|aufarbeit|temperatur|dampfl|sauerteig|sauerart|führung|quell/i, items: [] },
        { key: "bake", title: tx("Backen"), icon: "flame", re: /backtemp|backzeit|ofentemp|oberhitze|unterhitze|hitze|schwaden|stikken|programm|backen/i, items: [] },
        { key: "other", title: tx("Weitere Angaben"), icon: "list", re: /./, items: [] },
      ];
      params.forEach((x) => { (groups[1].re.test(x.label || "") ? groups[1] : groups.find((g) => g.re.test(x.label || "")) || groups[2]).items.push(x); });
      const wrapG = root.createDiv("rm-tpl");
      groups.filter((g) => g.items.length).forEach((g) => {
        const card = wrapG.createDiv("rm-tpl-card rm-tpl-" + g.key);
        const hd = card.createDiv("rm-tpl-head");
        setIcon(hd.createSpan({ cls: "rm-tpl-icon" }), g.icon);
        hd.createSpan({ text: g.title });
        g.items.forEach((x) => {
          const row = card.createDiv("rm-tpl-row");
          row.createDiv({ cls: "rm-tpl-label", text: x.label });
          row.createDiv({ cls: "rm-tpl-val", text: String(x.value || "").replace(/\s+\/\s+/g, "\n") + (x.note ? "  (" + x.note + ")" : "") });
        });
      });
    }

    /* PATT-Programm (Gärunterbrechung) */
    const pt = r.patt;
    if (pt && ((pt.stages || []).length || pt.collect || pt.notes || pt.photo)) {
      root.createEl("h3", { text: tx("PATT-Programm (Gärunterbrechung)") });
      if (pt.collect) { const cl = root.createDiv("rm-patt-collect"); cl.createSpan({ cls: "rm-param-label", text: tx("Sammeln") + ": " }); cl.createSpan({ text: pt.collect }); }
      if ((pt.stages || []).length) {
        const wrap = root.createDiv("rm-patt-wrap");
        const tb = wrap.createEl("table", { cls: "rm-patt" });
        const hr = tb.createEl("tr"); hr.createEl("th", { text: "" });
        pt.stages.forEach((x) => hr.createEl("th", { text: x.name }));
        [["time", tx("Zeit")], ["temp", tx("Temperatur")], ["humidity", tx("Feuchte")]].forEach(([k, lab]) => {
          const tr = tb.createEl("tr"); tr.createEl("th", { cls: "rm-patt-lab", text: lab });
          pt.stages.forEach((x) => tr.createEl("td", { text: x[k] || "" }));
        });
      }
      if (pt.notes) root.createDiv({ cls: "rm-patt-notes", text: pt.notes });
      if (pt.photo && plugin.imgSrc(pt.photo)) root.createEl("img", { cls: "rm-step-img" }).src = plugin.imgSrc(pt.photo);
    }

    /* Schritte */
    const steps = (r.steps || []).filter((s) => s.text || s.photo);
    if (steps.length) {
      root.createEl("h3", { text: tx("Zubereitung") });
      const ol = root.createDiv("rm-steps");
      steps.forEach((s, i) => {
        const row = ol.createDiv("rm-step");
        row.createDiv({ cls: "rm-step-n", text: String(i + 1) });
        const body = row.createDiv("rm-step-body");
        body.createDiv({ cls: "rm-step-text", text: s.text });
        if (s.photo && plugin.imgSrc(s.photo)) body.createEl("img", { cls: "rm-step-img" }).src = plugin.imgSrc(s.photo);
      });
    }
    if (r.notes) {
      root.createEl("h3", { text: tx("Notizen") });
      root.createDiv({ cls: "rm-notes", text: r.notes });
    }
  };
  draw();
  plugin.cards.add({ root, draw });
}

/* ------------------------------------------------------------------ */
/* Dashboard                                                           */
/* ------------------------------------------------------------------ */
class DashboardView extends ItemView {
  constructor(leaf, plugin) {
    super(leaf);
    this.plugin = plugin;
    this.tab = "recipes";
    this.search = "";
    this.cat = "";
    this.sub = "";
    this.tag = "";
    this.timer = null;
  }
  getViewType() { return VIEW_DASH; }
  getDisplayText() { return "Recipe Atelier"; }
  getIcon() { return "chef-hat"; }
  async onOpen() { this.contentEl.addClass("rm-dash"); await this.render(); }
  scheduleRefresh() {
    clearTimeout(this.timer);
    this.timer = setTimeout(() => { if (!this.contentEl.contains(activeDocument.activeElement) || activeDocument.activeElement.tagName !== "INPUT") this.render(); }, 500);
  }

  async render() {
    const el = this.contentEl;
    el.empty();
    const top = el.createDiv("rm-dash-top");
    top.createEl("h1", { text: "Recipe Atelier" });
    const tabs = top.createDiv("rm-tabs");
    [["recipes", tx("Rezepte"), "book-open"], ["ingredients", tx("Rohstoffe"), "package"]].forEach(([k, label, icon]) => {
      const b = tabs.createEl("button", { cls: "rm-tab" + (this.tab === k ? " is-active" : "") });
      setIcon(b.createSpan(), icon);
      b.createSpan({ text: label });
      b.onclick = () => { this.tab = k; this.search = ""; this.render(); };
    });
    if (this.tab === "recipes") await this.renderRecipes(el);
    else this.renderIngredients(el);
  }

  toolbar(el, placeholder, addLabel, onAdd) {
    const bar = el.createDiv("rm-toolbar");
    const s = bar.createEl("input", { cls: "rm-input rm-search", type: "search", placeholder });
    s.value = this.search;
    s.oninput = () => { this.search = s.value; this.renderBody(); };
    const add = bar.createEl("button", { cls: "rm-btn rm-btn-primary" });
    setIcon(add.createSpan(), "plus");
    add.createSpan({ text: addLabel });
    add.onclick = onAdd;
    return bar;
  }

  async renderRecipes(el) {
    const bar = this.toolbar(el, tx("Rezepte suchen …"), tx("Neues Rezept"), () => new NewRecipeModal(this.app, this.plugin).open());
    const tb = (icon, label, fn) => {
      const b = bar.createEl("button", { cls: "rm-btn" });
      setIcon(b.createSpan(), icon);
      b.createSpan({ text: label });
      b.onclick = fn;
    };
    tb("download", "Import", () => new ImportModal(this.app, this.plugin).open());
    tb("upload", "Export", () => new ExportModal(this.app, this.plugin, []).open());
    const chips = el.createDiv("rm-chips rm-filter");
    ["", ...this.plugin.areaNames()].forEach((c) => {
      const b = chips.createEl("button", { cls: "rm-chip rm-chip-btn" + (this.cat === c ? " is-active" : ""), text: c || tx("Alle") });
      b.onclick = () => { this.cat = c; this.sub = ""; this.render(); };
    });
    const subs = this.cat ? this.plugin.subsOf(this.cat) : [];
    if (subs.length) {
      const sc = el.createDiv("rm-chips rm-filter rm-filter-sub");
      ["", ...subs].forEach((c) => {
        const b = sc.createEl("button", { cls: "rm-chip rm-chip-btn" + (this.sub === c ? " is-active" : ""), text: c || tx("Alle") });
        b.onclick = () => { this.sub = c; this.render(); };
      });
    }
    const tagsAll = this.plugin.allTags();
    if (tagsAll.length) {
      const tr = el.createDiv("rm-filter-tags");
      tr.createSpan({ cls: "rm-muted", text: tx("Tag") + ":" });
      const sel = tr.createEl("select", { cls: "dropdown" });
      sel.createEl("option", { value: "", text: tx("Alle") });
      tagsAll.forEach((t) => sel.createEl("option", { value: t, text: "#" + t }));
      sel.value = this.tag;
      sel.onchange = () => { this.tag = sel.value; this.renderBody(); };
    }
    this.body = el.createDiv();
    this.recipeData = [];
    for (const f of this.plugin.recipeFiles()) {
      try { this.recipeData.push({ file: f, data: await this.plugin.loadRecipe(f) }); } catch (e) { /* ignorieren */ }
    }
    this.recipeData.sort((a, b) => a.file.basename.localeCompare(b.file.basename, LANG));
    this.renderBody();
  }

  renderBody() {
    if (!this.body) return;
    this.body.empty();
    if (this.tab === "ingredients") return this.renderIngredientRows();
    const q = this.search.toLowerCase();
    const idx = this.plugin.settings.showCost ? this.plugin.costIndex() : new Map();
    const items = this.recipeData.filter(({ file, data }) =>
      (!this.cat || data.category === this.cat) && (!this.sub || data.subcategory === this.sub) && (!this.tag || (data.tags || []).includes(this.tag)) &&
      (!q || (file.basename + " " + (data.variantOf ? data.variantOf.title : "") + " " + (data.tags || []).join(" ") + " " + data.parts.map((p) => p.ingredients.map((i) => i.name).join(" ")).join(" ")).toLowerCase().includes(q)));
    if (!items.length) {
      this.body.createDiv({ cls: "rm-empty", text: tx("Keine Rezepte gefunden. Lege mit „Neues Rezept“ dein erstes Rezept an.") });
      return;
    }
    const grid = this.body.createDiv("rm-grid");
    items.forEach(({ file, data }) => {
      const calc = calcRecipe(data);
      const cost = recipeCost(data, calc, idx);
      const c = grid.createDiv("rm-tile");
      const img = c.createDiv("rm-tile-img");
      const src = this.plugin.imgSrc(data.photo);
      if (src) img.createEl("img").src = src; else setIcon(img, "chef-hat");
      const b = c.createDiv("rm-tile-body");
      b.createDiv({ cls: "rm-tile-title", text: data.title || file.basename });
      const m = b.createDiv("rm-chips");
      m.createSpan({ cls: "rm-chip rm-chip-accent", text: data.category });
      if (data.subcategory) m.createSpan({ cls: "rm-chip", text: data.subcategory });
      if (data.parts.length > 1) m.createSpan({ cls: "rm-chip", text: data.parts.length + tx(" Teile") });
      if (data.variantOf) m.createSpan({ cls: "rm-chip", text: tx("Variante") });
      const info = [];
      if (calc.total > 0) info.push(this.plugin.weightText(calc.total));
      if (calc.pieces) info.push(tx("ca. ") + fmt(calc.pieces, 1) + tx(" Stk."));
      if (data.yield.mode === "portions" && data.yield.portions) info.push(fmt(data.yield.portions, 1) + tx(" Port."));
      if (data.yield.mode === "trays" && data.yield.portions) info.push(fmt(data.yield.portions, 2) + tx(" Blech") + (data.yield.traySize ? " " + data.yield.traySize : ""));
      if (calc.unitCount) info.push(tx("ca. ") + fmt(calc.unitCount, 0) + tx(" Stk."));
      if (cost != null) info.push(this.plugin.money(cost));
      b.createDiv({ cls: "rm-muted rm-tile-info", text: info.join(" · ") });
      const act = c.createDiv("rm-tile-actions");
      const mk = (icon, title, fn) => {
        const x = act.createEl("button", { cls: "rm-icon-btn", attr: { "aria-label": title } });
        setIcon(x, icon);
        x.onclick = (e) => { e.stopPropagation(); fn(); };
      };
      mk("pencil", tx("Bearbeiten"), () => this.plugin.openEditor(file));
      mk("git-branch", tx("Variante erstellen"), () => new VariantModal(this.app, this.plugin, file).open());
      mk("copy", tx("Duplizieren"), async () => {
        const nf = await this.plugin.createRecipe((data.title || file.basename) + tx(" Kopie"), data.category);
        const copy = JSON.parse(JSON.stringify(data));
        copy.title = nf.basename;
        await this.plugin.saveRecipe(nf, copy);
      });
      mk("trash-2", tx("Löschen"), () => new ConfirmModal(this.app, tx("Rezept löschen?"), tx("„") + file.basename + tx("“ wird in den Papierkorb verschoben."), async () => {
        await this.app.fileManager.trashFile(file);
      }).open());
      c.onclick = () => this.plugin.openNote(file);
    });
  }

  renderIngredients(el) {
    this.toolbar(el, tx("Rohstoffe suchen …"), tx("Neuer Rohstoff"), () => new IngredientModal(this.app, this.plugin, null).open());
    this.body = el.createDiv();
    this.usage = null;
    this.ingSort = this.ingSort || "name";
    this.renderIngredientRows();
    this.plugin.usageIndex().then((idx) => {
      this.usage = idx;
      if (this.tab === "ingredients" && this.body && this.body.isConnected) this.renderIngredientRows();
    });
  }

  usageFor(ing) {
    return this.usage ? this.plugin.usageOf(this.usage, ing) : [];
  }

  renderIngredientRows() {
    this.body.empty();
    const q = this.search.toLowerCase();
    const list = this.plugin.ingredients().filter((i) => !q || (i.name + " " + i.kategorie + " " + i.lieferant).toLowerCase().includes(q));
    if (this.usage && this.ingSort !== "name") {
      const cnt = (i) => this.usageFor(i).length;
      list.sort((a, b) => (this.ingSort === "usage-desc" ? cnt(b) - cnt(a) : cnt(a) - cnt(b)) || a.name.localeCompare(b.name, LANG));
    }
    if (!list.length) {
      this.body.createDiv({ cls: "rm-empty", text: tx("Noch keine Rohstoffe. Lege Mehl, Hefe, Butter … mit Preis und Lieferant an.") });
      return;
    }
    const t = this.body.createEl("table", { cls: "rm-table rm-table-wide" });
    const hr = t.createEl("thead").createEl("tr");
    [tx("Nr."), tx("Rohstoff"), tx("Kategorie"), tx("Lieferant"), tx("Verpackung"), tx("Packungsgewicht"), tx("Preis"), tx("Preis / kg · Stk."), "usage", ""].forEach((h) => {
      if (h !== "usage") { hr.createEl("th", { text: h }); return; }
      const arrow = this.ingSort === "usage-desc" ? " ↓" : this.ingSort === "usage-asc" ? " ↑" : "";
      const th = hr.createEl("th", { cls: "rm-num rm-sortable", text: tx("Verwendet") + arrow, attr: { title: tx("Nach Verwendung sortieren") } });
      th.onclick = () => {
        this.ingSort = this.ingSort === "name" ? "usage-desc" : this.ingSort === "usage-desc" ? "usage-asc" : "name";
        this.renderIngredientRows();
      };
    });
    const tb = t.createEl("tbody");
    list.forEach((i) => {
      const tr = tb.createEl("tr");
      tr.createEl("td", { cls: "rm-muted rm-num", text: i.id ? String(i.id).padStart(4, "0") : "" });
      tr.createEl("td", { cls: "rm-strong", text: i.name });
      tr.createEl("td", { text: i.kategorie });
      const lt = tr.createEl("td");
      if (i.url) {
        const a = lt.createEl("a", { text: i.lieferant || i.url, href: i.url });
        a.setAttr("target", "_blank"); a.setAttr("rel", "noopener");
      } else lt.setText(i.lieferant);
      tr.createEl("td", { text: i.verpackung });
      tr.createEl("td", { cls: "rm-num", text: i.gewicht ? fmt(i.gewicht, 3) + " " + i.einheit : "" });
      tr.createEl("td", { cls: "rm-num", text: i.preis ? this.plugin.money(i.preis) : "" });
      const pb = this.plugin.pricePerBase(i);
      let per = "";
      if (pb) per = pb.kind === "mass" ? this.plugin.money(pb.perUnit * 1000) + tx(" / kg") : this.plugin.money(pb.perUnit) + tx(" / Stk.");
      tr.createEl("td", { cls: "rm-num rm-muted", text: per });
      const ut = tr.createEl("td", { cls: "rm-num" });
      if (!this.usage) ut.setText("…");
      else {
        const uses = this.usageFor(i);
        if (!uses.length) { ut.createSpan({ cls: "rm-muted", text: "–", attr: { title: tx("Nicht verwendet") } }); tr.addClass("rm-unused"); }
        else {
          const ub = ut.createEl("button", { cls: "rm-chip rm-chip-btn", text: recipeCount(uses.length) });
          ub.onclick = () => new UsageModal(this.app, this.plugin, i.name, uses).open();
        }
      }
      const act = tr.createEl("td", { cls: "rm-row-actions" });
      const mk = (icon, title, fn) => {
        const x = act.createEl("button", { cls: "rm-icon-btn", attr: { "aria-label": title } });
        setIcon(x, icon);
        x.onclick = fn;
      };
      mk("pencil", tx("Bearbeiten"), () => new IngredientModal(this.app, this.plugin, i).open());
      mk("trash-2", tx("Löschen"), () => new ConfirmModal(this.app, tx("Rohstoff löschen?"), tx("„") + i.name + tx("“ wird in den Papierkorb verschoben."), async () => {
        await this.app.fileManager.trashFile(i.file);
      }).open());
    });
  }
}

/* ------------------------------------------------------------------ */
/* Modals                                                              */
/* ------------------------------------------------------------------ */
class ConfirmModal extends Modal {
  constructor(app, title, text, onOk) { super(app); this.t = title; this.x = text; this.ok = onOk; }
  onOpen() {
    this.titleEl.setText(this.t);
    this.contentEl.createEl("p", { text: this.x });
    const row = this.contentEl.createDiv("rm-modal-actions");
    row.createEl("button", { text: tx("Abbrechen") }).onclick = () => this.close();
    const b = row.createEl("button", { cls: "mod-warning", text: tx("Ja") });
    b.onclick = async () => { await this.ok(); this.close(); };
  }
}

class VariantModal extends Modal {
  constructor(app, plugin, file) { super(app); this.plugin = plugin; this.file = file; }
  onOpen() {
    this.titleEl.setText(tx("Variante erstellen"));
    this.contentEl.createEl("p", { cls: "rm-muted", text: tx("Erstellt eine vollständige Kopie von „") + this.file.basename + tx("“ (Teile, Zutaten, Schritte, Fotos). Danach kannst du die Variante im Editor ändern; sie bleibt mit dem Original verknüpft.") });
    let title = this.file.basename + tx(" (Variante)"), open = true;
    new Setting(this.contentEl).setName(tx("Name der Variante")).addText((t) => { t.setValue(title); t.inputEl.addClass("rm-w100"); t.onChange((v) => (title = v)); setTimeout(() => { t.inputEl.focus(); t.inputEl.select(); }, 50); });
    new Setting(this.contentEl).setName(tx("Danach im Editor öffnen")).addToggle((t) => t.setValue(open).onChange((v) => (open = v)));
    new Setting(this.contentEl).addButton((b) => b.setButtonText(tx("Variante anlegen")).setCta().onClick(async () => {
      try {
        const nf = await this.plugin.createVariant(this.file, title);
        this.close();
        new Notice(tx("Variante „") + nf.basename + tx("“ angelegt"));
        if (open) this.plugin.openEditor(nf);
      } catch (e) { new Notice(tx("Fehler: ") + e.message); }
    }));
  }
}

class ExportModal extends Modal {
  constructor(app, plugin, preselected) { super(app); this.plugin = plugin; this.pre = new Set((preselected || []).map((f) => f.path)); }
  onOpen() {
    this.modalEl.addClass("rm-modal-wide");
    this.titleEl.setText(tx("Rezepte exportieren"));
    const files = this.plugin.recipeFiles().sort((a, b) => a.path.localeCompare(b.path, LANG));
    this.sel = new Set(this.pre);
    const c = this.contentEl;
    const bar = c.createDiv("rm-export-bar");
    const search = bar.createEl("input", { cls: "rm-input", type: "search", placeholder: tx("Rezepte filtern …") });
    const all = bar.createEl("button", { text: tx("Alle") });
    const none = bar.createEl("button", { text: tx("Keine") });
    const list = c.createDiv("rm-export-list");
    const count = c.createDiv({ cls: "rm-muted rm-export-count" });
    const cats = {};
    files.forEach((f) => { const cat = f.parent ? f.parent.name : ""; (cats[cat] = cats[cat] || []).push(f); });
    const boxes = [];
    const upd = () => count.setText(this.sel.size + tx(" von ") + files.length + tx(" Rezepten ausgewählt"));
    Object.keys(cats).sort().forEach((cat) => {
      const grp = list.createDiv("rm-export-group");
      const head = grp.createEl("label", { cls: "rm-export-cat" });
      const gcb = head.createEl("input", { type: "checkbox" });
      head.createSpan({ text: cat + " (" + cats[cat].length + ")" });
      const rows = [];
      cats[cat].forEach((f) => {
        const row = grp.createEl("label", { cls: "rm-export-row" });
        const cb = row.createEl("input", { type: "checkbox" });
        cb.checked = this.sel.has(f.path);
        row.createSpan({ text: f.basename });
        cb.onchange = () => { cb.checked ? this.sel.add(f.path) : this.sel.delete(f.path); upd(); };
        rows.push({ cb, row, f });
        boxes.push({ cb, row, f });
      });
      gcb.onchange = () => { rows.forEach((r) => { if (!r.row.hasClass("rm-hidden")) { r.cb.checked = gcb.checked; gcb.checked ? this.sel.add(r.f.path) : this.sel.delete(r.f.path); } }); upd(); };
    });
    search.oninput = () => { const q = search.value.toLowerCase(); boxes.forEach((b) => b.row.toggleClass("rm-hidden", !!q && !b.f.basename.toLowerCase().includes(q))); };
    all.onclick = () => { boxes.forEach((b) => { if (!b.row.hasClass("rm-hidden")) { b.cb.checked = true; this.sel.add(b.f.path); } }); upd(); };
    none.onclick = () => { boxes.forEach((b) => { b.cb.checked = false; }); this.sel.clear(); upd(); };
    upd();
    const opts = { ingredients: true, allIngredients: false, images: true, format: "bundle" };
    let name = "recipe-export-" + new Date().toISOString().slice(0, 10);
    new Setting(c).setName(tx("Format")).setDesc(tx("Plugin-Datei zum Wiederimportieren oder Excel-Mappe mit Formeln (Faktor, Zielwert, Kosten)."))
      .addDropdown((d) => d.addOption("bundle", tx("Plugin-Datei (.rmbundle.json)")).addOption("xlsx", tx("Excel (.xlsx) mit Formeln")).setValue("bundle").onChange((v) => (opts.format = v)));
    new Setting(c).setName(tx("Verwendete Rohstoffe mitnehmen")).setDesc(tx("Preise, Lieferanten, Verpackung der in den Rezepten genutzten Rohstoffe.")).addToggle((t) => t.setValue(true).onChange((v) => (opts.ingredients = v)));
    new Setting(c).setName(tx("Alle Rohstoffe mitnehmen")).addToggle((t) => t.setValue(false).onChange((v) => (opts.allIngredients = v)));
    new Setting(c).setName(tx("Bilder mitnehmen")).setDesc(tx("Endergebnis- und Schrittfotos (werden in die Datei eingebettet).")).addToggle((t) => t.setValue(true).onChange((v) => (opts.images = v)));
    new Setting(c).setName(tx("Dateiname")).addText((t) => { t.setValue(name); t.onChange((v) => (name = v)); });
    const run = async (mode) => {
      const chosen = files.filter((f) => this.sel.has(f.path));
      if (!chosen.length) return new Notice(tx("Bitte mindestens ein Rezept auswählen."));
      const n = new Notice(tx("Export läuft …"), 0);
      try {
        if (opts.format === "xlsx") {
          const bytes = await this.plugin.exportXlsx(chosen);
          const xname = safeName(name || "rezeptmappe") + ".xlsx";
          if (mode === "vault") {
            const dir = normalizePath(this.plugin.settings.recipeFolder + "/Export");
            await this.plugin.ensureFolder(dir);
            let p = normalizePath(dir + "/" + xname);
            if (this.app.vault.getAbstractFileByPath(p)) p = normalizePath(dir + "/" + Date.now().toString(36) + "-" + xname);
            await this.app.vault.createBinary(p, bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength));
            new Notice(tx("Gespeichert: ") + p);
          } else if (!downloadText(xname, bytes, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")) new Notice(tx("Download nicht möglich – bitte „Im Vault speichern“ nutzen."));
          else new Notice(tx("Export heruntergeladen: ") + xname);
          new Notice(chosen.length + tx(" Rezepte als Excel exportiert"));
          this.close(); n.hide(); return;
        }
        const bundle = await this.plugin.buildBundle(chosen, opts);
        const json = JSON.stringify(bundle);
        const fname = safeName(name || "recipe-export") + ".rmbundle.json";
        if (mode === "vault") {
          const dir = normalizePath(this.plugin.settings.recipeFolder + "/Export");
          await this.plugin.ensureFolder(dir);
          let p = normalizePath(dir + "/" + fname);
          if (this.app.vault.getAbstractFileByPath(p)) p = normalizePath(dir + "/" + Date.now().toString(36) + "-" + fname);
          await this.app.vault.create(p, json);
          new Notice(tx("Gespeichert: ") + p);
        } else if (!downloadText(fname, json)) {
          new Notice(tx("Download nicht möglich – bitte „Im Vault speichern“ nutzen."));
        } else new Notice(tx("Export heruntergeladen: ") + fname);
        new Notice(bundle.recipes.length + tx(" Rezepte, ") + bundle.ingredients.length + tx(" Rohstoffe, ") + bundle.images.length + tx(" Bilder exportiert"));
        this.close();
      } catch (e) { new Notice(tx("Export fehlgeschlagen: ") + e.message); }
      n.hide();
    };
    const row = c.createDiv("rm-modal-actions");
    const mobile = Platform.isMobile;
    row.createEl("button", { cls: mobile ? "mod-cta" : "", text: tx("Im Vault speichern") }).onclick = () => run("vault");
    const dl = row.createEl("button", { cls: mobile ? "" : "mod-cta", text: tx("Als Datei herunterladen") });
    dl.onclick = () => run("download");
  }
}

class ImportModal extends Modal {
  constructor(app, plugin) { super(app); this.plugin = plugin; this.bundle = null; }
  onOpen() {
    this.modalEl.addClass("rm-modal-wide");
    this.titleEl.setText(tx("Rezepte importieren"));
    this.draw();
  }
  draw() {
    const c = this.contentEl;
    c.empty();
    if (!this.bundle) {
      c.createEl("p", { cls: "rm-muted", text: tx("Wähle eine Export-Datei (.rmbundle.json) von deinem Rechner oder aus dem Vault.") });
      const inp = c.createEl("input", { type: "file", attr: { accept: ".json,application/json" } });
      inp.onchange = async () => {
        const f = inp.files && inp.files[0];
        if (!f) return;
        this.load(await f.text());
      };
      const vaultFiles = this.plugin.filesIn([normalizePath(this.plugin.settings.recipeFolder + "/Export")], "json").filter((f) => f.name.endsWith(".rmbundle.json"));
      if (vaultFiles.length) {
        c.createEl("h4", { text: tx("Export-Dateien im Vault") });
        vaultFiles.forEach((f) => {
          const b = c.createEl("button", { cls: "rm-btn", text: f.path });
          b.addClass("rm-block-btn");
          b.onclick = async () => this.load(await this.app.vault.read(f));
        });
      }
      return;
    }
    const b = this.bundle;
    c.createEl("p", { text: b.recipes.length + tx(" Rezepte, ") + (b.ingredients || []).length + tx(" Rohstoffe, ") + (b.images || []).length + tx(" Bilder in der Datei.") });
    const bar = c.createDiv("rm-export-bar");
    const all = bar.createEl("button", { text: tx("Alle") });
    const none = bar.createEl("button", { text: tx("Keine") });
    const list = c.createDiv("rm-export-list");
    this.sel = new Set(b.recipes.map((_, i) => i));
    const cbs = [];
    b.recipes.forEach((r, i) => {
      const row = list.createEl("label", { cls: "rm-export-row" });
      const cb = row.createEl("input", { type: "checkbox" });
      cb.checked = true;
      row.createSpan({ text: r.name + "  ·  " + r.category });
      const exists = this.app.vault.getAbstractFileByPath(normalizePath(this.plugin.categoryFolder(r.category, r.subcategory) + "/" + safeName(r.name) + ".md"));
      if (exists) row.createSpan({ cls: "rm-chip", text: "existiert" });
      cb.onchange = () => (cb.checked ? this.sel.add(i) : this.sel.delete(i));
      cbs.push(cb);
    });
    all.onclick = () => cbs.forEach((cb, i) => { cb.checked = true; this.sel.add(i); });
    none.onclick = () => cbs.forEach((cb) => { cb.checked = false; this.sel.clear(); });
    const o = { ingredients: (b.ingredients || []).length > 0, images: (b.images || []).length > 0, mode: "copy" };
    new Setting(c).setName(tx("Rohstoffe importieren")).setDesc(tx("Vorhandene Rohstoffe bleiben unverändert (außer bei „überschreiben“).")).addToggle((t) => t.setValue(o.ingredients).onChange((v) => (o.ingredients = v)));
    new Setting(c).setName(tx("Bilder importieren")).addToggle((t) => t.setValue(o.images).onChange((v) => (o.images = v)));
    new Setting(c).setName(tx("Wenn ein Rezept schon existiert")).addDropdown((d) => d.addOption("copy", tx("Als Kopie anlegen")).addOption("skip", tx("Überspringen")).addOption("overwrite", tx("Überschreiben")).setValue("copy").onChange((v) => (o.mode = v)));
    const row = c.createDiv("rm-modal-actions");
    row.createEl("button", { text: tx("Andere Datei") }).onclick = () => { this.bundle = null; this.draw(); };
    row.createEl("button", { cls: "mod-cta", text: tx("Importieren") }).onclick = async () => {
      if (!this.sel.size) return new Notice(tx("Keine Rezepte ausgewählt."));
      try {
        const res = await this.plugin.importBundle(b, { ...o, recipes: Array.from(this.sel) });
        new Notice(tx("Import: ") + res.recipes + tx(" Rezepte, ") + res.ingredients + tx(" Rohstoffe, ") + res.images + tx(" Bilder neu; ") + res.overwritten + tx(" überschrieben, ") + res.skipped + tx(" übersprungen"));
        this.close();
      } catch (e) { new Notice(tx("Import fehlgeschlagen: ") + e.message); }
    };
  }
  load(text) {
    try {
      const j = JSON.parse(text);
      if (j.format !== "recipe-manager-bundle" || !Array.isArray(j.recipes)) throw new Error(tx("Keine Recipe-Atelier-Exportdatei"));
      this.bundle = j;
      this.draw();
    } catch (e) { new Notice(tx("Datei nicht lesbar: ") + e.message); }
  }
}

class NewRecipeModal extends Modal {
  constructor(app, plugin) { super(app); this.plugin = plugin; }
  onOpen() {
    this.titleEl.setText(tx("Neues Rezept"));
    let title = "", cat = this.plugin.areaNames()[0] || tx("Backen"), sub = "";
    new Setting(this.contentEl).setName(tx("Titel")).addText((t) => { t.setPlaceholder(tx("z. B. Roggenbrot")); t.onChange((v) => (title = v)); setTimeout(() => t.inputEl.focus(), 50); });
    const subHolder = this.contentEl.createDiv();
    const drawSub = () => {
      subHolder.empty();
      const subs = this.plugin.subsOf(cat);
      sub = "";
      if (!subs.length) return;
      new Setting(subHolder).setName(tx("Unterbereich")).addDropdown((d) => {
        d.addOption("", "—"); subs.forEach((x) => d.addOption(x, x));
        d.setValue(""); d.onChange((v) => (sub = v));
      });
    };
    new Setting(this.contentEl).setName(tx("Bereich")).addDropdown((d) => {
      this.plugin.areaNames().forEach((c) => d.addOption(c, c));
      d.setValue(cat); d.onChange((v) => { cat = v; drawSub(); });
    });
    this.contentEl.appendChild(subHolder);
    drawSub();
    const go = async () => {
      const f = await this.plugin.createRecipe(title || tx("Neues Rezept"), cat, sub);
      this.close();
      this.plugin.openEditor(f);
    };
    new Setting(this.contentEl).addButton((b) => b.setButtonText(tx("Anlegen")).setCta().onClick(go));
  }
}

function recipeCount(n) { return n === 1 ? tx("1 Rezept") : n + tx(" Rezepte"); }
function usedIn(n) { return n === 1 ? tx("Verwendet in 1 Rezept") : tx("Verwendet in ") + n + tx(" Rezepten"); }
function usageAmount(plugin, u) {
  const parts = [];
  if (u.grams > 0) parts.push(plugin.weightText(u.grams));
  u.amounts.forEach((a) => parts.push(a));
  return parts.join(" + ");
}
function renderUsageList(el, plugin, uses, onNavigate) {
  const list = el.createDiv("rm-usage-list");
  uses.slice().sort((a, b) => a.title.localeCompare(b.title, LANG)).forEach((u) => {
    const row = list.createDiv("rm-usage-row");
    const a = row.createEl("a", { cls: "rm-usage-title", text: u.title, href: "#" });
    a.onclick = (ev) => { ev.preventDefault(); if (onNavigate) onNavigate(); plugin.openNote(u.file); };
    if (u.category) row.createSpan({ cls: "rm-chip", text: u.category });
    row.createSpan({ cls: "rm-muted rm-usage-part", text: Array.from(new Set(u.parts)).join(", ") });
    row.createSpan({ cls: "rm-num rm-usage-amount", text: usageAmount(plugin, u) });
    const ed = row.createEl("button", { cls: "rm-icon-btn", attr: { "aria-label": tx("Bearbeiten") } });
    setIcon(ed, "pencil");
    ed.onclick = () => { if (onNavigate) onNavigate(); plugin.openEditor(u.file); };
  });
}

class UsageModal extends Modal {
  constructor(app, plugin, name, uses) { super(app); this.plugin = plugin; this.name = name; this.uses = uses; }
  onOpen() {
    this.modalEl.addClass("rm-modal-wide");
    this.titleEl.setText(tx("Verwendung: ") + this.name);
    const c = this.contentEl;
    if (!this.uses.length) { c.createEl("p", { cls: "rm-muted", text: tx("Keine Rezepte verwenden diesen Rohstoff.") }); return; }
    const total = this.uses.reduce((s, u) => s + u.grams, 0);
    c.createEl("p", { text: usedIn(this.uses.length) + (total > 0 ? " · " + tx("Gesamt in allen Rezepten: ") + this.plugin.weightText(total) : "") });
    renderUsageList(c, this.plugin, this.uses, () => this.close());
  }
}

class IngredientModal extends Modal {
  constructor(app, plugin, existing) { super(app); this.plugin = plugin; this.ex = existing; }
  onOpen() {
    const e = this.ex;
    this.titleEl.setText(e ? tx("Rohstoff bearbeiten") : tx("Neuer Rohstoff"));
    const v = {
      name: e ? e.name : "", kategorie: e ? e.kategorie : "", lieferant: e ? e.lieferant : "", url: e ? e.url : "",
      verpackung: e ? e.verpackung : "", gewicht: e ? e.gewicht : 0, einheit: e ? e.einheit : "kg",
      stueck: e ? e.stueck : 0, stueckNote: e ? e.stueckNote || "" : "", altName: e ? e.altName || "" : "", altFaktor: e ? e.altFaktor || 0 : 0, preis: e ? e.preis : 0, artikel: e ? e.artikel : "", allergene: e ? e.allergene : "", notiz: e ? e.notiz : "",
    };
    const c = this.contentEl;
    const txt = (name, key, ph, desc) => new Setting(c).setName(name).setDesc(desc || "").addText((t) => { t.setPlaceholder(ph || "").setValue(String(v[key] || "")); t.onChange((x) => (v[key] = x)); });
    new Setting(c).setName(tx("Nr.")).setDesc(tx("Feste Rohstoffnummer – wird automatisch vergeben und kann nicht geändert werden"))
      .addText((t) => { t.setValue(e && e.id ? String(e.id).padStart(4, "0") : tx("wird beim Speichern vergeben")); t.inputEl.disabled = true; t.inputEl.addClass("rm-w140"); });
    txt("Name", "name", tx("z. B. Weizenmehl W700"));
    txt(tx("Kategorie"), "kategorie", tx("Mehl, Milchprodukte, Gewürze …"));
    txt(tx("Lieferant"), "lieferant", tx("Name des Lieferanten"));
    txt(tx("Lieferanten-Homepage"), "url", "https://…");
    const dlId = "rm-pack-" + uid();
    const packDl = c.createEl("datalist", { attr: { id: dlId } });
    const packOpts = packagingChoices();
    this.plugin.ingredients().forEach((i) => { if (i.verpackung && !packOpts.includes(i.verpackung)) packOpts.push(i.verpackung); });
    packOpts.sort((x, y) => x.localeCompare(y, LANG, { sensitivity: "base" }));
    packOpts.forEach((o) => packDl.createEl("option", { value: o }));
    new Setting(c).setName(tx("Verpackungseinheit")).setDesc(tx("Auswählen oder eigenen Text eingeben")).addText((t) => {
      t.setPlaceholder(tx("Sack, Karton, Eimer, Packung …")).setValue(String(v.verpackung || ""));
      t.inputEl.setAttribute("list", dlId);
      t.onChange((x) => (v.verpackung = x));
    });
    new Setting(c).setName(tx("Verpackungsgewicht / -inhalt")).addText((t) => { t.setPlaceholder("25").setValue(v.gewicht ? String(v.gewicht).replace(".", ",") : ""); t.inputEl.addClass("rm-w90"); t.onChange((x) => (v.gewicht = parseNum(x))); })
      .addDropdown((d) => { packUnits().forEach((u) => d.addOption(u, u)); d.setValue(v.einheit); d.onChange((x) => (v.einheit = x)); });
    new Setting(c).setName(tx("Preis pro Verpackung")).setDesc(tx("in ") + this.plugin.settings.currency).addText((t) => { t.setPlaceholder("0,00").setValue(v.preis ? String(v.preis).replace(".", ",") : ""); t.inputEl.addClass("rm-w90"); t.onChange((x) => (v.preis = parseNum(x))); });
    new Setting(c).setName(tx("Gewicht pro Stück (g)")).setDesc(tx("Zum Umrechnen von Stück in Gramm, z. B. Ei ≈ 55 g. Nötig, wenn der Preis pro Stück gilt, das Rezept aber in kg/g rechnet."))
      .addText((t) => { t.setPlaceholder("55").setValue(v.stueck ? String(v.stueck).replace(".", ",") : ""); t.inputEl.addClass("rm-w90"); t.onChange((x) => (v.stueck = parseNum(x))); });
    new Setting(c).setName(tx("Hinweis zum Stückgewicht")).setDesc(tx("Wird bei „≈ n Stück“ angezeigt, z. B. Größe M (53 bis unter 63 g)."))
      .addText((t) => { t.setPlaceholder("Größe M").setValue(v.stueckNote || ""); t.onChange((x) => (v.stueckNote = x.trim())); });
    new Setting(c).setName(tx("Entspricht auch (anderer Rohstoff)")).setDesc(tx("Zeigt im Rezept die Menge in einem anderen Rohstoff, z. B. Hefe Frisch → Hefe Trocken."))
      .addText((t) => { t.setPlaceholder("Hefe Trocken").setValue(v.altName || ""); t.onChange((x) => (v.altName = x.trim())); });
    new Setting(c).setName(tx("Umrechnungsfaktor")).setDesc(tx("1 g dieses Rohstoffs entspricht … g des anderen, z. B. 0,333 (ein Drittel)."))
      .addText((t) => { t.setPlaceholder("0,333").setValue(v.altFaktor ? String(v.altFaktor).replace(".", ",") : ""); t.inputEl.addClass("rm-w90"); t.onChange((x) => (v.altFaktor = parseNum(x))); });
    txt(tx("Artikelnummer"), "artikel");
    txt(tx("Allergene"), "allergene", tx("z. B. Gluten, Milch, Ei"));
    txt(tx("Notiz"), "notiz");
    if (e) {
      const box = c.createDiv("rm-usage-box");
      box.createDiv({ cls: "rm-label", text: tx("Rezepte mit diesem Rohstoff") });
      const holder = box.createDiv({ cls: "rm-muted", text: "…" });
      this.plugin.usageIndex().then((idx) => {
        const uses = this.plugin.usageOf(idx, e);
        holder.empty();
        if (!uses.length) { holder.setText(tx("Nicht verwendet")); return; }
        holder.removeClass("rm-muted");
        holder.createDiv({ cls: "rm-strong", text: usedIn(uses.length) });
        renderUsageList(holder, this.plugin, uses, () => this.close());
      });
    }
    new Setting(c).addButton((b) => b.setButtonText(tx("Speichern")).setCta().onClick(async () => {
      try { await this.plugin.saveIngredient(this.ex, v); this.close(); } catch (err) { new Notice(err.message); }
    }));
  }
}

/* ------------------------------------------------------------------ */
/* Editor                                                              */
/* ------------------------------------------------------------------ */
class RecipeEditorView extends ItemView {
  constructor(leaf, plugin) {
    super(leaf);
    this.plugin = plugin;
    this.file = null;
    this.data = null;
    this.saveTimer = null;
    this.updaters = [];
    this.listId = "rm-ings-" + uid();
  }
  getViewType() { return VIEW_EDIT; }
  getDisplayText() { return this.data ? (this.data.title || tx("Rezept")) : tx("Rezept bearbeiten"); }
  getIcon() { return "chef-hat"; }
  getState() { return { file: this.file ? this.file.path : null }; }
  async setState(state, result) {
    if (state && state.file) {
      const f = this.app.vault.getAbstractFileByPath(state.file);
      if (f instanceof TFile) await this.load(f);
    }
    await super.setState(state, result);
  }
  async onClose() { await this.flush(); }

  async load(file) {
    this.file = file;
    this.data = await this.plugin.loadRecipe(file);
    this.ingList = this.plugin.ingredients();
    this.render();
  }

  /* --- Speichern --- */
  changed() { this.refresh(); this.scheduleSave(); }
  scheduleSave() {
    if (this.status) this.status.setText(tx("Ungespeichert …"));
    clearTimeout(this.saveTimer);
    this.saveTimer = setTimeout(() => this.flush(), 700);
  }
  async flush() {
    if (!this.saveTimer || !this.file) return;
    clearTimeout(this.saveTimer);
    this.saveTimer = null;
    try {
      await this.plugin.saveRecipe(this.file, this.data);
      if (this.status) this.status.setText(tx("Gespeichert ✓"));
      this.leaf.updateHeader && this.leaf.updateHeader();
    } catch (e) { new Notice(tx("Speichern fehlgeschlagen: ") + e.message); }
  }

  /** Zutatenname im geöffneten Rezept ersetzen (Rohstoff wurde umbenannt) */
  applyIngredientRename(key, newName, ingId) {
    if (!this.data) return false;
    let changed = false;
    this.data.parts.forEach((p) => p.ingredients.forEach((i) => {
      if (!i.refPart && ((ingId && i.ingId === ingId) || String(i.name || "").trim().toLowerCase() === key)) { i.name = newName; if (ingId) i.ingId = ingId; changed = true; }
    }));
    if (changed) { this.render(); this.scheduleSave(); }
    return changed;
  }
  refreshPrices() {
    if (!this.data) return;
    this.costIdx = this.plugin.settings.showCost ? this.plugin.costIndex() : new Map();
    this.ingList = this.plugin.ingredients();
    this.refresh();
  }
  refresh() {
    this.calc = calcRecipe(this.data);
    this.cost = recipeCost(this.data, this.calc, this.costIdx);
    this.updaters.forEach((fn) => fn(this.calc));
  }
  setVal(input, v) { if (activeDocument.activeElement !== input) input.value = v; }

  /* --- UI --- */
  render() {
    const el = this.contentEl;
    const scroll = el.scrollTop;
    el.empty();
    el.addClass("rm-editor");
    this.updaters = [];
    this.costIdx = this.plugin.settings.showCost ? this.plugin.costIndex() : new Map();
    const d = this.data;

    const dl = el.createEl("datalist", { attr: { id: this.listId } });
    this.ingList.forEach((i) => dl.createEl("option", { value: i.name }));

    /* Kopf */
    const bar = el.createDiv("rm-ed-bar");
    const back = bar.createEl("button", { cls: "rm-btn" });
    setIcon(back.createSpan(), "book-open");
    back.createSpan({ text: tx("Ansicht") });
    back.onclick = async () => { await this.flush(); this.plugin.openNote(this.file); };
    const vbtn = bar.createEl("button", { cls: "rm-btn" });
    setIcon(vbtn.createSpan(), "git-branch");
    vbtn.createSpan({ text: tx("Variante erstellen") });
    vbtn.onclick = async () => { await this.flush(); new VariantModal(this.app, this.plugin, this.file).open(); };
    const ebtn = bar.createEl("button", { cls: "rm-btn" });
    setIcon(ebtn.createSpan(), "upload");
    ebtn.createSpan({ text: tx("Exportieren") });
    ebtn.onclick = async () => { await this.flush(); new ExportModal(this.app, this.plugin, [this.file]).open(); };
    this.status = bar.createSpan({ cls: "rm-muted rm-status", text: tx("Gespeichert ✓") });

    if (d.variantOf) el.createDiv({ cls: "rm-hint", text: tx("Variante von: ") + d.variantOf.title });
    const title = el.createEl("input", { cls: "rm-title-input", type: "text", placeholder: tx("Rezepttitel") });
    title.value = d.title;
    title.oninput = () => { d.title = title.value; this.scheduleSave(); };
    title.onchange = async () => {
      await this.flush();
      const nn = safeName(d.title);
      if (nn && nn !== this.file.basename) {
        const np = normalizePath(this.file.parent.path + "/" + nn + ".md");
        const other = this.app.vault.getAbstractFileByPath(np);
        if (!other || other === this.file) await this.plugin.renameSafe(this.file, np);
        else new Notice(tx("Es gibt schon ein Rezept mit diesem Namen."));
      }
    };

    const row = el.createDiv("rm-row");
    const catF = this.field(row, tx("Bereich"));
    const cat = catF.createEl("select", { cls: "dropdown" });
    const cats = this.plugin.areaNames();
    if (d.category && !cats.includes(d.category)) cats.push(d.category);
    cats.forEach((c) => cat.createEl("option", { value: c, text: c }));
    cat.value = d.category;
    const subF = this.field(row, tx("Unterbereich"));
    const subSel = subF.createEl("select", { cls: "dropdown" });
    const fillSubs = () => {
      subSel.empty();
      const subs = this.plugin.subsOf(d.category).slice();
      if (d.subcategory && !subs.includes(d.subcategory)) subs.push(d.subcategory);
      subSel.createEl("option", { value: "", text: "—" });
      subs.forEach((x) => subSel.createEl("option", { value: x, text: x }));
      subSel.value = d.subcategory || "";
    };
    fillSubs();
    const moveNow = async () => { this.scheduleSave(); await this.flush(); await this.plugin.moveToCategoryFolder(this.file, d.category, d.subcategory); };
    cat.onchange = async () => { d.category = cat.value; d.subcategory = ""; fillSubs(); await moveNow(); };
    subSel.onchange = async () => { d.subcategory = subSel.value; await moveNow(); };
    const tagF = this.field(row, tx("Tags (Komma getrennt)"));
    const tagDl = tagF.createEl("datalist", { attr: { id: "rm-tags-" + this.listId } });
    this.plugin.allTags().forEach((t) => tagDl.createEl("option", { value: t }));
    const tags = tagF.createEl("input", { cls: "rm-input", type: "text", placeholder: tx("brot, sauerteig …"), attr: { list: "rm-tags-" + this.listId } });
    tags.value = (d.tags || []).join(", ");
    tags.oninput = () => { d.tags = tags.value.split(",").map((s) => s.trim().replace(/\s+/g, "-").replace(/^#/, "")).filter(Boolean); this.scheduleSave(); };

    /* Endfoto + Beschreibung */
    const top = el.createDiv("rm-top");
    const photoBox = top.createDiv("rm-photo-col");
    photoBox.createDiv({ cls: "rm-label", text: tx("Endergebnis (Foto)") });
    this.photoField(photoBox, () => d.photo, (p) => { d.photo = p; this.scheduleSave(); }, d.title);
    const descBox = top.createDiv("rm-desc-col");
    descBox.createDiv({ cls: "rm-label", text: tx("Beschreibung / Info") });
    const desc = descBox.createEl("textarea", { cls: "rm-textarea", attr: { rows: "5", placeholder: tx("Kurzbeschreibung, Herkunft, Hinweise …") } });
    desc.value = d.description || "";
    desc.oninput = () => { d.description = desc.value; this.scheduleSave(); };

    /* Teile */
    el.createEl("h2", { text: tx("Zutaten & Teile") });
    el.createDiv({ cls: "rm-hint", text: tx("Ein Rezept kann aus mehreren Teilen bestehen (z. B. Teig, Ziehfett, Füllung). Im Prozent-Modus wird die Menge aus dem Anteil berechnet; ändert man eine Menge, werden alle anderen proportional umgerechnet. Im Mengen-Modus gibst du Mengen ein und die Anteile werden berechnet.") });
    const gdl = el.createEl("datalist", { attr: { id: "rm-alt-" + this.listId } });
    Array.from(new Set(d.parts.map((x) => x.altGroup).filter(Boolean))).forEach((g) => gdl.createEl("option", { value: g }));
    const partsBox = el.createDiv("rm-parts");
    d.parts.forEach((p, i) => this.renderPart(partsBox, p, i));
    const addPart = el.createEl("button", { cls: "rm-btn" });
    setIcon(addPart.createSpan(), "plus");
    addPart.createSpan({ text: tx("Teil hinzufügen (z. B. Füllung)") });
    addPart.onclick = () => {
      const np = newPart(tx("Teil ") + (d.parts.length + 1), "amount");
      np.baseRef = "total";
      np.ingredients.push(newIng());
      d.parts.push(np);
      this.scheduleSave(); this.render();
    };

    /* Ausbeute */
    el.createEl("h2", { text: tx("Ausbeute & Stückberechnung") });
    this.renderYield(el);

    /* Parameter */
    el.createEl("h2", { text: tx("Backen / Herstellung – Parameter") });
    this.renderParams(el);

    /* PATT */
    el.createEl("h2", { text: tx("PATT-Programm (Gärunterbrechung)") });
    this.renderPatt(el);

    /* Schritte */
    el.createEl("h2", { text: tx("Herstellungsschritte") });
    this.renderSteps(el);

    /* Notizen */
    el.createEl("h2", { text: tx("Zusatzinfos / Notizen") });
    const notes = el.createEl("textarea", { cls: "rm-textarea", attr: { rows: "4", placeholder: tx("Tipps, Varianten, Lagerung, Allergene …") } });
    notes.value = d.notes || "";
    notes.oninput = () => { d.notes = notes.value; this.scheduleSave(); };

    /* Kosten */
    if (this.plugin.settings.showCost) {
      const cb = el.createDiv("rm-costbox");
      const l = cb.createDiv();
      this.costTxt = l.createDiv({ cls: "rm-cost-main" });
      this.costSub = l.createDiv({ cls: "rm-muted" });
      this.updaters.push(() => {
        if (this.cost == null) { this.costTxt.setText(tx("Keine Kosten berechenbar")); this.costSub.setText(tx("Lege Rohstoffe mit Preis an – Zutaten mit gleichem Namen werden automatisch zugeordnet.")); return; }
        this.costTxt.setText(tx("Materialkosten: ") + this.plugin.money(this.cost));
        const c = this.calc, y = d.yield, parts = [];
        if (c.pieces) parts.push(this.plugin.money(this.cost / c.pieces) + tx(" pro Stück"));
        if (y.mode === "portions" && y.portions) parts.push(this.plugin.money(this.cost / y.portions) + tx(" pro Portion"));
        if (c.total > 0) parts.push(this.plugin.money((this.cost / c.total) * 1000) + tx(" pro kg Gesamtgewicht"));
        this.costSub.setText(parts.join(" · "));
      });
    }

    this.refresh();
    el.scrollTop = scroll;
  }

  field(parent, label) {
    const f = parent.createDiv("rm-field");
    f.createDiv({ cls: "rm-label", text: label });
    return f;
  }

  photoField(parent, get, set, title) {
    const box = parent.createDiv("rm-photo");
    const draw = () => {
      box.empty();
      const src = this.plugin.imgSrc(get());
      if (src) {
        box.createEl("img").src = src;
        const rm = box.createEl("button", { cls: "rm-photo-rm rm-icon-btn", attr: { "aria-label": tx("Entfernen") } });
        setIcon(rm, "x");
        rm.onclick = (e) => { e.stopPropagation(); set(""); draw(); };
      } else {
        setIcon(box.createDiv("rm-photo-icon"), "image-plus");
        box.createDiv({ cls: "rm-muted", text: tx("Foto wählen oder hierher ziehen") });
      }
    };
    const apply = async (file) => { const p = file && (await this.plugin.storeImage(file, title)); if (p) { set(p); draw(); } };
    box.onclick = async () => { const p = await this.plugin.pickImage(title); if (p) { set(p); draw(); } };
    box.ondragover = (e) => { e.preventDefault(); box.addClass("is-over"); };
    box.ondragleave = () => box.removeClass("is-over");
    box.ondrop = (e) => {
      e.preventDefault(); box.removeClass("is-over");
      const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (f && f.type.startsWith("image/")) apply(f);
    };
    draw();
  }

  renderPart(parent, p, idx) {
    const d = this.data;
    const pct = p.mode === "percent";
    const card = parent.createDiv("rm-part");

    /* Kopfzeile */
    const head = card.createDiv("rm-part-head");
    const name = head.createEl("input", { cls: "rm-part-name", type: "text", placeholder: tx("Name des Teils") });
    name.value = p.name;
    name.oninput = () => { p.name = name.value; this.scheduleSave(); };
    const mode = head.createEl("select", { cls: "dropdown" });
    mode.createEl("option", { value: "percent", text: tx("Prozent-Modus (Anteil → Menge)") });
    mode.createEl("option", { value: "amount", text: tx("Mengen-Modus (Menge → Anteil)") });
    mode.value = p.mode;
    mode.onchange = () => { convertPartMode(d, p, mode.value, this.plugin.settings.weightUnit); this.scheduleSave(); this.render(); };
    const acts = head.createDiv("rm-part-actions");
    const mk = (icon, label, fn, dis) => {
      const b = acts.createEl("button", { cls: "rm-icon-btn", attr: { "aria-label": label } });
      setIcon(b, icon);
      if (dis) b.disabled = true;
      b.onclick = fn;
    };
    mk("arrow-up", tx("Nach oben"), () => { d.parts.splice(idx, 1); d.parts.splice(idx - 1, 0, p); this.scheduleSave(); this.render(); }, idx === 0);
    mk("arrow-down", tx("Nach unten"), () => { d.parts.splice(idx, 1); d.parts.splice(idx + 1, 0, p); this.scheduleSave(); this.render(); }, idx === d.parts.length - 1);
    mk("trash-2", tx("Teil löschen"), () => new ConfirmModal(this.app, tx("Teil löschen?"), tx("„") + p.name + tx("“ mit allen Zutaten entfernen?"), () => {
      d.parts.splice(idx, 1);
      d.parts.forEach((x) => { if (x.basePartId === p.id) { x.baseRef = "free"; x.basePartId = ""; } });
      this.scheduleSave(); this.render();
    }).open(), d.parts.length === 1);

    /* Bezug */
    const cfg = card.createDiv("rm-part-cfg");
    const bf = this.field(cfg, tx("Bezug (= 100 %)"));
    const bsel = bf.createEl("select", { cls: "dropdown" });
    const refs = pct
      ? [["ingredient", tx("Eine Zutat (z. B. Mehl)")], ["free", tx("Eigene Bezugsmenge")], ["part", tx("Summe eines anderen Teils")]]
      : [["total", tx("Gesamtgewicht dieses Teils")], ["ingredient", tx("Eine Zutat")], ["free", tx("Eigene Bezugsmenge")], ["part", tx("Summe eines anderen Teils")]];
    refs.forEach(([v, t]) => bsel.createEl("option", { value: v, text: t }));
    if (!refs.some(([v]) => v === p.baseRef)) p.baseRef = refs[0][0];
    bsel.value = p.baseRef;
    bsel.onchange = () => {
      p.baseRef = bsel.value;
      if (p.baseRef === "ingredient" && !p.ingredients.some((i) => i.base) && p.ingredients[0]) { p.ingredients[0].base = true; if (pct) p.ingredients[0].percent = 100; }
      if (p.baseRef === "part" && !p.basePartId) { const o = d.parts.find((x) => x.id !== p.id); p.basePartId = o ? o.id : ""; }
      this.scheduleSave(); this.render();
    };
    if (p.baseRef === "part") {
      const pf = this.field(cfg, tx("Teil"));
      const ps = pf.createEl("select", { cls: "dropdown" });
      d.parts.filter((x) => x.id !== p.id).forEach((x) => ps.createEl("option", { value: x.id, text: x.name }));
      ps.value = p.basePartId;
      ps.onchange = () => { p.basePartId = ps.value; this.changed(); };
    }
    if (p.baseRef === "free") {
      const ff = this.field(cfg, tx("Bezugsmenge ") + (pct ? "(" + (this.plugin.settings.weightUnit) + ")" : "(g)"));
      const fi = ff.createEl("input", { cls: "rm-input rm-input-sm", type: "text", attr: { inputmode: "decimal" } });
      const fac = pct ? this.plugin.weightFactor() : 1;
      fi.oninput = () => { p.baseAmount = parseNum(fi.value) * fac; this.changed(); };
      fi.onchange = () => { fi.value = fmt(p.baseAmount / fac, 3); };
      this.updaters.push(() => this.setVal(fi, fmt(p.baseAmount / fac, 3)));
    }
    const tf = this.field(cfg, tx("Summenzeile (Bezeichnung)"));
    const tl = tf.createEl("input", { cls: "rm-input", type: "text", placeholder: tx("z. B. Mischteig, Fülle") });
    tl.value = p.totalLabel || "";
    tl.oninput = () => { p.totalLabel = tl.value; this.scheduleSave(); };
    const tnf = this.field(cfg, tx("Bemerkung zur Summenzeile"));
    const tn = tnf.createEl("input", { cls: "rm-input", type: "text", placeholder: tx("z. B. 24 Stunden Quellzeit") });
    tn.value = p.totalNote || "";
    tn.oninput = () => { p.totalNote = tn.value; this.scheduleSave(); };
    const dsf = this.field(cfg, tx("Beschreibung unter der Tabelle (eine Zeile je Zeile)"));
    const dsi = dsf.createEl("textarea", { cls: "rm-input rm-desc-input", attr: { rows: "3", placeholder: tx("z. B. TA = 200 %") } });
    dsi.value = p.desc || "";
    dsi.oninput = () => { p.desc = dsi.value; this.scheduleSave(); };
    const af = this.field(cfg, tx("Alternative zu (Gruppe)"));
    const ai = af.createEl("input", { cls: "rm-input", type: "text", placeholder: tx("z. B. Füllung"), attr: { list: "rm-alt-" + this.listId } });
    ai.value = p.altGroup || "";
    ai.oninput = () => { p.altGroup = ai.value.trim(); this.scheduleSave(); };
    ai.onchange = () => this.render();
    if (!p.inTotal && d.yield.mode === "pieces") {
      const pf2 = this.field(cfg, tx("Menge pro Stück (g)"));
      const pp = pf2.createEl("input", { cls: "rm-input rm-input-sm", type: "text", attr: { inputmode: "decimal", placeholder: tx("z. B. 20") } });
      pp.value = p.perPiece ? fmt(p.perPiece, 2) : "";
      pp.oninput = () => { p.perPiece = parseNum(pp.value); this.changed(); };
      pp.onchange = () => this.render();
    }
    const of = cfg.createDiv("rm-checks");
    const c1 = of.createEl("label", { cls: "rm-check" });
    const cb1 = c1.createEl("input", { type: "checkbox" });
    cb1.checked = p.inTotal;
    c1.createSpan({ text: tx("In Gesamtgewicht einrechnen") });
    cb1.onchange = () => { p.inTotal = cb1.checked; this.scheduleSave(); this.render(); };
    const c3 = of.createEl("label", { cls: "rm-check", attr: { title: tx("Für Aufteilungen eines Gesamtrezepts (z. B. Sauerteig, Teig), damit die Kosten nicht doppelt zählen") } });
    const cb3 = c3.createEl("input", { type: "checkbox" });
    cb3.checked = !!p.noCost;
    c3.createSpan({ text: tx("Nicht in die Kosten einrechnen") });
    cb3.onchange = () => { p.noCost = cb3.checked; this.scheduleSave(); this.render(); };
    if (!pct) {
      const c2 = of.createEl("label", { cls: "rm-check" });
      const cb2 = c2.createEl("input", { type: "checkbox" });
      cb2.checked = !!p.showPercent;
      c2.createSpan({ text: tx("Anteil in Ansicht zeigen") });
      cb2.onchange = () => { p.showPercent = cb2.checked; this.scheduleSave(); };
    }

    /* Tabelle */
    const wrap = card.createDiv("rm-table-wrap");
    const t = wrap.createEl("table", { cls: "rm-table rm-edit-table" });
    const hr = t.createEl("thead").createEl("tr");
    const heads = [];
    heads.push(p.baseRef === "ingredient" ? tx("Basis") : "");
    heads.push(tx("Zutat"), tx("Notiz"), tx("Menge"), tx("Einheit"), tx("Anteil %"));
    if (this.plugin.settings.showCost) heads.push(tx("Kosten"));
    heads.push("", "");
    heads.forEach((h) => hr.createEl("th", { text: h }));
    const tb = t.createEl("tbody");

    p.ingredients.forEach((ing, i) => {
      const tr = tb.createEl("tr");
      if (p.baseRef !== "ingredient") tr.createEl("td", { cls: "rm-center" });
      if (p.baseRef === "ingredient") {
        const td = tr.createEl("td", { cls: "rm-center" });
        const rd = td.createEl("input", { type: "radio", attr: { name: "base-" + p.id } });
        rd.checked = !!ing.base;
        rd.onchange = () => {
          p.ingredients.forEach((x) => (x.base = false));
          ing.base = true;
          if (pct) ing.percent = 100;
          this.changed();
        };
      }
      const nameTd = tr.createEl("td", { cls: "rm-name-cell" });
      if (!this.openLinks) this.openLinks = new Set();
      const linkOpen = !!ing.refPart && this.openLinks.has(ing.id);
      let panel = null;
        const nameIn = nameTd.createEl("input", { cls: "rm-input", type: "text", placeholder: tx("Zutat"), attr: { list: this.listId } });
        nameIn.value = ing.name;
        nameIn.oninput = () => {
          ing.name = nameIn.value;
          const hit = this.ingList.find((x) => x.name.trim().toLowerCase() === ing.name.trim().toLowerCase());
          ing.ingId = hit && hit.id ? hit.id : 0;
          this.changed();
        };
      if (ing.refPart) {
        /* Verknüpfung: kompakte Zusammenfassung, Details klappen unter der Zeile auf */
        const srcPart = ing.refPart === "__total__" ? null : d.parts.find((x) => x.id === ing.refPart);
        const nameOf = (pp, id) => (id === "__base__" ? tx("Basis (100 %) des Teils") : id ? ((pp && pp.ingredients.find((x) => x.id === id)) || {}).name || "?" : "");
        let sum = (srcPart ? srcPart.name : tx("Rezeptgewicht")) + (ing.refIng ? " · " + nameOf(srcPart, ing.refIng) : "");
        if (ing.refMinus) sum += " − " + nameOf(srcPart, ing.refMinus);
        (ing.refTerms || []).forEach((t) => { const tp0 = t.part === "__total__" ? null : d.parts.find((x) => x.id === t.part); sum += (t.s < 0 ? " − " : " + ") + (tp0 ? tp0.name : tx("Rezeptgewicht")) + (t.ing ? " · " + nameOf(tp0, t.ing) : ""); });
        if (ing.refPct > 0 && ing.refPct !== 100) sum += " × " + fmt(ing.refPct, 2) + " %";
        const chip = nameTd.createEl("button", { cls: "rm-link-chip" + (linkOpen ? " is-open" : ""), attr: { "aria-label": tx("Verknüpfung bearbeiten") } });
        setIcon(chip.createSpan({ cls: "rm-link-chip-icon" }), "link");
        chip.createSpan({ cls: "rm-link-chip-text", text: sum });
        setIcon(chip.createSpan({ cls: "rm-link-chip-chev" }), linkOpen ? "chevron-up" : "chevron-down");
        chip.onclick = () => { if (this.openLinks.has(ing.id)) this.openLinks.delete(ing.id); else this.openLinks.add(ing.id); this.render(); };
        if (linkOpen) {
          panel = activeDocument.createElement("div");
          panel.className = "rm-link-panel";

        const ps = panel.createEl("select", { cls: "dropdown rm-input" });
        d.parts.forEach((x) => ps.createEl("option", { value: x.id, text: "⛓ " + x.name + (x.id === p.id ? " (" + tx("diese Teile, Zeilen darüber") + ")" : "") }));
        ps.createEl("option", { value: "__total__", text: "⛓ " + tx("Rezeptgewicht (gesamt, ohne diesen Teil)") });
        ps.value = ing.refPart;
        ps.onchange = () => { ing.refPart = ps.value; ing.refMinus = ""; ing.refIng = ""; ing.refTerms = []; const o = d.parts.find((x) => x.id === ps.value); if (o) ing.name = o.name; this.render(); this.scheduleSave(); };
        const opt = panel.createDiv("rm-link-opts");
        const pctIn = opt.createEl("input", { cls: "rm-input rm-w60", type: "text", attr: { inputmode: "decimal", title: tx("Anteil der Summe in %") } });
        pctIn.value = ing.refPct > 0 && ing.refPct !== 100 ? fmt(ing.refPct, 3) : "";
        pctIn.placeholder = "100";
        opt.createSpan({ cls: "rm-muted", text: tx("% der Summe") });
        pctIn.oninput = () => { ing.refPct = parseNum(pctIn.value) || 100; this.changed(); };
        const tgt = d.parts.find((x) => x.id === ing.refPart);
        if (tgt && tgt.ingredients.length) {
          const ms = opt.createEl("select", { cls: "dropdown rm-link-minus", attr: { title: tx("Eine Zutat dieses Teils von der Summe abziehen") } });
          ms.createEl("option", { value: "", text: tx("− nichts abziehen") });
          tgt.ingredients.forEach((x) => { if (x.id !== ing.id) ms.createEl("option", { value: x.id, text: "− " + (x.name || "?") }); });
          ms.value = ing.refMinus || "";
          ms.onchange = () => { ing.refMinus = ms.value; this.changed(); };
        }
        if (tgt && ing.refPart !== "__total__" && tgt.ingredients.length) {
          const is = opt.createEl("select", { cls: "dropdown rm-link-minus", attr: { title: tx("Statt der Summe nur eine Zutat dieses Teils verwenden") } });
          is.createEl("option", { value: "", text: tx("Summe des Teils") });
          if (tgt.mode === "percent") is.createEl("option", { value: "__base__", text: tx("Basis (100 %) des Teils") });
          tgt.ingredients.forEach((x) => { if (x.id !== ing.id) is.createEl("option", { value: x.id, text: x.name || "?" }); });
          is.value = ing.refIng || "";
          is.onchange = () => { ing.refIng = is.value; this.changed(); this.render(); };
        }
        /* weitere Glieder (+/−) */
        ing.refTerms = ing.refTerms || [];
        ing.refTerms.forEach((t, ti) => {
          const trow = panel.createDiv("rm-link-opts");
          const sg = trow.createEl("select", { cls: "dropdown rm-w60" });
          sg.createEl("option", { value: "1", text: "+" }); sg.createEl("option", { value: "-1", text: "−" });
          sg.value = t.s < 0 ? "-1" : "1";
          sg.onchange = () => { t.s = Number(sg.value); this.changed(); };
          const tp = trow.createEl("select", { cls: "dropdown rm-link-minus" });
          d.parts.forEach((x) => tp.createEl("option", { value: x.id, text: x.name + (x.id === p.id ? " (" + tx("diese Teile, Zeilen darüber") + ")" : "") }));
          tp.createEl("option", { value: "__total__", text: tx("Rezeptgewicht (gesamt, ohne diesen Teil)") });
          tp.value = t.part;
          tp.onchange = () => { t.part = tp.value; t.ing = ""; this.changed(); this.render(); };
          const tq = d.parts.find((x) => x.id === t.part);
          if (tq && t.part !== "__total__") {
            const ti2 = trow.createEl("select", { cls: "dropdown rm-link-minus" });
            ti2.createEl("option", { value: "", text: tx("Summe des Teils") });
            if (tq.mode === "percent") ti2.createEl("option", { value: "__base__", text: tx("Basis (100 %) des Teils") });
            tq.ingredients.forEach((x) => { if (x.id !== ing.id) ti2.createEl("option", { value: x.id, text: x.name || "?" }); });
            ti2.value = t.ing || "";
            ti2.onchange = () => { t.ing = ti2.value; this.changed(); };
          }
          const rm = trow.createEl("button", { cls: "rm-icon-btn", attr: { "aria-label": tx("Glied entfernen") } });
          setIcon(rm, "x");
          rm.onclick = () => { ing.refTerms.splice(ti, 1); this.scheduleSave(); this.render(); };
        });
        const addT = opt.createEl("button", { cls: "rm-icon-btn", attr: { "aria-label": tx("Weiteres Glied (+/−) hinzufügen") } });
        setIcon(addT, "plus");
        addT.onclick = () => {
          const o2 = d.parts.find((x) => x.id !== p.id);
          if (!o2) return;
          ing.refTerms.push({ s: 1, part: o2.id, ing: "" });
          this.scheduleSave(); this.render();
        };

        }
      }
      const locked = !!ing.refPart || (p.perPiece > 0 && !p.inTotal && d.yield.mode === "pieces" && d.yield.pieceWeight > 0);
      const noteIn = tr.createEl("td").createEl("input", { cls: "rm-input", type: "text", placeholder: tx("z. B. 5 Stück") });
      noteIn.value = ing.note || "";
      noteIn.oninput = () => { ing.note = noteIn.value; this.scheduleSave(); };

      const fac = pct ? this.plugin.weightFactor() : 1;
      const amtIn = tr.createEl("td").createEl("input", { cls: "rm-input rm-num-input", type: "text", attr: { inputmode: "decimal" } });
      amtIn.oninput = () => {
        const v = parseNum(amtIn.value);
        setIngAmount(d, p, ing, pct ? v * fac : v);
        this.changed();
      };
      amtIn.readOnly = locked;
      if (locked) amtIn.addClass("rm-locked");
      amtIn.onchange = () => { amtIn.value = ""; this.refresh(); };

      let unitSel = null;
      if (pct) tr.createEl("td", { cls: "rm-muted", text: this.plugin.settings.weightUnit });
      if (!pct) {
        unitSel = tr.createEl("td").createEl("select", { cls: "dropdown rm-unit" });
        const us = unitChoices();
        if (ing.unit && !us.includes(ing.unit)) us.push(ing.unit);
        us.forEach((u) => unitSel.createEl("option", { value: u, text: u }));
        unitSel.value = ing.unit || "g";
        unitSel.onchange = () => { ing.unit = unitSel.value; this.changed(); };
      }

      const pctIn = tr.createEl("td").createEl("input", { cls: "rm-input rm-num-input", type: "text", attr: { inputmode: "decimal" } });
      pctIn.oninput = () => { setIngPercent(d, p, ing, parseNum(pctIn.value)); this.changed(); };
      pctIn.readOnly = !!ing.refPart;
      pctIn.onchange = () => { pctIn.value = ""; this.refresh(); };

      let costTd = null;
      if (this.plugin.settings.showCost) costTd = tr.createEl("td", { cls: "rm-num rm-muted" });

      const lk = tr.createEl("td").createEl("button", { cls: "rm-icon-btn", attr: { "aria-label": ing.refPart ? tx("Verknüpfung lösen") : tx("Mit Summe eines anderen Teils verknüpfen (z. B. Poolish)") } });
      setIcon(lk, ing.refPart ? "unlink" : "link");
      lk.onclick = () => {
        if (ing.refPart) { ing.refPart = ""; ing.refPct = 100; ing.refMinus = ""; ing.refIng = ""; ing.refTerms = []; }
        else {
          const o = d.parts.find((x) => x.id !== p.id);
          if (!o) return new Notice(tx("Es gibt keinen anderen Teil zum Verknüpfen."));
          ing.refPart = o.id; ing.name = o.name; ing.refPct = 100; ing.refMinus = ""; ing.refIng = ""; ing.refTerms = [];
        }
        this.scheduleSave(); this.render();
      };
      const del = tr.createEl("td").createEl("button", { cls: "rm-icon-btn", attr: { "aria-label": tx("Zutat entfernen") } });
      setIcon(del, "x");
      del.onclick = () => { p.ingredients.splice(i, 1); this.scheduleSave(); this.render(); };

      this.updaters.push((c) => {
        const row = c.parts[p.id] && c.parts[p.id].rows[i];
        if (!row) return;
        this.setVal(amtIn, pct ? this.plugin.weightInput(row.grams) : fmt(row.amount, 3));
        this.setVal(pctIn, row.percent == null ? "" : fmt(row.percent, 2));
        if (costTd) {
          const miss = costMissingConversion(row, this.costIdx);
          costTd.setText(row.cost != null ? this.plugin.money(row.cost) : miss ? "⚠" : "");
          if (miss) costTd.setAttr("title", tx("Preis vorhanden, aber nicht umrechenbar – beim Rohstoff „Gewicht pro Stück“ bzw. die passende Einheit eintragen"));
          else costTd.removeAttribute("title");
        }
      });
      if (panel) {
        const ptr = tb.createEl("tr", { cls: "rm-link-row" });
        ptr.createEl("td", { attr: { colspan: String(heads.length) } }).appendChild(panel);
      }
    });

    /* Fuß */
    const addRow = card.createDiv("rm-part-foot");
    const addBtn = addRow.createEl("button", { cls: "rm-btn rm-btn-sm" });
    setIcon(addBtn.createSpan(), "plus");
    addBtn.createSpan({ text: tx("Zutat") });
    addBtn.onclick = () => { p.ingredients.push(newIng({ unit: pct ? "g" : "g" })); this.scheduleSave(); this.render(); };
    const tot = addRow.createDiv("rm-part-total");
    const totLabel = tot.createSpan({ cls: "rm-muted" });
    const totVal = tot.createSpan({ cls: "rm-strong" });
    this.updaters.push((c) => {
      const pc = c.parts[p.id];
      totLabel.setText((p.totalLabel || tx("Summe")) + ":");
      totVal.setText(this.plugin.weightText(pc.total));
    });
  }

  renderYield(el) {
    const d = this.data, y = d.yield;
    const box = el.createDiv("rm-yield");

    const r1 = box.createDiv("rm-row");
    const lf = this.field(r1, tx("Bezeichnung des Gesamtgewichts"));
    const lbl = lf.createEl("input", { cls: "rm-input", type: "text", placeholder: tx("z. B. Blätterteig, Rezeptgewicht") });
    lbl.value = d.totalLabel || "";
    lbl.oninput = () => { d.totalLabel = lbl.value; this.scheduleSave(); };

    const tf = this.field(r1, tx("Gesamtgewicht (") + this.plugin.settings.weightUnit + tx(") – änderbar, skaliert alle Mengen"));
    const tin = tf.createEl("input", { cls: "rm-input", type: "text", attr: { inputmode: "decimal" } });
    tin.oninput = () => { setTotalWeight(d, parseNum(tin.value) * this.plugin.weightFactor()); this.changed(); };
    tin.onchange = () => { tin.value = ""; this.refresh(); };
    this.updaters.push((c) => this.setVal(tin, this.plugin.weightInput(c.total)));

    const mf = this.field(r1, tx("Ausgabe"));
    const ms = mf.createEl("select", { cls: "dropdown" });
    [["pieces", tx("Stück (z. B. Brot, Gebäck)")], ["portions", tx("Portionen (z. B. Kochen)")], ["trays", tx("Blech (z. B. 60 x 40 cm)")], ["none", tx("keine Angabe")]].forEach(([v, t]) => ms.createEl("option", { value: v, text: t }));
    ms.value = y.mode;
    ms.onchange = () => { y.mode = ms.value; this.scheduleSave(); this.render(); };

    if (y.mode === "pieces") {
      const r2 = box.createDiv("rm-row");
      const pw = this.field(r2, tx("Stückgewicht / Pressgewicht (g)"));
      const pwi = pw.createEl("input", { cls: "rm-input", type: "text", attr: { inputmode: "decimal" } });
      pwi.value = y.pieceWeight ? fmt(y.pieceWeight, 1) : "";
      pwi.oninput = () => { y.pieceWeight = parseNum(pwi.value); this.changed(); };
      const pc = this.field(r2, tx("Stückzahl – änderbar, skaliert alle Mengen"));
      const pci = pc.createEl("input", { cls: "rm-input", type: "text", attr: { inputmode: "decimal" } });
      pci.oninput = () => { setPieces(d, parseNum(pci.value)); this.changed(); };
      pci.onchange = () => { pci.value = ""; this.refresh(); };
      this.updaters.push((c) => this.setVal(pci, c.pieces != null ? fmt(c.pieces, 2) : ""));
      const ps = this.field(r2, tx("Stück pro Preß – optional"));
      const psi = ps.createEl("input", { cls: "rm-input", type: "text", attr: { inputmode: "decimal", placeholder: "30" } });
      psi.value = y.pressSize ? fmt(y.pressSize, 1) : "";
      psi.onchange = () => { y.pressSize = parseNum(psi.value); this.scheduleSave(); this.render(); };
      if (y.pressSize > 0) {
        const pr = this.field(r2, tx("Preßzahl – änderbar, skaliert alle Mengen"));
        const pri = pr.createEl("input", { cls: "rm-input", type: "text", attr: { inputmode: "decimal" } });
        pri.oninput = () => { setPieces(d, parseNum(pri.value) * y.pressSize); this.changed(); };
        pri.onchange = () => { pri.value = ""; this.refresh(); };
        this.updaters.push((c) => this.setVal(pri, c.pieces != null ? fmt(c.pieces / y.pressSize, 2) : ""));
      }
      const pnf = this.field(r2, tx("Bemerkung zur Teigeinlage"));
      const pni = pnf.createEl("input", { cls: "rm-input", type: "text", placeholder: tx("z. B. Pressen und 2 zusammenschleifen") });
      pni.value = y.pieceNote || ""; pni.oninput = () => { y.pieceNote = pni.value; this.scheduleSave(); };
      const bl = this.field(r2, tx("Backverlust (%) – optional"));
      const bli = bl.createEl("input", { cls: "rm-input", type: "text", attr: { inputmode: "decimal", placeholder: "10–25 %" } });
      bli.value = y.bakeLoss ? fmt(y.bakeLoss, 1) : "";
      bli.oninput = () => { y.bakeLoss = parseNum(bli.value); this.changed(); };
      if (y.pressSize > 0) {
        const te = this.field(r2, tx("Teigeinlage je Preß (g)"));
        const tei = te.createEl("input", { cls: "rm-input", type: "text", attr: { inputmode: "decimal" } });
        tei.oninput = () => { y.pieceWeight = parseNum(tei.value) / y.pressSize; this.changed(); };
        tei.onchange = () => this.refresh();
        this.updaters.push((c) => this.setVal(tei, y.pieceWeight ? fmt(y.pieceWeight * y.pressSize, 1) : ""));
      }
      const formula = box.createDiv({ cls: "rm-hint" });
      this.updaters.push((c) => {
        if (!(y.pieceWeight > 0) || c.pieces == null) return formula.setText("");
        if (y.pressSize > 0) {
          const pe = y.pieceWeight * y.pressSize;
          formula.setText(tx("Preßzahl ca. = Gesamtgewicht ÷ Teigeinlage = ") + this.plugin.weightText(c.total) + " ÷ " + this.plugin.weightText(pe) + " = " + fmt(c.pieces / y.pressSize, 2)
            + " · " + tx("Stückzahl ca. = Preßzahl × ") + fmt(y.pressSize, 0) + " = " + fmt(c.pieces, 1));
        } else formula.setText(tx("Stückzahl ca. = Gesamtgewicht ÷ Teigeinlage = ") + this.plugin.weightText(c.total) + " ÷ " + fmt(y.pieceWeight, 1) + " g = " + fmt(c.pieces, 1));
      });
      const info = box.createDiv({ cls: "rm-hint" });
      this.updaters.push((c) => {
        const parts = [];
        if (c.pieces != null) parts.push("≈ " + fmt(c.pieces, 1) + tx(" Stück"));
        if (c.bakedPiece) parts.push(tx("Gebäckgewicht je Stück ≈ ") + fmt(c.bakedPiece, 1) + " g");
        info.setText(parts.join(" · "));
      });
    } else if (y.mode === "portions") {
      const r2 = box.createDiv("rm-row");
      const pf = this.field(r2, tx("Portionen"));
      const pi = pf.createEl("input", { cls: "rm-input", type: "text", attr: { inputmode: "decimal" } });
      pi.value = y.portions ? fmt(y.portions, 2) : "";
      pi.oninput = () => { y.portions = parseNum(pi.value); this.changed(); };
      pi.onchange = () => { pi.value = fmt(y.portions, 2); };
      const uf = this.field(r2, tx("Stück pro Portion (optional)"));
      const ui = uf.createEl("input", { cls: "rm-input", type: "text", attr: { inputmode: "decimal" } });
      ui.value = y.unitPieces ? fmt(y.unitPieces, 0) : "";
      ui.oninput = () => { y.unitPieces = parseNum(ui.value) || 0; this.changed(); };
    }

    if (y.mode === "trays") {
      const r2 = box.createDiv("rm-row");
      const tf2 = this.field(r2, tx("Blechgröße / Form – beim Wechseln werden die Mengen umgerechnet"));
      const ti = tf2.createEl("select", { cls: "dropdown" });
      const topts = (this.plugin.settings.trays || []).map((t) => t.name);
      if (y.traySize && !topts.includes(y.traySize)) topts.push(y.traySize);
      ti.createEl("option", { value: "", text: "—" });
      topts.forEach((n) => ti.createEl("option", { value: n, text: n }));
      ti.value = y.traySize || "";
      ti.onchange = () => {
        const oldF = y.traySize ? this.plugin.trayFactor(y.traySize) : 0;
        const newF = ti.value ? this.plugin.trayFactor(ti.value) : 0;
        y.traySize = ti.value;
        if (oldF > 0 && newF > 0 && oldF !== newF) {
          scaleRecipe(d, newF / oldF, true);
          new Notice(tx("Mengen umgerechnet ×") + fmt(newF / oldF, 3));
        }
        this.scheduleSave(); this.render();
      };
      const nf = this.field(r2, tx("Anzahl Bleche – änderbar, rechnet alle Mengen neu"));
      const ni = nf.createEl("input", { cls: "rm-input", type: "text", attr: { inputmode: "decimal" } });
      ni.value = y.portions ? fmt(y.portions, 2) : "1";
      ni.oninput = () => {
        const v = parseNum(ni.value);
        if (!(v > 0)) return;
        if (y.portions > 0) scaleRecipe(d, v / y.portions); else y.portions = v;
        y.portions = v;
        this.changed();
      };
      ni.onchange = () => { ni.value = fmt(y.portions, 2); };
      const uf = this.field(r2, tx("Stück pro Blech (optional)"));
      const ui = uf.createEl("input", { cls: "rm-input", type: "text", attr: { inputmode: "decimal" } });
      ui.value = y.unitPieces ? fmt(y.unitPieces, 0) : "";
      ui.oninput = () => { y.unitPieces = parseNum(ui.value) || 0; this.changed(); };
      const uinfo = r2.createDiv({ cls: "rm-hint" });
      this.updaters.push((c) => uinfo.setText(c.unitCount ? tx("Stückzahl = ") + fmt(c.unitCount, 0) + " " + tx("Stück") : ""));
    }

    const rf = box.createDiv("rm-row");
    const ff = this.field(rf, tx("Formen mit Teigeinlage (optional): eine Zeile je Form „Name | Gewicht in g“"));
    const fa = ff.createEl("textarea", { cls: "rm-input rm-desc-input", attr: { rows: "2", placeholder: tx("z. B. Gugelhupfform | 2820") } });
    fa.value = (y.forms || []).map((f) => f.name + " | " + fmt(f.weight, 1)).join("\n");
    fa.oninput = () => {
      y.forms = fa.value.split(/\r?\n/).map((l) => { const i = l.lastIndexOf("|"); return i < 0 ? null : { name: l.slice(0, i).trim(), weight: parseNum(l.slice(i + 1)) }; }).filter((f) => f && f.weight > 0);
      this.changed();
    };
    const r3 = box.createDiv("rm-row rm-scale-row");
    const sf = this.field(r3, tx("Alle Mengen mit Faktor multiplizieren"));
    const sin = sf.createEl("input", { cls: "rm-input rm-input-sm", type: "text", value: "2" });
    const sb = r3.createEl("button", { cls: "rm-btn" });
    sb.setText(tx("Anwenden"));
    sb.onclick = () => {
      const f = parseNum(sin.value);
      if (!(f > 0)) return new Notice(tx("Faktor > 0 eingeben"));
      scaleRecipe(d, f);
      this.scheduleSave(); this.render();
    };
    if (y.mode === "portions" || y.mode === "trays") {
      r3.createDiv({ cls: "rm-hint", text: tx("Skaliert auch die Portionenzahl (z. B. 2 Portionen → ×3 = 6 Portionen).") });
    }
    this.renderGoalSeek(box);
  }

  /** Zielwert: Rezept so skalieren, dass eine gewählte Größe den Zielwert erreicht (wie Zielwertsuche in Excel) */
  renderGoalSeek(box) {
    const d = this.data;
    const g = box.createDiv("rm-goal");
    g.createDiv({ cls: "rm-label", text: tx("Zielwert (Zielwertsuche)") });
    g.createDiv({ cls: "rm-hint", text: tx("Wähle eine Größe und den gewünschten Wert – alle Mengen werden so umgerechnet, dass der Wert erreicht wird.") });
    const row = g.createDiv("rm-row");
    const sel = row.createEl("select", { cls: "dropdown rm-goal-sel" });
    const wf = this.plugin.weightFactor(), wu = this.plugin.settings.weightUnit;
    const options = () => {
      const c = calcRecipe(d), out = [];
      out.push({ key: "total", label: tx("Gesamtgewicht (Rezeptgewicht)") + " [" + wu + "]", cur: c.total / wf });
      if (d.yield.mode === "pieces" && c.pieces != null) out.push({ key: "pieces", label: tx("Stückzahl"), cur: c.pieces });
      if (d.yield.mode === "trays" && d.yield.portions) out.push({ key: "trays", label: tx("Anzahl Bleche"), cur: d.yield.portions });
      if (c.unitCount) out.push({ key: "unitCount", label: tx("Stückzahl"), cur: c.unitCount });
      if (d.yield.mode === "portions" && d.yield.portions) out.push({ key: "portions", label: tx("Portionen"), cur: d.yield.portions });
      d.parts.forEach((p) => {
        const pc = c.parts[p.id]; if (!pc) return;
        out.push({ key: "part:" + p.id, label: tx("Summe: ") + p.name + " [" + wu + "]", cur: pc.total / wf });
        pc.rows.forEach((r, i) => { if (r.grams) out.push({ key: "ing:" + p.id + ":" + i, label: p.name + " – " + (r.ing.name || "?") + " [" + wu + "]", cur: r.grams / wf }); });
      });
      return out;
    };
    options().forEach((o) => sel.createEl("option", { value: o.key, text: o.label }));
    const val = row.createEl("input", { cls: "rm-input rm-w140", type: "text", attr: { inputmode: "decimal", placeholder: tx("Zielwert") } });
    const cur = row.createDiv({ cls: "rm-muted rm-goal-cur" });
    const showCur = () => { const o = options().find((x) => x.key === sel.value); cur.setText(o ? tx("aktuell: ") + fmt(o.cur, 3) : ""); };
    sel.onchange = showCur; showCur();
    const btn = row.createEl("button", { cls: "rm-btn", text: tx("Auf Zielwert umrechnen") });
    btn.onclick = () => {
      const o = options().find((x) => x.key === sel.value);
      const t = parseNum(val.value);
      if (!o || !(t > 0) || !(o.cur > 0)) return new Notice(tx("Bitte einen Zielwert > 0 eingeben."));
      const f = t / o.cur;
      scaleRecipe(d, f, d.yield.mode === "pieces");
      this.scheduleSave(); this.render();
      new Notice(tx("Mengen umgerechnet ×") + fmt(f, 4));
    };
  }

  renderPatt(el) {
    const d = this.data;
    if (!d.patt) {
      const b = el.createEl("button", { cls: "rm-btn rm-btn-sm" });
      setIcon(b.createSpan(), "plus");
      b.createSpan({ text: tx("PATT-Programm anlegen (S0 – S4)") });
      b.onclick = () => {
        d.patt = { collect: "", stages: ["S0", "S1", "S2", "S3", "S4"].map((n) => ({ name: n, time: "", temp: "", humidity: "" })), notes: "", photo: "" };
        this.scheduleSave(); this.render();
      };
      return;
    }
    const pt = d.patt;
    const f1 = el.createDiv("rm-param-row");
    f1.createDiv({ cls: "rm-label", text: tx("Sammeln") });
    const ci = f1.createEl("input", { cls: "rm-input", type: "text", placeholder: tx("z. B. + 8 °C und 85 % Feuchte") });
    ci.value = pt.collect || ""; ci.oninput = () => { pt.collect = ci.value; this.scheduleSave(); };
    const box = el.createDiv("rm-patt-edit");
    const head = box.createDiv("rm-patt-row rm-patt-head");
    [tx("Stufe"), tx("Zeit"), tx("Temperatur"), tx("Feuchte"), ""].forEach((h) => head.createDiv({ text: h }));
    pt.stages.forEach((x, i) => {
      const row = box.createDiv("rm-patt-row");
      [["name", "S" + i], ["time", "1:20 Std."], ["temp", "18 °C"], ["humidity", "90 %"]].forEach(([k, ph]) => {
        const inp = row.createEl("input", { cls: "rm-input", type: "text", placeholder: ph });
        inp.value = x[k] || ""; inp.oninput = () => { x[k] = inp.value; this.scheduleSave(); };
      });
      const rm = row.createEl("button", { cls: "rm-icon-btn", attr: { "aria-label": tx("Entfernen") } });
      setIcon(rm, "x");
      rm.onclick = () => { pt.stages.splice(i, 1); this.scheduleSave(); this.render(); };
    });
    const add = el.createEl("button", { cls: "rm-btn rm-btn-sm" });
    setIcon(add.createSpan(), "plus");
    add.createSpan({ text: tx("Stufe") });
    add.onclick = () => { pt.stages.push({ name: "S" + pt.stages.length, time: "", temp: "", humidity: "" }); this.scheduleSave(); this.render(); };
    const nl = el.createDiv({ cls: "rm-label", text: tx("Hinweise zum PATT (z. B. Endzeit, Stehzeiten)") });
    const ta = el.createEl("textarea", { cls: "rm-textarea", attr: { rows: "3" } });
    ta.value = pt.notes || ""; ta.oninput = () => { pt.notes = ta.value; this.scheduleSave(); };
    el.createDiv({ cls: "rm-label", text: tx("Foto der Einstellung") });
    this.photoField(el, () => pt.photo, (p) => { pt.photo = p; this.scheduleSave(); }, d.title + "-patt");
    const del = el.createEl("button", { cls: "rm-btn rm-btn-sm" });
    del.setText(tx("PATT-Programm entfernen"));
    del.onclick = () => { d.patt = null; this.scheduleSave(); this.render(); };
  }

  renderParams(el) {
    const d = this.data;
    const dl = el.createEl("datalist", { attr: { id: "rm-params-" + this.listId } });
    paramSuggestions().forEach((s) => dl.createEl("option", { value: s }));
    const box = el.createDiv("rm-params-edit");
    d.params.forEach((x, i) => {
      const r = box.createDiv("rm-param-row");
      const l = r.createEl("input", { cls: "rm-input", type: "text", placeholder: tx("Bezeichnung"), attr: { list: "rm-params-" + this.listId } });
      l.value = x.label || ""; l.oninput = () => { x.label = l.value; this.scheduleSave(); };
      const v = r.createEl("input", { cls: "rm-input", type: "text", placeholder: tx("Wert (z. B. 230 °C, 35 Min.)") });
      v.value = x.value || ""; v.oninput = () => { x.value = v.value; this.scheduleSave(); };
      const nt = r.createEl("input", { cls: "rm-input", type: "text", placeholder: tx("Bemerkung") });
      nt.value = x.note || ""; nt.oninput = () => { x.note = nt.value; this.scheduleSave(); };
      const b = r.createEl("button", { cls: "rm-icon-btn", attr: { "aria-label": tx("Entfernen") } });
      setIcon(b, "x");
      b.onclick = () => { d.params.splice(i, 1); this.scheduleSave(); this.render(); };
    });
    const add = el.createEl("button", { cls: "rm-btn rm-btn-sm" });
    setIcon(add.createSpan(), "plus");
    add.createSpan({ text: tx("Parameter") });
    add.onclick = () => { d.params.push({ label: "", value: "" }); this.scheduleSave(); this.render(); };
    if (!d.params.length && catKind(d.category) === "bake") {
      const q = el.createEl("button", { cls: "rm-btn rm-btn-sm" });
      q.setText(tx("Standard-Backparameter einfügen"));
      q.onclick = () => {
        [tx("Teigtemperatur"), tx("Teigruhe"), tx("Backtemperatur"), tx("Backzeit")].forEach((s) => d.params.push({ label: s, value: "" }));
        this.scheduleSave(); this.render();
      };
    }
  }

  renderSteps(el) {
    const d = this.data;
    const box = el.createDiv("rm-steps-edit");
    d.steps.forEach((s, i) => {
      const row = box.createDiv("rm-step-edit");
      row.createDiv({ cls: "rm-step-n", text: String(i + 1) });
      const body = row.createDiv("rm-step-body");
      const ta = body.createEl("textarea", { cls: "rm-textarea", attr: { rows: "3", placeholder: tx("Arbeitsschritt beschreiben …") } });
      ta.value = s.text || "";
      ta.oninput = () => { s.text = ta.value; this.scheduleSave(); };
      this.photoField(body, () => s.photo, (p) => { s.photo = p; this.scheduleSave(); }, d.title + "-schritt-" + (i + 1));
      const acts = row.createDiv("rm-part-actions");
      const mk = (icon, label, fn, dis) => {
        const b = acts.createEl("button", { cls: "rm-icon-btn", attr: { "aria-label": label } });
        setIcon(b, icon); if (dis) b.disabled = true; b.onclick = fn;
      };
      mk("arrow-up", tx("Nach oben"), () => { d.steps.splice(i, 1); d.steps.splice(i - 1, 0, s); this.scheduleSave(); this.render(); }, i === 0);
      mk("arrow-down", tx("Nach unten"), () => { d.steps.splice(i, 1); d.steps.splice(i + 1, 0, s); this.scheduleSave(); this.render(); }, i === d.steps.length - 1);
      mk("trash-2", tx("Schritt löschen"), () => { d.steps.splice(i, 1); this.scheduleSave(); this.render(); });
    });
    const add = el.createEl("button", { cls: "rm-btn" });
    setIcon(add.createSpan(), "plus");
    add.createSpan({ text: tx("Schritt hinzufügen") });
    add.onclick = () => { d.steps.push({ text: "", photo: "" }); this.scheduleSave(); this.render(); };
  }
}

/* ------------------------------------------------------------------ */
/* Einstellungen                                                       */
/* ------------------------------------------------------------------ */
class RMSettingTab extends PluginSettingTab {
  constructor(app, plugin) { super(app, plugin); this.plugin = plugin; }
  display() {
    const c = this.containerEl;
    c.empty();
    const s = this.plugin.settings;
    new Setting(c).setName(tx("Sprache")).setDesc(tx("Sprache der Oberfläche. „Automatisch“ folgt der Sprache von Obsidian."))
      .addDropdown((d) => d.addOption("auto", tx("Automatisch (wie Obsidian)")).addOption("de", "Deutsch").addOption("en", "English").setValue(s.language || "auto")
        .onChange(async (v) => { s.language = v; setLang(v); await this.plugin.saveSettings(); this.display(); }));
    const text = (name, desc, key) => new Setting(c).setName(name).setDesc(desc).addText((t) => t.setValue(s[key]).onChange(async (v) => { s[key] = v.trim(); await this.plugin.saveSettings(); }));
    text(tx("Rezeptordner"), tx("Hier werden neue Rezepte angelegt."), "recipeFolder");
    text(tx("Rohstoffordner"), tx("Rohstoffe werden als Notizen mit Eigenschaften gespeichert."), "ingredientFolder");
    text(tx("Bilderordner"), tx("Fotos von Endergebnis und Arbeitsschritten."), "imageFolder");
    new Setting(c).setName(tx("Mengenanzeige (Prozent-Modus)")).setDesc(tx("Einheit für Mengen in Bäckerrezepten."))
      .addDropdown((d) => d.addOption("kg", tx("Kilogramm (0,470 kg)")).addOption("g", tx("Gramm (470 g)")).setValue(s.weightUnit).onChange(async (v) => { s.weightUnit = v; await this.plugin.saveSettings(); }));
    text(tx("Währungssymbol"), "", "currency");
    new Setting(c).setName(tx("Kosten anzeigen")).setDesc(tx("Materialkosten aus den Rohstoffpreisen berechnen."))
      .addToggle((t) => t.setValue(s.showCost).onChange(async (v) => { s.showCost = v; await this.plugin.saveSettings(); }));
    new Setting(c).setName(tx("Rezepte nach Kategorie sortieren")).setDesc(tx("Verschiebt alle vorhandenen Rezepte in Unterordner ihrer Kategorie."))
      .addButton((b) => b.setButtonText(tx("Jetzt sortieren")).onClick(async () => { const n = await this.plugin.moveAllToCategoryFolders(); new Notice(n + tx(" Rezept(e) verschoben")); }));
    new Setting(c).setName(tx("Rezepte mit Rohstoffnummern verknüpfen")).setDesc(tx("Vergibt fehlende Rohstoffnummern und verknüpft alle Zutaten der Rezepte mit der Nummer des gleichnamigen Rohstoffs."))
      .addButton((b) => b.setButtonText(tx("Jetzt verknüpfen")).onClick(async () => { this.plugin.settings.idsLinked = false; await this.plugin.migrateIds(); new Notice(tx("Fertig")); }));
    new Setting(c).setName(tx("Unterordner je Unterbereich")).setDesc(tx("Legt Rezepte in Bereich/Unterbereich-Ordnern ab (sonst nur Bereich)."))
      .addToggle((t) => t.setValue(s.subFolders !== false).onChange(async (v) => { s.subFolders = v; await this.plugin.saveSettings(); }));
    const area = (name, desc, getText, apply, rows) => new Setting(c).setName(name).setDesc(desc).addTextArea((t) => {
      t.setValue(getText()); t.inputEl.rows = rows || 6; t.inputEl.addClass("rm-w100");
      t.onChange(async (v) => { apply(v); await this.plugin.saveSettings(); });
    });
    area(tx("Bereiche und Unterbereiche"), tx("Eine Zeile je Bereich: „Bereich: Unterbereich 1, Unterbereich 2“."), () => areasToText(s.areas), (v) => { const l = textToAreas(v); if (l.length) s.areas = l; }, 8);
    area(tx("Tag-Vorschläge"), tx("Komma getrennt. Zusätzlich werden alle bereits verwendeten Tags vorgeschlagen."), () => (s.tagList || []).join(", "), (v) => { s.tagList = v.split(",").map((x) => x.trim().replace(/^#/, "").replace(/\s+/g, "-")).filter(Boolean); }, 3);
    area(tx("Blechgrößen und Formen"), tx("Eine Zeile je Größe: „Name | Faktor“. Der Faktor rechnet beim Wechsel der Größe die Mengen um (60 x 40 cm = 1)."), () => traysToText(s.trays), (v) => { const l = textToTrays(v); if (l.length) s.trays = l; }, 8);
  }
}

module.exports = RecipeManagerPlugin;
