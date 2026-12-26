Repository: `quarto-dev/quarto-web` (local clone `D:\quarto-web`)
Branch: `docs/2275-align-equation-labels`
Title: Document labels on rows of multi-row equations

---

Documents quarto-dev/quarto-cli#15245 (closes quarto-dev/quarto-cli#2275 there), new in 1.11.

Adds a "Multi-row Equations" subsection to the Equations section of `docs/authoring/cross-references.qmd`, marked with `{{< prerelease-callout 1.11 >}}`:

- Rows of `align`, `alignat`, `flalign`, `gather` and `eqnarray` can be labeled with `\label{eq-...}` and referenced with `@eq-...`.
- Labeled rows are numbered in sequence with other equations; unlabeled rows are not numbered.
- Limitations: no row labels in `multline` or starred environments; a trailing `#eq-` identifier takes precedence over row labels.

The example is shown as source and rendered live, so it needs a Quarto build that includes quarto-dev/quarto-cli#15245. Please merge this after that PR.

The page uses the Jupyter engine, so `_freeze/docs/authoring/cross-references/execute-results/html.json` is updated too. The plot image in the freeze is unchanged (my local re-render produced a byte-different but equivalent PNG, which I left out).

Rendered and checked locally with a dev build of the quarto-cli branch: the two labeled rows are numbered (2) and (3) after the page's existing equation (1), the middle row is unnumbered, and the references read "Equation 2" and "Equation 3".

<details>
<summary>AI-assisted PR</summary>

- **AI tool used**: Claude Code
- **Codebase grounding**: local clones of quarto-cli and quarto-web, quarto-web's README and `_style-guide.md`
- **Human review**: I have reviewed, tested, and verified the AI-generated content before submitting.

</details>

🤖 Generated with [Claude Code](https://claude.com/claude-code)
