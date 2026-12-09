import { readFileSync } from 'node:fs';

export function readInstructions() {
  const skill = readFileSync(new URL('../skills/faster-horse/SKILL.md', import.meta.url), 'utf8');
  return 'FASTER HORSE MODE ACTIVE\n\n' + skill.replace(/^---\r?\n[\s\S]*?\r?\n---\s*/, '').trim();
}

export const defaultEnabled = () => process.env.FASTER_HORSE !== '0';
