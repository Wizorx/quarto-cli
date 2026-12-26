Title: Cross-reference hover previews show raw TeX when the referencing page has no math

<!-- Bug report form (https://github.com/quarto-dev/quarto-cli/issues/new?template=bug_report.yml). Paste each section into the matching field. -->

---

### I have:

- [x] searched the issue tracker for similar issues
- [ ] installed the latest version of [Quarto CLI](https://github.com/quarto-dev/quarto-cli/releases/latest) <!-- TODO: check the repro with your installed release before ticking this -->
- [x] formatted my issue following the [Bug Reports guide](https://quarto.org/bug-reports.html)

### Bug description

In a book, a chapter that has no math of its own doesn't load MathJax (or KaTeX). When it references a chapter, section or equation in another chapter that has math, the hover preview shows the math as raw TeX, e.g. `\[a^2 + b^2 = c^2 \tag{1.1}\]`.

Also with MathJax, on pages that do have math: the first hover preview of a chapter containing `\mathcal` is empty. Hovering again shows it. MathJax 4 loads the font data for `\mathcal` on first use, and the synchronous `MathJax.typeset` used for previews throws instead of waiting.

Possibly related: #15194 (unrendered math in footnote popups).

### Steps to reproduce

A book with three chapters:

`_quarto.yml`

```yaml
project:
  type: book

book:
  title: "Hover math"
  chapters:
    - index.qmd
    - with-math.qmd
    - no-math.qmd
```

`index.qmd`

```markdown
# Math chapter {#sec-math}

Inline math $\mathcal{A} = \int_0^1 x\,dx$ and a display equation:

$$
a^2 + b^2 = c^2
$$ {#eq-pythagoras}

## Math section {#sec-math-section}

Section math $\alpha + \beta$.
```

`with-math.qmd`

```markdown
# With math {#sec-with-math}

This chapter has math of its own, $e^{i\pi} = -1$.

See @sec-math, @sec-math-section and @eq-pythagoras.
```

`no-math.qmd`

```markdown
# No math {#sec-no-math}

This chapter has no math of its own.

See @sec-math, @sec-math-section and @eq-pythagoras.
```

1. `quarto render`
2. Open `_book/no-math.html` and hover "Chapter 1", "Section 1.1" and "Equation 1.1".
3. Open `_book/with-math.html` in a fresh tab and hover "Chapter 1".

The same happens with `html-math-method: katex` in step 2.

### Actual behavior

- Step 1: the book renders without errors.
- Step 2: all three previews show raw TeX (`\(\mathcal{A} = ...\)`, `\[a^2 + b^2 = c^2 \tag{1.1}\]`).
- Step 3: the first preview of Chapter 1 is empty.

### Expected behavior

Math in the previews is typeset, as it is when the referencing page has math of its own.

### Your environment

<!-- TODO: your installed Quarto version, OS and browser, e.g.
- Quarto 1.x.y
- Windows 11
- Edge / Chrome
-->

### Quarto check output

<!-- TODO: paste `quarto check` output from your installed release -->
