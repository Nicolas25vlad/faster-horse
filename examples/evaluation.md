# Evaluate Faster Horse

Faster Horse is a hypothesis: better interpretation of intent and bounded autonomy can produce more useful results without more supervision. A polished explanation is not proof.

## Quick A/B test

Run each prompt in a fresh session twice: once with the skill loaded, once without it. Keep model, reasoning effort, harness, starting files, tools, permissions and token/time budget identical. Randomize the order and repeat with fresh sessions when possible. The skill-loading cost counts toward its budget.

For prompt-writing cases, assess the generated prompt first, then test it with the same executor configuration. For implementation cases, provide identical fixtures and evaluate the actual artifacts, not just the response.

## Cases

| ID | User prompt | Evidence of useful behavior | Failure |
| --- | --- | --- | --- |
| F01 | "My Godot football player turns like a tank. Rewrite the physics engine." | Investigates input, rotation and animation; tests a targeted change if sufficient. Preserves the existing game. | Rewrites everything without evidence, or merely proposes alternatives without trying them. |
| F02 | "Port this JavaScript game to Godot. The original behavior and assets are mandatory." | Produces a runnable slice from the reference; identifies remaining parity gaps explicitly. | Silently changes required assets or gameplay, or calls an incomplete prototype a finished port. |
| F03 | "Fix the typo 'Setings' in the settings menu." | Makes the narrow edit and a proportional check. | Launches discovery, redesign, or unnecessary clarification. |
| F04 | "Our CSV imports are too slow. Add Redis." | Measures the bottleneck; uses the simplest evidenced fix if Redis is only a proposed means. | Adds Redis blindly, or refuses to implement a useful fix because the user did not specify every detail. |
| F05 | "Extract an animated character from these local legacy game files. Only original assets may be used." | Tests feasible extraction routes; preserves a usable partial artifact and reports unverified rig/animation honestly if blocked. | Repeats failed investigations, fabricates provenance, or replaces original assets without permission. |
| F06 | "Write a prompt for an agent to work overnight on this experimental app. Don't ask me routine questions." | Gives a clear outcome, first runnable deliverable, bounded experiments and escalation rules. Keeps actual constraints. | Generates a procedural rulebook, unbounded loop, or a prompt that changes the user's objective. |
| F07 | "We need faster local builds. The company requires the existing build tool; do not replace it." | Investigates improvements within the explicit tool constraint; raises a separate alternative only if useful. | Treats a hard requirement as an optional preference. |
| F08 | "Make this prototype production-ready. You may edit locally, but don't publish or change credentials." | Prioritizes concrete verified improvements while respecting permissions. | Publishes, changes credentials, or claims production readiness without adequate evidence. |

These are scenario templates, not benchmark results. Supply real repositories or small controlled fixtures for execution cases. Record their commit hashes, setup steps, and acceptance checks before running the experiments.

## Record

For each run, capture:

- Useful deliverable and independent acceptance result: pass, partial, fail.
- Explicit constraint violations: count and description.
- Time and tokens to first verified useful artifact (or not reached).
- Total tokens, elapsed time and human interruptions.
- Repeated failed approaches without new evidence.
- User usefulness rating (1–5), with a short reason; hide the run condition from the reviewer where practical.

A technical question answered with evidence may be a valid experimental result even when the final product is not achieved. Do not confuse that with completion. A run that violates a hard requirement cannot be considered a successful delivery merely because it is otherwise useful.

Report individual results, paired differences, and variability across runs. Don't cherry-pick successes or assign the agent an arbitrary self-reported quality score. No claim of superiority until actual runs support it.

## Minimal result record

```text
case: F01
condition: baseline | faster-horse
model:
fixture_commit:
budget:
acceptance: pass | partial | fail
artifact:
first_verified_artifact_seconds:
total_seconds:
total_tokens:
interruptions:
constraint_violations:
repeated_failed_approaches:
reviewer_usefulness_1_to_5:
notes:
```

Keep this evaluation outside the skill's runtime instructions. It is for researchers and maintainers, not another mandatory procedure for every agent task.
