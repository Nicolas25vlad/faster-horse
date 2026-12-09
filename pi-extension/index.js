import { defaultEnabled, readInstructions } from '../hooks/instructions.mjs';

const key = 'faster-horse';
const entryType = 'faster-horse-mode';

export default function fasterHorse(pi) {
  let enabled = defaultEnabled();
  let instructions;
  try {
    instructions = readInstructions();
  } catch (error) {
    console.error('Faster Horse: cannot load skill:', error.message);
    return;
  }

  function status(ctx) {
    ctx?.ui?.setStatus?.(key, enabled ? 'FH: on' : undefined);
  }

  function restore(_event, ctx) {
    const entries = ctx?.sessionManager?.getBranch?.() ?? ctx?.sessionManager?.getEntries?.() ?? [];
    const saved = [...entries].reverse().find(e => e?.type === 'custom' && e.customType === entryType && typeof e.data?.enabled === 'boolean');
    enabled = saved?.data.enabled ?? defaultEnabled();
    status(ctx);
  }

  for (const event of ['session_start', 'session_tree', 'session_switch', 'session_branch']) {
    pi.on(event, restore);
  }

  pi.registerCommand(key, {
    description: 'Faster Horse: on | off | status',
    handler: async (args, ctx) => {
      const mode = String(args ?? '').trim().toLowerCase();
      if (mode === 'on' || mode === 'off') {
        enabled = mode === 'on';
        pi.appendEntry(entryType, { enabled });
        status(ctx);
      } else if (mode && mode !== 'status') {
        ctx?.ui?.notify?.('Usage: /faster-horse on|off|status', 'warning');
        return;
      }
      ctx?.ui?.notify?.('Faster Horse: ' + (enabled ? 'on' : 'off'), 'info');
    },
  });

  pi.on('before_agent_start', event => {
    // Use a named section when available; avoid repeated copies.
    const sections = event?.systemPromptOptions?.sections;
    if (sections && typeof sections === 'object') {
      if (enabled) sections[key] = instructions;
      else delete sections[key];
      return;
    }

    const prompt = event?.systemPrompt;
    if (Array.isArray(prompt)) {
      const base = prompt.filter(part => part !== instructions);
      return { systemPrompt: enabled ? [...base, instructions] : base };
    }

    const suffix = '\n\n' + instructions;
    let base = typeof prompt === 'string' ? prompt : '';
    while (base.endsWith(suffix)) base = base.slice(0, -suffix.length);
    if (base === instructions) base = '';
    return { systemPrompt: enabled ? (base ? base + suffix : instructions) : base };
  });
}
