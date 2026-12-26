Branch: `feature/1196-crossref-title-links`
Title: Show section titles and equation names in empty cross reference links

---

## Description

Closes #1196, closes #4532.

A link with no text to a section or equation now uses the section's title, or the equation's new `name` attribute, as its text instead of a number:

````md
## Quarto *basics* {#sec-quarto}

$$
E = mc^2
$$ {#eq-energy name="mass–energy equivalence"}

See [](#sec-quarto) and [](#eq-energy).
<!-- -> "See Quarto basics and mass–energy equivalence." (both linked) -->
````

This reuses existing Markdown syntax rather than adding a new cite form, so existing documents are unaffected. `@sec-…` keeps working as before, and links with text are left alone. An equation without a `name` falls back to a regular numbered reference ("Equation 2"). The `name` support for equations follows the request in #4532 to reference equations by a name rather than a number.

Implementation:

- `resolveRefs` gets a `Link` handler. The filter previously only ran for documents with citations (`has_cites`), so a new `has_crossref_title_links` flag (set in `normalize/flags.lua`) also enables it.
- `equations.lua` stores the `name` attribute (parsed as Markdown) as the entry caption.
- Multi-file books: when the target is in another file, the link gets a `quarto-unresolved-ref ref-title` placeholder that `book-crossrefs.ts` fills with the caption from the project index. Like the existing caption-based references (#7495), inline markup in titles is lost across files because the index stores captions as plain text.
- Title links get the `quarto-xref` class, so they have the same hover preview as numbered references.

Scope: only sections and equations. Floats (figures, tables) also have captions, but showing a whole caption as link text seemed like a separate design decision.

## Checklist

I have (if applicable):

- [x] referenced the GitHub issue this PR closes
- [x] updated the appropriate changelog in the PR
- [x] ensured the present test suite passes (crossref and book smoke-all tests pass locally on Windows; the only failures are knitr documents, from missing R packages on my machine)
- [x] added new tests (`tests/docs/smoke-all/crossrefs/title-links.qmd` for html/pdf/typst, `tests/smoke/book/book-crossref-title-links.test.ts` with fixture `tests/docs/books/crossref-title-links/`; both fail before the change)
- [x] created a separate documentation PR in [Quarto's website repo](https://github.com/quarto-dev/quarto-web/) and linked it to this PR: quarto-dev/quarto-web#2329

<details>
<summary>AI-assisted PR</summary>

- **AI tool used**: Claude Code
- **Codebase grounding**: local clone, the repository's `.claude/` rules and `llm-docs/`
- **Human review**: I have reviewed, tested, and verified the AI-generated content before submitting. During review, I noticed that formatting in a name or title, such as italics, is lost when the link is in a different chapter of an HTML book. It is kept on the same page and in PDF and Typst books. Existing references to titles in other chapters behave the same way, so I left this for a separate PR.

Note: autonomous AI agents submitting PRs without human oversight are not permitted — see the [Code of Conduct](CODE_OF_CONDUCT.md).

</details>
