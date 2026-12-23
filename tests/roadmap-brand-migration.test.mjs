import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readBackup } from '../src/features/roadmap/roadmaps.ts';

test('rebrand keeps original roadmap backups and progress', () => {
  const progress = { 'frontend-0': true };
  assert.deepEqual(readBackup({ app: 'DevToolkit Hub', progress }), progress);
  assert.deepEqual(readBackup({ app: 'DevWorkKit', progress }), progress);
  assert.deepEqual(readBackup({ app: 'RidhaStack', progress }), progress);
  assert.equal(readBackup({ app: 'unrelated project', progress }), null);
});
