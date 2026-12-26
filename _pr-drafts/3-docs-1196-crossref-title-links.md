Repository: `quarto-dev/quarto-web` (local clone `D:\quarto-web`)
Branch: `docs/1196-crossref-title-links`
Title: Document section titles and equation names as link text

---

Documents quarto-dev/quarto-cli#15249 (closes quarto-dev/quarto-cli#1196 and quarto-dev/quarto-cli#4532 there), new in 1.11.

Adds a "Titles as Link Text" subsection at the end of the References section of `docs/authoring/cross-references.qmd`, marked with `{{< prerelease-callout 1.11 >}}`:

- An empty link to a section, `[](#sec-introduction)`, shows the section's title.
- An equation's new `name` attribute, `{#eq-energy name="..."}`, is shown by `[](#eq-energy)`; an equation without a name falls back to "Equation 1".
- It works in all formats and across chapters of a book; links with their own text and `@sec-…` references are unchanged.

The example is shown as source with a Syntax/Output table, not rendered live, so the page renders the same before and after the quarto-cli PR is merged.

The page uses the Jupyter engine, so `_freeze/docs/authoring/cross-references/execute-results/html.json` is updated too. The plot image in the freeze is unchanged (my local re-render produced a byte-different but equivalent PNG, which I left out).

This PR and #2327 (labels on rows of multi-row equations) edit different sections of the same page, so the `.qmd` changes merge cleanly, but both regenerate the page's freeze file, which will conflict. Whichever PR merges second needs its freeze regenerated with both sections; I'll do that once the first one is merged.

Rendered and checked locally with a dev build of the quarto-cli branch.

<details>
<summary>AI-assisted PR</summary>

- **AI tool used**: Claude Code
- **Codebase grounding**: local clones of quarto-cli and quarto-web, quarto-web's README and `_style-guide.md`
- **Human review**: I have reviewed, tested, and verified the AI-generated content before submitting.

</details>

🤖 Generated with [Claude Code](https://claude.com/claude-code)
