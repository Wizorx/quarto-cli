/*
 * front-matter-crossref.test.ts
 *
 * Copyright (C) 2026 Posit Software, PBC
 */

import { assertEquals } from "testing/asserts";
import { yamlValidationUnitTest } from "./utils.ts";
import { getFrontMatterSchema } from "../../../src/core/lib/yaml-schema/front-matter.ts";
import { readAndValidateYamlFromMappedString } from "../../../src/core/lib/yaml-schema/validated-yaml.ts";
import { asMappedString } from "../../../src/core/lib/mapped-text.ts";

const cases: [string, string, boolean][] = [
  ["eq-ref-parens true", "crossref:\n  eq-ref-parens: true\n", true],
  ["eq-ref-parens false", "crossref:\n  eq-ref-parens: false\n", true],
  ["eq-ref-parens wrong type", "crossref:\n  eq-ref-parens: always\n", false],
];

for (const [name, yaml, valid] of cases) {
  yamlValidationUnitTest(`front matter crossref ${name}`, async () => {
    const schema = await getFrontMatterSchema();
    const { yamlValidationErrors } = await readAndValidateYamlFromMappedString(
      asMappedString(`title: Page\n${yaml}`),
      schema,
    );
    assertEquals(yamlValidationErrors.length === 0, valid, yaml);
  });
}
