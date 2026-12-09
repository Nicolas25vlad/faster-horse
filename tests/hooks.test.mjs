import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import extension from '../pi-extension/index.js';
import { readInstructions } from '../hooks/instructions.mjs';

const instructions = readInstructions();
const hook = fileURLToPath(new URL('../hooks/activate.mjs', import.meta.url));

test('lifecycle hook returns canonical instructions and valid event JSON', () => {
  for (const event of ['SessionStart', 'SubagentStart']) {
    const result = spawnSync(process.execPath, [hook, event], { encoding: 'utf8', env: { ...process.env, FASTER_HORSE: '1' } });
    assert.equal(result.status, 0, result.stderr);
    assert.deepEqual(JSON.parse(result.stdout), { hookSpecificOutput: { hookEventName: event, additionalContext: instructions } });
  }
});

test('disabled or unsupported hook emits empty JSON', () => {
  for (const [event, flag] of [['SessionStart', '0'], ['Unknown', '1']]) {
    const result = spawnSync(process.execPath, [hook, event], { encoding: 'utf8', env: { ...process.env, FASTER_HORSE: flag } });
    assert.equal(result.status, 0, result.stderr);
    assert.deepEqual(JSON.parse(result.stdout), {});
  }
});

test('Pi/OMP adapter preserves context, deduplicates and restores mode', async () => {
  const events = new Map(), commands = new Map(), entries = [];
  const pi = {
    on: (name, handler) => events.set(name, handler),
    registerCommand: (name, command) => commands.set(name, command),
    appendEntry: (customType, data) => entries.push({ type: 'custom', customType, data }),
  };
  const ctx = { sessionManager: { getBranch: () => entries } };
  extension(pi);
  const command = commands.get('faster-horse').handler;
  const before = events.get('before_agent_start');
  await command('on', ctx);
  const first = before({ systemPrompt: 'base' }).systemPrompt;
  assert.equal(first, 'base\n\n' + instructions);
  assert.equal(before({ systemPrompt: first }).systemPrompt, first);
  assert.deepEqual(before({ systemPrompt: ['base', instructions] }).systemPrompt, ['base', instructions]);
  const sections = { other: 'keep' };
  before({ systemPromptOptions: { sections } });
  assert.equal(sections['faster-horse'], instructions);
  assert.equal(sections.other, 'keep');
  await command('off', ctx);
  before({ systemPromptOptions: { sections } });
  assert.deepEqual(sections, { other: 'keep' });
  assert.deepEqual(before({ systemPrompt: ['base', instructions] }).systemPrompt, ['base']);
  assert.equal(before({ systemPrompt: first }).systemPrompt, 'base');
  extension(pi);
  events.get('session_start')({}, ctx);
  assert.equal(events.get('before_agent_start')({ systemPrompt: 'base' }).systemPrompt, 'base');
  await commands.get('faster-horse').handler('on', ctx);
  events.get('session_switch')({}, ctx);
  assert.equal(events.get('before_agent_start')({ systemPrompt: 'base' }).systemPrompt, first);
});
