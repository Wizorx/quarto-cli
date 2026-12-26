Branch: `bugfix/2571-book-part-crossref`
Title: Fix cross references to book parts

---

## Description

Closes #2571.

Cross references to a book part, and to sections inside a part file, were unresolved (`?@sec-part-x`) in HTML and PDF books, and in PDF a plain link to a part file pointed nowhere.

Root causes:

- Headings in part files get the `unnumbered` class (`book-numbering.lua`), and `sections.lua` skips unnumbered headings before indexing them.
- In LaTeX the part heading is replaced by a raw `\part{...}` paragraph in the pre stage, before the crossref filters run, so its label was dropped. That's also why links to the part went nowhere in PDF: the `\hyperref[sec-part-x]` target didn't exist.
- In multi-file HTML books the part file's H1 becomes the page title, and `writeFullIndex` only wrote a chapter entry when `number-offset` was set, which it isn't for parts.

Changes:

- `book-numbering.lua` indexes `sec-` headings in part files as unnumbered entries, and emits `\label{}` after `\part{}`.
- `writeFullIndex` also writes an entry for unnumbered chapter pages, marked `unnumbered`.
- `refs.lua` and `book-crossrefs.ts` render references to unnumbered entries using the title, linked to the target.
- `resolve_book_file_targets` now runs in its own pass after `index_book_file_targets`. Both used to run in the same combined pass, so in a single-file (PDF) book a `.qmd` link to a file *later* in the book was resolved before that file's target was recorded, and stayed a dead `\href{file.qmd}`. This affected any later chapter, not just parts. It's why the issue's link to a part didn't work when the part came after the linking chapter.

Design choice to flag: references to parts show the part title (e.g. "Part X") rather than a number. Parts aren't numbered in HTML, so this keeps the output the same across formats and matches how unnumbered chapters already resolve in books (#7495). In PDF one could argue for "Part I" via `\ref`, but that would need a new `crossref-part-prefix` language key and differ from HTML. Happy to change it if you prefer.

Side effect: references to an unnumbered chapter with a `sec-` id in a multi-file HTML book (e.g. `# Preface {#sec-preface .unnumbered}`) now resolve to its title instead of warning.

````md
# part.qmd
# Part One {#sec-part-one}

## Part Section {#sec-part-section}

# chapter.qmd
# Chapter

@sec-part-one, @sec-part-section, [the part](part.qmd)
````

## Checklist

I have (if applicable):

- [x] referenced the GitHub issue this PR closes
- [x] updated the appropriate changelog in the PR
- [x] ensured the present test suite passes (crossref and book smoke-all tests pass locally on Windows; the only failures are knitr documents, from missing R packages on my machine)
- [x] added new tests (`tests/smoke/book/book-part-crossref.test.ts` with fixture `tests/docs/books/part-crossref/`, covering a part before and a part after the linking chapter and a link to a later chapter; fails before the fix)
- [ ] created a separate documentation PR in [Quarto's website repo](https://github.com/quarto-dev/quarto-web/) and linked it to this PR (bug fix, no docs change needed)

<details>
<summary>AI-assisted PR</summary>

- **AI tool used**: Claude Code
- **Codebase grounding**: local clone, the repository's `.claude/` rules and `llm-docs/`
- **Human review**: I have reviewed, tested, and verified the AI-generated content before submitting.

Note: autonomous AI agents submitting PRs without human oversight are not permitted — see the [Code of Conduct](CODE_OF_CONDUCT.md).

</details>
