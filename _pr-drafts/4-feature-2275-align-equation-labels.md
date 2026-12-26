Branch: `feature/2275-align-equation-labels`
Title: Support cross references to labeled rows of multi-row equations

---

## Description

Closes #2275.

Rows of `align`, `alignat`, `flalign`, `gather` and `eqnarray` environments can now be labeled individually with `\label{eq-...}` and referenced with `@eq-...`, as tried in the issue:

````md
$$
\begin{align}
a &= 0+1 \label{eq-a} \\
b &= 2+3 \\
c &= 4+5 \label{eq-c}
\end{align}
$$

See @eq-a and @eq-c.
````

Labeled rows are numbered in sequence with the document's other equations. Unlabeled rows in such an environment are left unnumbered, so the numbers match across formats. Environments with no `eq-` label are untouched.

Per format:

- LaTeX: the environment is kept as-is, so amsmath numbers the rows and resolves the `\label`s natively. `\nonumber` is added to unlabeled rows to keep the counter in step with Quarto's.
- HTML with MathJax or KaTeX: `\label` becomes `\tag{n}` and unlabeled rows get `\notag`. Checked visually with both MathJax and KaTeX.
- Other formats (docx, HTML without MathJax/KaTeX): `\label` becomes `\qquad(n)`, the same fallback single equations use.
- Typst: Typst has no per-row equation numbering, so the environment is laid out as a `grid` mirroring amsmath. There are alternating right/left aligned columns (centered for `gather`) between flexible margins, with a thick space at each alignment point and `2em` between column pairs. A last column holds the row numbers, right-aligned and set in math like other equation numbers, so they use the same font. Each cell is converted from TeX by Pandoc and set in `display()` style. Each number carries its row's label, and references are emitted as `#link(<eq-a>)[Equation~2]`, since `#ref` can only target numbered `math.equation`s. Typst's equation counter is advanced past the block so later equations stay in sync.
- Outside Typst, each label gets an anchor span. The spans are nested around the equation, so links to any row land on it, and every label's target contains it, so HTML hover previews work for every row.

Rows are split at top-level `\\`, skipping those inside braces and nested environments such as `pmatrix` (covered in the test).

Interaction with #2439 (`eq-ref-parens`, separate PR): if that lands first, the Typst branch for multi-row refs in `refs.lua` also needs to wrap the number in parentheses when `eqRefParens()` is set (a 6-line change I'll add on rebase). Checked together on a local merge of both branches, along with #1196: HTML, LaTeX and Typst all agree.

Known limitations:

- `multline` (one number for the whole environment) and starred environments aren't handled. They can still use the existing `{#eq-…}` syntax.
- Combining row labels with a trailing `{#eq-…}` on the same block isn't supported. The trailing attribute takes precedence, as before.

## Checklist

I have (if applicable):

- [x] referenced the GitHub issue this PR closes
- [x] updated the appropriate changelog in the PR
- [x] ensured the present test suite passes (crossref, book and equation smoke-all tests pass locally on Windows; the only failures are knitr documents, from missing R packages on my machine)
- [x] added new tests (`tests/docs/smoke-all/crossrefs/equations/equations-multirow-labels.qmd` for html/pdf/typst; fails before the change)
- [ ] created a separate documentation PR in [Quarto's website repo](https://github.com/quarto-dev/quarto-web/) and linked it to this PR

<details>
<summary>AI-assisted PR</summary>

- **AI tool used**: Claude Code
- **Codebase grounding**: local clone, the repository's `.claude/` rules and `llm-docs/`
- **Human review**: I have reviewed, tested, and verified the AI-generated content before submitting. During review, I found that typst files had some of their reference numbers misaligned and with a different font than the rest. I had Claude fix this.

  <!-- before / after screenshots -->

Note: autonomous AI agents submitting PRs without human oversight are not permitted — see the [Code of Conduct](CODE_OF_CONDUCT.md).

</details>
