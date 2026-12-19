# LocaleQA 1.2

Offline English → Traditional Chinese (Taiwan) consistency checks for games and software. Built by Ternletter Studio with AI assistance.

[Try the interactive demo](https://ternletter-localeqa.patientcandy64.chatgpt.site/) · [Sample CSV](examples.csv) · [English report](sample-report.html)

## Run locally

1. Download and open LocaleQA.html in a modern browser. No account, package installation or API key is needed.
2. Choose 匯入檔案 to open examples.csv or your own UTF-8 CSV, TSV or JSON array. Use id, source, target and optional limit. Limit counts Unicode code points after tag removal, including placeholders. The interface is in Traditional Chinese.
3. Edit translations and add notes. Save project JSON before closing. Use the English HTML report for review. Treat exports as sensitive if they contain client data.

The example has four rows. One loses {qty}, two require review and one passes. A strict threshold excludes equality. At 30% HP the text “below 30%” must not activate a skill.

## Scope

Checks include placeholder counts, printf argument order, tags, glossary terms, duplicates, numeric mismatches, timing and selected thresholds. These are heuristic checks. Complex ICU plurals, visual fit, ambiguous negation and semantic equivalence require separate review. Maximum 5,000 rows and 2 MB for normal imports. No automatic translation or network service. Spreadsheet exports prefix formula-like values with an apostrophe. Preserve JSON for exact text.

## Reproduce

Run `node tests/check.mjs` from this folder using Node 22 or newer. The tests load the shipped JavaScript from the HTML. Run only against a trusted copy. The sample report uses synthetic strings. No customer data is included.

Contact ternletter.studio@gmail.com
