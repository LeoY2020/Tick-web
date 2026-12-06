---
title: Platform guide
description: The engineering structure, dependencies and build output of all six Tick implementations.
navLabel: Platform guide
order: 2
---

Tick is organised as six native projects in one repository. Each directory is a complete application with its own build system, dependency manifest and design language. The goal is not to hide platform differences behind a shared UI layer, but to make each platform feel like it belongs there.

## Why six directories

A single cross-platform framework would force every platform into the same widget set, the same navigation model and the same spacing rules. Tick instead implements the same product model six times:

- Apple platforms follow the Human Interface Guidelines.
- Android follows Material 3, including the Expressive component set.
- Windows follows the Fluent Design System.
- HarmonyOS follows HarmonyOS Design.
- Linux follows the active GNOME or KDE theme.

The shared part is the product definition: goals, an unlimited task tree, four task states, recursive progress and AI assistance. The presentation is deliberately native.

## iOS

`ios/` is a Swift and SwiftUI application. The project uses SwiftData for local persistence with iCloud synchronisation, and the FoundationModels framework for Apple Intelligence on supported devices. The build output is an unsigned `.ipa` plus test results from the `ios-build.yml` workflow.

## macOS

`macos/` is a separate Swift and SwiftUI application rather than a Catalyst port. It shares the data model approach with iOS, uses SwiftData with iCloud, and exposes Apple Intelligence through FoundationModels. The `macos-build.yml` workflow produces an unsigned app and packages a DMG with an `Applications` symlink.

## Android

`android/` is a Kotlin application built with Jetpack Compose. It uses Room for persistence and ships eight compile-time skins under one codebase. The `android-build.yml` workflow runs on `ubuntu-latest`, produces a debug APK and executes unit tests.

The Android project has recently moved to the Material 3 Expressive component set, including the extended floating action button, loading indicator, floating toolbar, split button, carousel and MaterialShapes. These are library-level choices; they do not create separate product variants.

## Windows

`windows/` is a C# application built with WinUI 3 on .NET 8 and styled with Fluent Design. It persists data in the local application data folder. The `windows-build.yml` workflow runs on `windows-latest` and publishes a Release build. Because the build is entirely cloud-based, a contributor can verify Windows changes without installing the .NET SDK locally.

## HarmonyOS

`harmonyos/` is an ArkTS and ArkUI application. It follows HarmonyOS Design and keeps its own local storage. It cannot be compiled on a public runner because DevEco Studio and the HarmonyOS SDK are closed-source; the HAP is produced on a machine with DevEco Studio 5 installed. This is a toolchain constraint, not a missing feature.

## Linux

`linux/` is a C++ application using Qt 6 and CMake. It stores data in SQLite and adapts to the desktop theme instead of imposing a fixed palette. The `linux-build.yml` workflow runs on `ubuntu-latest` and publishes a Qt 6 executable.

## Comparing the outputs

| Platform | Directory | Language | Build output |
| --- | --- | --- | --- |
| iOS | `ios/` | Swift / SwiftUI | Unsigned `.ipa` + tests |
| macOS | `macos/` | Swift / SwiftUI | Unsigned app + DMG artifact |
| Android | `android/` | Kotlin / Compose | Debug APK + unit tests |
| Windows | `windows/` | C# / WinUI 3 | Release build on .NET 8 |
| HarmonyOS | `harmonyos/` | ArkTS / ArkUI | HAP built in DevEco Studio |
| Linux | `linux/` | C++ / Qt 6 | Qt 6 executable |

The platform matrix on the home page is generated from the same structured data as this table. If a workflow, runner or artifact changes in the repository, the data file is updated once and every page follows.
