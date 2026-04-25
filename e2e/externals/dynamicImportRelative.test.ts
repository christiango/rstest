import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { beforeAll, describe, it } from '@rstest/core';
import fse from 'fs-extra';
import { runRstestCli } from '../scripts/';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

describe('dynamic import with template literal in bundled dependency', () => {
  beforeAll(() => {
    fse.copySync(
      join(__dirname, './fixtures/test-dynamic-import'),
      join(__dirname, './fixtures/test-pkg/node_modules/test-dynamic-import'),
    );
  });

  it('should resolve relative dynamic import paths against the source module, not the test file', async () => {
    const { expectExecSuccess } = await runRstestCli({
      command: 'rstest',
      args: [
        'run',
        './fixtures/dynamicImportRelative.test.ts',
        '-c',
        './fixtures/rstest.dynamicImport.config.mts',
      ],
      options: {
        nodeOptions: {
          cwd: __dirname,
        },
      },
    });

    await expectExecSuccess();
  });
});
