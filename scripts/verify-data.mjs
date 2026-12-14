import { build } from 'esbuild';
import { fileURLToPath, URL } from 'node:url';
import path from 'node:path';
import fs from 'node:fs';
import os from 'node:os';

const rootDir = fileURLToPath(new URL('..', import.meta.url));
const outFile = path.join(os.tmpdir(), `king-verify-data-${Date.now()}.mjs`);

const entrySource = `
  import { documentaryDataset } from '@/data/index.ts';
  import { validateDatasetIntegrity } from '@/lib/validateData.ts';

  const failures = validateDatasetIntegrity(documentaryDataset);
  if (failures.length > 0) {
    console.error('\\n[verify:data] Dataset integrity check FAILED:');
    for (const f of failures) {
      console.error(\`  - [\${f.collection}] \${f.entityId}: \${f.reason}\`);
    }
    process.exit(1);
  }
  console.log(
    \`[verify:data] OK — \${documentaryDataset.chapters.length} chapters, \${documentaryDataset.sources.length} sources, \${documentaryDataset.mediaItems.length} media items verified.\`
  );
`;

try {
  await build({
    stdin: {
      contents: entrySource,
      resolveDir: rootDir,
      loader: 'ts',
    },
    bundle: true,
    platform: 'node',
    format: 'esm',
    outfile: outFile,
    alias: {
      '@': path.join(rootDir, 'src'),
    },
    loader: {
      '.svg': 'text',
      '.webp': 'text',
      '.avif': 'text',
      '.png': 'text',
      '.jpg': 'text',
    },
    logLevel: 'silent',
  });

  await import(`file://${outFile.replace(/\\/g, '/')}`);
} finally {
  if (fs.existsSync(outFile)) {
    fs.unlinkSync(outFile);
  }
}
