---
title: Contributing
description: Branch flow, commit conventions, platform tests and the review checklist used by the Tick project.
navLabel: Contributing
order: 8
---

Tick welcomes contributions that respect the project's native-by-platform structure. A change that improves one client does not need to be mirrored into all six in a single pull request, but it should not break the shared product rules.

## Before you start

- Read the architecture page so the task model is clear.
- Check the platform guide for the directory you plan to touch.
- Search existing issues and pull requests for the same change.
- Keep the scope small. One concern per branch is easier to review and safer to merge.

## Branch flow

1. Fork the repository and clone your fork.
2. Create a branch from the current main branch.
3. Make the change in the matching platform directory.
4. Run the tests for that platform.
5. Open a pull request against main with a short description and the commands you ran.

Use a descriptive branch name, for example `android/skin-contrast` or `docs/install-harmonyos`. Avoid mixing unrelated platform changes in one branch; the CI matrix will run more jobs than the review needs.

## Commit messages

Commits follow a type and scope convention:

| Part | Examples |
| --- | --- |
| Type | `feat`, `fix`, `chore`, `ci`, `build`, `refactor` |
| Scope | `ios`, `macos`, `android`, `windows`, `harmonyos`, `linux`, `backup`, `release` |
| Subject | Short imperative description |

Examples from the repository:

```text
feat(android): adopt Material 3 Expressive components
fix(windows): keep deleted-state colour after rebuild
ci(android): install the required SDK platform
docs(install): explain the DevEco Studio requirement
```

The table above is a convention, not a parser. A clear message matters more than punctuation. If a change touches several platforms, list them in the scope, for example `fix(ios,macos): ...`.

## Tests by platform

- **iOS and macOS** — run the test target in Xcode or use the matching workflow. The CI job is the reference environment.
- **Android** — `cd android && ./gradlew test`, then `./gradlew assembleDebug` to confirm the app still packages.
- **Windows** — `dotnet build windows/` locally, or rely on the Windows workflow if the .NET SDK is not installed.
- **Linux** — configure and build with CMake, then run the project's tests if the directory provides them.
- **HarmonyOS** — build in DevEco Studio 5 and verify the affected screens manually; public CI cannot compile this target.

If a test cannot run on your machine, say so in the pull request instead of claiming it passed.

## Review checklist

- The change belongs to the platform it edits.
- The four task states still behave correctly.
- Progress calculation is unchanged unless the change is about progress.
- Stable identifiers, including Android skin ids, are preserved.
- No new network dependency is introduced without discussion.
- User-facing copy is translated consistently with the platform's existing languages.
- The relevant build or test command was run and its result is reported.

## Documentation changes

Documentation in this site is content-driven. Prose lives in Markdown with frontmatter; platform matrices, skins, AI tiers and changelog entries live in JSON and are validated at build time. A content change should update the appropriate file, not hard-code a second copy of the same fact in a page component.

## Code of Conduct

Participation is governed by the repository's Code of Conduct, linked in the footer of every page. Report unacceptable behaviour through the contact route described there. Technical disagreement is welcome; personal attacks are not.

## Licensing of contributions

By contributing, you agree that your contribution is licensed under the same MIT license as the project. Do not paste code from a project whose license is incompatible with MIT.
