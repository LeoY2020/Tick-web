---
title: Architecture
description: The goal and task-tree model, the four task states, and the recursive progress engine shared by every platform.
navLabel: Architecture
order: 4
---

Tick is built around one product model that every platform implements in its own language. The model is small enough to describe completely, which is why six native clients can stay aligned without sharing code.

## Goals and the unlimited task tree

A goal is the top-level unit. It has a name, a colour, an icon, a start date, an end date and a countdown. Everything else belongs to a goal.

Inside a goal, tasks form a tree with no fixed depth. A task can contain tasks, and those tasks can contain more tasks. There is no separate project layer and no limit that forces a user to flatten their plan. The tree is the plan.

Each task carries a stable identifier, a parent reference, a title, an ordering position and a state. Moving a task means changing its parent reference and its position; the subtree moves with it.

## Two kinds of tasks

Tick distinguishes two task types:

- **Single tasks** represent one unit of work. They are either done or not done.
- **Progress tasks** aggregate the work of their children. Their percentage is derived, not entered by hand.

A progress task can still be marked directly in the interface, but the engine treats its completion as a function of its descendants. This is what allows a parent to reflect the real state of a large body of work without manual bookkeeping.

## Four states

Tasks have four display states:

1. **Unfinished** — work remains.
2. **Completed** — the task is done.
3. **Semi-completed** — a progress task has some completed descendants but is not finished.
4. **Deleted** — the task is in the deletion state, separated from active work.

The semi-completed state is not a cosmetic flag. It is the visible result of partial completion in a subtree. The deleted state is also part of the model rather than an immediate destructive removal, which gives the interface room to confirm and recover.

## Recursive progress: two counting modes

The progress engine walks the tree recursively. It supports two statistics modes:

- **All tasks** — every descendant counts toward the percentage, including parent tasks.
- **Leaf tasks only** — only terminal tasks count, so grouping nodes do not dilute the result.

The mode is a property of how progress is calculated, not a different tree. A goal with many nested groups can report meaningful progress in leaf mode while keeping the structural view intact.

Progress is recalculated when a task state changes. The calculation is bottom-up: leaves resolve first, then their parents, then the goal. The engine is deterministic, so the same tree always produces the same percentage.

## Parent takeover by children

A parent task can be taken over by its children. When that happens, the parent no longer presents itself as an independently checkable item; its state is owned by the subtree. This prevents a contradictory display where a parent looks complete while a child is unfinished, or the reverse.

The takeover rule is intentionally simple:

- A parent with children and takeover enabled derives its state from descendants.
- A parent without children behaves like a single task.
- Removing the last child returns ownership to the parent.

This rule is shared across platforms even though the implementations are separate.

## Notifications and repetition

Reminders are local notifications. Repetition supports daily, weekly, monthly and custom weekday schedules. The scheduling layer is platform-specific, but the repetition definitions are part of the shared product model, so a weekly reminder means the same thing on every client.

## AI as an assistant, not the model owner

AI features generate task trees, hold multi-turn conversations inside a goal and parse attachments. They do not replace the task model. Generated tasks enter the same tree, obey the same states and are calculated by the same progress engine. Deleting an AI-generated task is no different from deleting one created by hand.

## What is intentionally not shared

There is no shared database schema, no shared networking layer, no shared account system and no shared UI framework. Each platform owns its storage and its presentation. The alignment comes from the model and from the test expectations around it, not from a common binary.
