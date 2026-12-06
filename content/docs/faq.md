---
title: Frequently asked questions
description: Straight answers about licensing, data location, sync, native UI choices, HarmonyOS builds and AI providers.
navLabel: FAQ
order: 7
---

## Do I need to pay to use Tick?

No. Tick is free and open source under the MIT license. There is no account to create, no trial timer and no feature gate in the clients. The documentation site is static and does not sell anything.

## Where is my data stored?

On your device. iOS and macOS use SwiftData with iCloud synchronisation, Android uses Room, Linux uses SQLite, and Windows and HarmonyOS use their platform's local application storage. The project does not operate a database that receives your goals.

## Can I build my own sync service?

You can, because the clients and the data model are open source. It is not a supported feature today, and there is no Tick-hosted endpoint to connect to. If you implement one, preserve stable task identifiers and the four task states, otherwise progress relationships will not survive a round trip.

## Why not use one shared UI framework?

Because Tick is explicitly a native application on every platform. A shared framework would flatten the differences between Apple's Human Interface Guidelines, Material 3, Fluent Design, HarmonyOS Design and the GNOME or KDE conventions. The project accepts more implementation work in exchange for interfaces that feel correct on each system.

The parts that are shared are the product rules, not the widgets: goals, the unlimited task tree, task types, states and progress calculation.

## How do I compile HarmonyOS?

Install DevEco Studio 5, open the `harmonyos/` directory and build the HAP from the IDE. The HarmonyOS SDK is closed-source, so a public GitHub Actions runner cannot compile it. The project does not provide a remote HarmonyOS build service. See the install guide for the complete sequence.

## Do I need .NET installed to get a Windows build?

No. The Windows workflow compiles the WinUI 3 project on a `windows-latest` runner and uploads the Release output. A local build is useful when you are changing Windows code, but it is not required to try the application or to verify that a pull request compiles.

## Which AI models can I use?

On iOS and macOS, Apple Intelligence is available through FoundationModels without an API key on supported devices. On Android and Linux you connect your own OpenAI-compatible endpoint. Windows and HarmonyOS expose optional native entry points, and the request still goes to a provider you configure unless the platform path is available.

The supported provider families include Qwen, DeepSeek, ChatGPT, Yuanbao, Claude, Gemini, GLM, Kimi, Wenxin, Grok, StepFun and MiniMax, plus any custom endpoint that follows the OpenAI-compatible chat protocol.

## How do the eight Android skins work?

They are compile-time themes over one Kotlin codebase. A build contains one skin. Identifiers such as `emerald` and `glass-orange` stay stable across releases while display names can be translated. Glass Orange is the only skin that uses a translucent material. The full list is on the Android skins page.

## Where can I download a build?

Build outputs come from the repository's GitHub Actions workflows. iOS, macOS, Android, Windows and Linux each have a workflow that uploads an artifact when the main branch is updated or a pull request is opened. HarmonyOS builds are produced locally in DevEco Studio. The download page explains which artifact belongs to which platform.

## How do I contribute?

Start with the contributing guide. Create a focused branch, follow the commit convention, run the relevant platform tests and open a pull request. The project follows the repository's Code of Conduct, linked from the footer of every page.

## Is there a hosted version or a web account?

No. The clients are native applications and the data stays local or in iCloud on Apple platforms. This documentation site is a static export with no login, no database and no API routes.
