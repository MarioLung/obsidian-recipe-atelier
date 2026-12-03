# Changelog

## 1.4.1
- Removed the `:has` CSS selector (performance); the hidden search summary block is now hidden via a class set by the plugin.

## 1.4.0
- Moulds with dough weight: a recipe can list several moulds (name | dough weight in g); the piece count per mould is calculated from the recipe weight (e.g. Bundt pan 2.82 kg, loaf tin 0.95 kg). Shown in the recipe view, editable, exported to Excel with formulas.
- Part description: each part can have a multi-line description below its table (e.g. notes on a pre-ferment). Shown as a formatted block, editable in the part settings, written to the Excel export and the search summary.
- Piece count for tray and portion recipes: optional "pieces per tray/portion" – the piece count follows the tray count (e.g. 20 pieces per tray × 2 trays = 40), shown in the recipe view, summary, goal seek and Excel export (formula).
- Sum links: an ingredient row can now reference another part of the recipe (a percentage of its total, optionally minus one ingredient of that part) or the total recipe weight. Typical for dough weights, pre-ferments (sourdough minus starter) and fillings. The Excel export writes these as formulas.
- A linked ingredient can also be the base of a part (percent mode).
- Multi-term links: use one ingredient of another part instead of its total, and add or subtract further part totals or ingredients (e.g. dough water = total water − pre-ferment water). Share in percent applies to the result; recalculated on every change and exported as Excel formulas.
- PATT program (retarder-proofer): collecting step, stages S0 – S4 (or more) with time, temperature and humidity, notes and a photo of the settings; shown as a table, editable, exported to Excel and included in export/import.
- Links can also reference rows above in the same part and the base (100 %) of a part (e.g. starter = 8 % of total flour).
- Piece conversion: ingredients with a weight per piece (e.g. egg 50 g, yolk 20 g) show "≈ n pieces" next to the amount in the recipe view.
- Ingredient conversion: an ingredient can show its amount in another ingredient (e.g. fresh yeast → dry yeast, factor 0.333) in the recipe view.
- Press calculation made visible: dough weight per press, press count and piece count (press count × pieces per press) as labelled values with the live formula in the editor; dough weight per press is editable.
- Search-friendly notes: the recipe data block is stored as Base64 and a readable summary (ingredients, steps) is added as an Obsidian comment, so the Obsidian search shows the recipe text instead of JSON. Old notes still work; the command "Optimize recipes for search" converts existing recipes, imports convert automatically.
- Variants (alternatives): the recipe weight follows the selected variant, so a recipe can offer several complete variants.
- Whole grams: every ingredient is calculated in whole grams (rounded), part and recipe totals are the sums of the rounded amounts; the Excel export uses ROUND(…) in the gram column.
- New part option "Exclude from cost" for breakdowns of a total recipe, so costs are not counted twice.

## 1.3.0
- Areas and subareas (editable in the settings) with sub-folders, plus tags with suggestions; the dashboard filters by area, subarea and tag.
- Tray sizes and pans: choose from a list (editable, with a factor); changing the size rescales all amounts.
- Press count (pieces per press) next to piece weight and piece count.
- Goal seek: pick a quantity (total weight, pieces, trays, part total or any ingredient), enter the target value and the whole recipe is rescaled.
- Excel export (.xlsx) with live formulas: factor / desired value, percent and amount mode, linked parts, filling per piece, costs, table of contents with areas, subareas and tags. Works on desktop and mobile (no external library).
- Existing "categories" are migrated to areas automatically.

## 1.2.0
- Fixed ingredient numbers: every ingredient gets a permanent number (`ingredient-id`). Recipes are linked to it, so renaming an ingredient updates all recipes; export/import maps ingredients by number (collisions get a new number).
- Costs update automatically in the recipe view, editor and dashboard when an ingredient changes (price, package, name …).
- New ingredient field "weight per piece" to convert pieces to grams (e.g. eggs); a ⚠ marks prices that cannot be converted.
- New package unit m³ (e.g. water), small prices are shown with more decimals.
- Packaging unit is now a combobox with common values (sorted A–Z) and free input.
- Cost column in the recipe view has the same width in all tables.
- Settings: button to link recipes to ingredient numbers.

## 1.1.0
- Ingredient → recipes: the ingredient list shows in how many recipes each ingredient is used (sortable column). Click the count to see the recipes with amounts and jump to the recipe or its editor.
- The ingredient dialog lists the recipes that use the ingredient.
- Fixed some remaining untranslated texts.

## 1.0.3
- Added CONTRIBUTING.md (contribution guide). No functional changes.

## 1.0.2
- The plugin no longer enumerates the whole vault: recipes and ingredients are looked up only in the configured recipe and ingredient folders.

## 1.0.1
- Stylesheet: removed `!important` (higher selector specificity instead).
- Release assets now carry GitHub build provenance attestations.

## 1.0.0
- First public release.
- Recipes with several parts, baker's percentages and amount mode, piece/portion/tray scaling.
- Ingredient management with prices, packaging and supplier links, cost calculation.
- Photos for the finished product and every step, alternatives, variants.
- Export and import (recipes, ingredients, images) as a single bundle file.
- Works on desktop and mobile.
