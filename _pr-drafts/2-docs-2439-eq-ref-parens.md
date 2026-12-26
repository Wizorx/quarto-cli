Repository: `quarto-dev/quarto-web` (local clone `D:\quarto-web`)
Branch: `docs/2439-eq-ref-parens`
Title: Document the crossref eq-ref-parens option

---

Documents quarto-dev/quarto-cli#PR_2439 (closes quarto-dev/quarto-cli#2439 there), new in 1.11.

Adds an "Equation References" subsection to the References section of `docs/authoring/cross-reference-options.qmd`, marked with `{{< prerelease-callout 1.11 >}}`. It shows the `crossref: eq-ref-parens: true` option and what it does: "Equation (1)" instead of "Equation 1", "(1)" for `-@eq-…`, and `\eqref` in PDF output.

The page has no computations, so there is no `_freeze` change, and the example is a YAML snippet, so the page renders the same before and after the quarto-cli PR is merged.

Rendered and checked locally.

<details>
<summary>AI-assisted PR</summary>

- **AI tool used**: Claude Code
- **Codebase grounding**: local clones of quarto-cli and quarto-web, quarto-web's README and `_style-guide.md`
- **Human review**: <!-- confirm only after you have reviewed and tested: --> I have reviewed, tested, and verified the AI-generated content before submitting.

</details>

🤖 Generated with [Claude Code](https://claude.com/claude-code)
