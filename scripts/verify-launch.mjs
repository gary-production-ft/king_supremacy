import { build } from 'esbuild';
import { fileURLToPath, URL } from 'node:url';
import path from 'node:path';
import fs from 'node:fs';
import os from 'node:os';

const rootDir = fileURLToPath(new URL('..', import.meta.url));
const outFile = path.join(os.tmpdir(), `king-verify-launch-${Date.now()}.mjs`);

const entrySource = `
  import { documentaryDataset } from '@/data/index.ts';
  import { validateDatasetIntegrity } from '@/lib/validateData.ts';

  const failures = validateDatasetIntegrity(documentaryDataset);
  const blockers = failures.map((f) => \`[\${f.collection}] \${f.entityId}: \${f.reason}\`);

  for (const media of documentaryDataset.mediaItems) {
    if (media.rights === 'placeholder' || media.rights === 'pending-approval') {
      blockers.push(\`[mediaItems] \${media.id}: Asset with rights "\${media.rights}" must be replaced or approved before launch.\`);
    }
  }

  const collections = [
    ['chapters', documentaryDataset.chapters],
    ['releases', documentaryDataset.releases],
    ['tracks', documentaryDataset.tracks],
    ['collaborations', documentaryDataset.collaborations],
    ['mediaItems', documentaryDataset.mediaItems],
    ['videos', documentaryDataset.videos],
    ['milestones', documentaryDataset.milestones],
  ];

  for (const [name, items] of collections) {
    for (const item of items) {
      if (item.verificationStatus === 'unverified') {
        blockers.push(\`[\${name}] \${item.id}: Unverified item cannot ship in public launch build.\`);
      }
    }
  }

  if (blockers.length > 0) {
    console.error('\\n[verify:launch] LAUNCH GATE FAILED — Open blockers:');
    for (const b of blockers) {
      console.error(\`  - \${b}\`);
    }
    process.exit(1);
  }

  console.log('[verify:launch] PASSED — Zero placeholders and zero unverified items.');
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
