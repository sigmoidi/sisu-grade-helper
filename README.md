# Sisu Grade Helper

A little userscript to help with grades in [Sisu](https://www.funidata.fi/en/services/sisu). If you
do not know what Sisu is for, this script is probably not something you are looking for.

## Features

Currently, the script generates the following:
- A JSON-form dump of all completed courses and their information (contains name, code, credits, date, grade, and a boolean pass/fail field).
- A CSV-form dump of the above.
- A primitive bar chart with grades as rows and numbers of courses with that grade as bar widths:
  ```
  -: ##A (3)
  0: (0)
  1: (0)
  2: CCEE (4)
  3: ACCCEEEE (8)
  4: AEE (3)
  5: ###AAACCDDD (11)
  ```
  The characters of the bars indicate the level of the course. This only works with Aalto University
  courses at the moment, where courses are categorized from `A` to `E`, with `#` representing
  no/unknown level. The number in parenthesis is the total count for that grade.
- A listing of completed courses per grade:
  ```
  -:
    DEP-A0001 Course A
    DEP-A0002 Course B

  ...

  4:
    DEP-A0003 Course C
    DEP-A0004 Course D

  5:
    DEP-A0005 Course D
  ```

## Installation

Install something like [Tampermonkey](https://www.tampermonkey.net/) in your browser of choice.
Then, copy or download [`main.js`](./main.js) and add it via the userscript manager.

## Usage

Once installed and enabled, simply log into Sisu, go to *My profile* > *Completed credits*
(*Omat tiedot* > *Suoritukset* in Finnish), and reload the page. This will activate the userscript,
which waits a bit for all information to load, and then generates a text-based dump at the bottom
of the page.

## Notes

- **This has a high change of breaking if/when Sisu is updated.** It currently relies on looking up
  certain DOM elements by class names and IDs, which is not reliable in the long term.
- If nothing appears at the bottom of the page, check the console. If you encounter a recurring
  problem, feel free to submit an issue.
- Currently, the script cannot identify which courses belong in your degree. The dump is therefore
  from **all** completed courses.
