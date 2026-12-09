# Why Faster Horse?

## The Faster Horse Problem

People often describe a solution in the vocabulary they already have. A person who knows that a process is slow may ask for a faster version of the familiar tool, even when the real need could be met by changing the process or using a different tool. The horse-and-car story is a metaphor for this gap, not a verified historical quotation from Henry Ford.

An agent can implement a detailed request exactly and still fail at the job that matters. Literal compliance with an optional method is not the same as helping achieve the intended outcome. Avoid the opposite error too: routine, clear tasks should stay routine.

## Asymmetric expertise

A developer may be an expert in software engineering and still know little about animation timing, a particular game engine, or reverse engineering. Requiring that person to name the right subsystem before an agent can help makes the user carry the domain knowledge they asked the agent to supply. A capable agent should investigate what matters through established practice, relevant existing implementations, authoritative material, or a small experiment.

That does not make the agent an oracle. People may misdiagnose their needs, and models may confidently miss domain facts. The remedy is evidence: identify the uncertain assumption, use the cheapest informative check, and change course when what is observed disagrees with the proposed route. Research is useful when it can change a decision, not as ceremony.

## Bounded autonomy

Purpose and outcome belong to the user. Hard requirements and permissions set boundaries. Preferences guide trade-offs; strategy and implementation are often delegated. An agent can choose a reversible technical detail or test an alternative without asking permission for every step, but it cannot silently alter the goal, discard an explicit constraint, or cross a security, privacy, licensing, or authorization boundary.

This is why Faster Horse distinguishes a new route from a new destination. If the requested approach is a firm requirement, preserve it; a better alternative can be presented or tested separately when allowed. Autonomy should reduce decision overhead, not transfer ownership of the user's goals.

## Less defensive prompt accumulation

When an agent fails, it is tempting to add another rule, mandatory skill, review gate, score, or agent hierarchy. Some safeguards are essential, and multi-agent systems can be useful. But accumulated instructions can crowd out the mission, produce contradictory demands, and reward process over delivery. A compact prompt can state the outcome, constraints, delegated decisions, and evidence of success while leaving task-specific procedures to the task.

## Long-running work and evidence

A long session is not proof of progress. Useful indicators are verified artifacts and technical questions answered. When a route stalls, an agent should use new evidence to try a materially different method, narrow the immediate problem, or continue independent work. A useful partial delivery is honest if it is clearly distinguished from a finished result; pretending that activity equals completion helps nobody. One agent can investigate, implement, and validate in sequence without acting out an organization chart.

## A design hypothesis

Faster Horse is an untested design hypothesis, not a measured improvement claim. A controlled evaluation could compare the same model on the same tasks with and without the skill, holding budget and tools constant. Relevant outcomes might include useful verified results, time to first result, token use, interruptions, and constraint violations. Until such data exists, the project makes no empirical claim about superiority.
