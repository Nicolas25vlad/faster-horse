# Before and after

## Football gameplay

**Before:** Rewrite the entire physics engine because movement feels stiff.

**After:** Improve responsive movement. Inspect input, rotation, and animation timing; test the smallest effective change; keep existing controls. Rewrite the engine only if evidence shows it is necessary.

**Why it helps:** It names the gameplay outcome and preserves controls while leaving the rewrite available if the evidence supports it.

## Greenfield autonomous shift

**Before:** Work all night, load every skill, never use provisional implementations, and reach 90/100.

**After:** Deliver the highest-value runnable slice. Choose techniques autonomously, change strategy if blocked, and leave evidence with a concise report.

**Why it helps:** It replaces arbitrary process demands and invented scores with a useful deliverable and observable evidence.

## Faithful migration

**Before:** Translate literally and verify everything exhaustively after every tiny edit.

**After:** Preserve original behavior and assets as hard requirements. Build an early runnable slice, allow clearly labeled temporary experiments, verify parity progressively, and never silently downgrade final requirements.

**Why it helps:** It maintains fidelity while finding integration problems early and avoiding repeated low-value checks.

## Counterexample: a typo

A clear ticket to fix a specific typo needs no domain research or reinterpretation. Just fix it.
