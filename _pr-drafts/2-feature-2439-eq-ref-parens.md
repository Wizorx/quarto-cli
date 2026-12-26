Branch: `feature/2439-eq-ref-parens` (stacked on `feature/2275-align-equation-labels`; local backup of the old main-based branch: `backup/2439-on-main`)
Title: Add `crossref: eq-ref-parens` option

<!-- TODO before opening: once #15245 is merged, rebase onto main so the PR shows only its own commit:
     git fetch origin && git rebase --onto origin/main feature/2275-align-equation-labels feature/2439-eq-ref-parens
     then drop the "Depends on" line below. -->

---

## Description

Closes #2439.

Depends on #15245 (labels on rows of multi-row equations), which should be merged first.

Adds a boolean `crossref: eq-ref-parens` option (default `false`). When it's set, references to equations show the number in parentheses, e.g. "Equation (1)" or "Eq. (1)" with a custom prefix.

```yaml
crossref:
  eq-ref-parens: true
```

Per format:

- LaTeX: `\eqref{}` instead of `\ref{}`, as suggested in the issue (`amsmath` is always loaded by the template).
- HTML, docx and other formats: the number is wrapped in `(` `)`, including cross-chapter references resolved by the multi-file book resolver (`book-crossrefs.ts`).
- Typst: Typst trims the parentheses from the numbering pattern in references, so they're added around a supplement-free ref: `Equation~(#ref(<eq-x>, supplement: none))`. Only the number is linked, as with LaTeX's `\eqref`.

Output with the option unset is unchanged.

This builds on #15245: Typst references to labeled rows of multi-row equations use their own `#link` branch in `refs.lua`, which also respects this option, giving `#link(<eq-row>)[Equation~(2)]`. The test covers a reference to such a row in HTML, LaTeX and Typst.

The schema change in `document-crossref.yml` comes with regenerated editor artifacts (`dev-call build-artifacts`).

## Checklist

I have (if applicable):

- [x] referenced the GitHub issue this PR closes
- [x] updated the appropriate changelog in the PR
- [x] ensured the present test suite passes (crossref, book and equation smoke-all tests pass locally on Windows; the only failures are knitr documents, from missing R packages on my machine)
- [x] added new tests (`tests/docs/smoke-all/crossrefs/equations/equations-ref-parens.qmd` for html/pdf/typst/docx, `tests/unit/schema-validation/front-matter-crossref.test.ts`)
- [x] created a separate documentation PR in [Quarto's website repo](https://github.com/quarto-dev/quarto-web/) and linked it to this PR: quarto-dev/quarto-web#DOCS_PR <!-- TODO: fill in once the docs PR is open -->

<details>
<summary>AI-assisted PR</summary>

- **AI tool used**: Claude Code
- **Codebase grounding**: local clone, the repository's `.claude/` rules and `llm-docs/`
- **Human review**: <!-- confirm only after you have reviewed and tested: --> I have reviewed, tested, and verified the AI-generated content before submitting.

Note: autonomous AI agents submitting PRs without human oversight are not permitted — see the [Code of Conduct](CODE_OF_CONDUCT.md).

</details>
