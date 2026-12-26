Branch: `bugfix/xref-hover-math`
Title: Fix math in cross-reference and footnote hover popups

---

## Description

Closes #15244.
Closes #15194.

Three bugs with math in hover popups, all in `quarto-html-after-body.ejs`. Two are in cross-reference previews:

1. **Raw TeX in previews of other pages when the current page has no math.** Pandoc only includes the math library (and Quarto's `window.Quarto.typesetMath`) on pages that have math. In a book, a chapter without math that references a chapter, section or equation in another chapter shows the fetched math as raw `\(...\)` / `\[...\]`. Repro: a book whose second chapter has no math and contains `@sec-one` or `@eq-x` pointing at math in the first chapter.

   Fix: before typesetting a fetched preview that contains `.math`, when the page has no `typesetMath`, `ensureMath` loads what the target page uses: the `mathjax`/`katex` scripts and stylesheets from its `<head>` (resolved against the target page's URL), plus the inline script that defines `window.Quarto.typesetMath` and the `backupDefine` guards Pandoc puts around KaTeX for AMD loaders. It runs once per page; MathJax's `startup.promise` is awaited.

2. **Empty first preview of a chapter with MathJax 4.** MathJax 4 loads font data such as `\mathcal` on first use. The synchronous `MathJax.typeset` throws a retry error instead of waiting, so `processXRef` threw and the first preview of a chapter containing `\mathcal` was empty, even on pages with math. Previews now use `MathJax.typesetPromise` when it exists (falling back to `window.Quarto.typesetMath`, i.e. KaTeX), and `processXRef` is async. Same-page previews now set their content after the typeset promise resolves.

The third is in footnote popups:

3. **Raw TeX in footnote popups (#15194).** The popup's content function returned the footnote's `innerHTML`, which Tippy evaluates once, when the popup is created at page load, and the handler never typeset it. If MathJax hadn't typeset the footnote by then (e.g. it was still loading `\mathcal` font data), the popup kept the raw `\(...\)` for good. Footnote popups now use the same pattern as cross-reference popups: on trigger, typeset a copy of the footnote, then set the content and show. The promise-based typeset helper (`typesetPopupMath`) moved next to `tippyHover` so both handlers share it.

The branch has two commits: cross-reference previews, then footnotes.

## Tests

`tests/integration/playwright/tests/html-hover-math.spec.ts`. For cross-references, two book fixtures (`tests/docs/playwright/book/xref-hover-math` for MathJax, `xref-hover-math-katex` for KaTeX). Each book has a math chapter (with `\mathcal`), a chapter with its own math and a same-page equation reference, and a chapter without math. The test hovers each reference (chapter, section, cross-page equation, same-page equation) and checks the preview has typeset math and no raw `\(`/`\[`. For footnotes, `tests/docs/playwright/html/hover-math-footnotes.qmd` (the example from #15194, with `\mathcal` and `\mathrm`).

- Without the fixes: 7 of 14 cross-reference tests fail (all previews on the page without math, for both libraries, and the first MathJax chapter preview), and both footnote tests fail.
- With the fixes: 16 of 16 pass. `html-hover-popups-dismiss.spec.ts` (20) and `html-math-katex.spec.ts` (4) also pass.

Run locally on Windows against Edge (`channel: 'msedge'`) with workers=1. With several workers, the local Python file server timed out page loads; no assertion failures.

## Checklist

I have (if applicable):

- [x] referenced the GitHub issues this PR closes
- [x] updated the appropriate changelog in the PR
- [x] ensured the present test suite passes (related Playwright specs above)
- [x] added new tests
- [ ] created a separate documentation PR in [Quarto's website repo](https://github.com/quarto-dev/quarto-web/) and linked it to this PR (bug fix, no docs change needed)

<details>
<summary>AI-assisted PR</summary>

- **AI tool used**: Claude Code
- **Codebase grounding**: local clone, the repository's `.claude/` rules and `llm-docs/`
- **Human review**: I have reviewed, tested, and verified the AI-generated content before submitting.

Note: autonomous AI agents submitting PRs without human oversight are not permitted — see the [Code of Conduct](CODE_OF_CONDUCT.md).

</details>
