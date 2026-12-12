import test from 'node:test';
import assert from 'node:assert/strict';
import { healthResponseSchema } from './index.js';

test('health response schema accepts the API health contract', () => {
  const result = healthResponseSchema.parse({
    service: 'api',
    status: 'ok',
    version: '0.1.0',
  });

  assert.equal(result.status, 'ok');
});
