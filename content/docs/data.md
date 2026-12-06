---
title: Data and backup
description: Where Tick stores goals and tasks on each platform, how backups work, and what is intentionally not in the cloud.
navLabel: Data and backup
order: 6
---

Tick is a local-first task manager. There is no Tick account, no hosted database and no server that stores your goals. Each platform uses its own native persistence layer, and any synchronisation that exists is provided by the operating system rather than by the project.

## Per-platform storage

| Platform | Storage | Notes |
| --- | --- | --- |
| iOS | SwiftData + iCloud | Local store with iCloud synchronisation |
| macOS | SwiftData + iCloud | Local store with iCloud synchronisation |
| Android | Room | Local SQLite-backed database |
| Windows | Local application data | WinUI 3 application data folder |
| HarmonyOS | Local application storage | Managed by the ArkUI application sandbox |
| Linux | SQLite | Local database file |

The implementations do not share a schema file. Each client owns its model and its migrations. The product rules are the same, but the storage engine is the one that fits the platform.

## What backup means here

Backup is a local operation. Tick exports the application data in a form the app can restore, and recent work changed the writer to use 3 KB chunks so that a larger task list does not hit a capacity limit during backup. That fix is part of the shared product behaviour even though it was implemented in the client that reported the problem.

On Apple platforms, iCloud synchronisation is the system-level continuity mechanism. It is not a Tick service and it does not create a Tick account. On Android, Linux, Windows and HarmonyOS, the backup file belongs to the user and can be stored wherever that platform allows.

## Why there is no built-in sync server

Running a sync service would require accounts, authentication, conflict resolution, storage and an operational team. It would also contradict the local-first design. Tick avoids that by keeping the data on the device and delegating cross-device continuity to iCloud on Apple platforms.

This means there is no "sign in to Tick" step and no dashboard that lists your devices. It also means there is no Tick-operated copy of your data to lose.

## Can I build my own sync?

Yes, in principle, but it is not a supported feature of the current clients. Because the data lives in an open-source application with a documented model, a contributor can implement an export and transport of their own. The documentation does not provide a hosted endpoint, and the project does not claim that a third-party sync service exists.

If you build one, treat goals and tasks as the source of truth, preserve stable task identifiers, and handle the four task states explicitly. A sync layer that only copies titles will lose progress relationships.

## Migrations

A schema change is a platform-specific migration. Apple clients migrate the SwiftData model, Android migrates Room, and Linux migrates SQLite. The repository's tests are the contract: a migration that breaks an existing store is a bug, not an acceptable path.

## Deleting data

Deleting a goal removes its subtree from the active store according to the client's confirmation flow. Individual tasks can enter the deleted state before permanent removal. Platform-level app data deletion, such as clearing Android application storage or removing the iOS app, removes the local store in the way that platform normally does.

## Privacy summary

- No Tick account.
- No Tick-hosted database.
- No analytics requirement in the documentation site.
- AI requests go either to the platform's model or to the endpoint you configure.
- Backups are files you control.
