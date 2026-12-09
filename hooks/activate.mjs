import { defaultEnabled, readInstructions } from './instructions.mjs';

const event = process.argv[2];
let output = {};
if (defaultEnabled() && ['SessionStart', 'SubagentStart'].includes(event)) {
  try {
    output = { hookSpecificOutput: { hookEventName: event, additionalContext: readInstructions() } };
  } catch (error) {
    console.error('Faster Horse: cannot load skill:', error.message);
  }
}
console.log(JSON.stringify(output));
