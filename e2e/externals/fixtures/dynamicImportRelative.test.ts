import { expect, it } from '@rstest/core';
import { fetchStrings } from './test-pkg/dynamicImportReexport';

it('should resolve dynamic import relative to source module, not test file', async () => {
  const mod = await fetchStrings('en-us');
  expect(mod.default.greeting).toBe('Hello');
});
