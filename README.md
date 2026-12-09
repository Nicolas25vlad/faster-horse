<p align="center">
  <img src="assets/banner.svg" alt="Faster Horse — Build the car, not a faster horse." width="100%">
</p>

<h3 align="center">The problem behind the prompt.</h3>

Your coding agent can build exactly what you ask for and still solve the wrong problem.

Sometimes you ask for a faster horse because you don't know a car is possible.

**Faster Horse** is an Agent Skill that helps AI agents look past a proposed implementation, recognize the desired outcome, and choose a better route when the evidence supports one. It also helps you write prompts that give agents room to do that.

It is not another orchestration framework. It is one skill, with no runtime dependencies.

## Install

Copy `skills/faster-horse/` into the skill directory supported by your agent. For an agent without skill support, use the compact instructions in [AGENTS.md](AGENTS.md).

OMP users can load it with `read("skill://faster-horse")`.

## Use

> Use faster-horse to rewrite this agent prompt. Keep the requirements, remove the bureaucracy, and optimize for useful autonomous progress.

Or invoke the skill directly during a project:

> Use faster-horse. I want smoother football gameplay, and I think I need to rewrite the physics engine.

The agent should first distinguish the desired result from the proposed rewrite. It should choose a simpler route if one can satisfy the same requirements.

## The difference

| Ordinary execution | Faster Horse |
| --- | --- |
| Implements the proposed solution | Understands the intended outcome |
| Asks about every uncertainty | Owns cheap, reversible decisions |
| Keeps trying the same blocked route | Changes strategy when evidence warrants it |
| Treats a large plan as progress | Delivers small, working increments |
| Claims completion | Shows evidence of useful results |

Faster Horse does not authorize ignoring requirements. It improves the route, not the user's destination.

## One skill, two uses

- **Prompt design:** turn a vague idea or defensive prompt into a clear, adaptable mission for another agent.
- **Execution:** recognize poor assumptions, investigate relevant alternatives, and deliver useful software within the approved scope.

## Inspired by Ponytail

[Ponytail](https://github.com/DietrichGebert/ponytail) encourages agents to write less unnecessary code. Faster Horse encourages them to avoid solving the wrong problem in the first place. They are independent, complementary projects.

Read the [skill](skills/faster-horse/SKILL.md), [rationale](docs/rationale.md), and [examples](examples/before-after.md).

## Status

Experimental v0.1. The principles are a hypothesis about improving agent autonomy, not a demonstrated benchmark result.

Try the [lightweight A/B evaluation](examples/evaluation.md) with your own model, harness and project. Compare useful artifacts, time to first result, token consumption, interruptions and constraint violations against a baseline without the skill. Contributions and reproducible comparisons are welcome.

MIT licensed.
