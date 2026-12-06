---
title: Install and build
description: Install Tick on each supported platform, run a local build, and understand the Windows and HarmonyOS exceptions.
navLabel: Install & build
order: 1
---

Tick ships as six independent native projects. There is no shared runtime, no package manager abstraction and no cross-platform shell. You clone the repository once, then open the directory that matches the machine you are building on. Each directory contains its own project file, dependency manifest and build instructions.

## What you need before you start

- A clone of `https://github.com/LeoY2020/Tick`.
- The official toolchain for at least one target platform.
- Network access for the first dependency restore.

Every platform directory is self-contained. Building Android does not require Xcode, and building the Qt client does not require the Android SDK. The only shared asset is the project icon at the repository root.

## iOS and macOS

Both Apple targets use Swift and SwiftUI and are opened in Xcode.

1. Open `ios/` or `macos/` in Xcode.
2. Select the app scheme.
3. Choose a simulator or a connected device.
4. Run the build.

A local run uses the development signing identity configured in Xcode. The repository's CI produces an unsigned `.ipa` for iOS and an unsigned macOS app, which is expected: CI cannot access your team's signing certificate. If you need to install a signed build on a physical iPhone, select your own team in the Xcode project settings before running.

The macOS workflow additionally packages an unsigned DMG with an `Applications` symlink so the artifact can be mounted and inspected.

## Android

The Android client is a Gradle project written in Kotlin with Jetpack Compose.

```bash
cd android
./gradlew assembleDebug
```

On Windows, use `gradlew.bat assembleDebug` from the same directory. A debug APK is written under `android/app/build/outputs/apk/debug/`. Unit tests run with `./gradlew test`. The Android build uses the Material 3 libraries and the Material 3 Expressive components; the eight visual skins are compile-time themes, not separate applications.

If Gradle reports a missing SDK, install the platform requested by the project through Android Studio's SDK Manager, or point `ANDROID_HOME` at an existing SDK installation.

## Windows

The Windows client is a WinUI 3 application written in C# and targeting .NET 8.

```bash
dotnet build windows/
```

You do **not** need a local .NET or WinUI toolchain to obtain a Windows build. The `windows-build.yml` workflow compiles the project on a `windows-latest` runner and publishes the Release output as a CI artifact. This is the recommended route if you only need to try the app or verify a pull request.

A local build requires the .NET 8 SDK and the Windows App SDK workload. Visual Studio is optional; the command-line build is sufficient.

## HarmonyOS

HarmonyOS is the one target that cannot be built on a public CI runner. The toolchain depends on Huawei's closed-source DevEco Studio and SDK, which are not redistributable in a public workflow.

1. Install DevEco Studio 5 on a machine that meets Huawei's requirements.
2. Open the `harmonyos/` directory as a project.
3. Let the IDE resolve the HarmonyOS SDK.
4. Build the HAP from the IDE.

The repository's README for `harmonyos/` documents the expected project configuration. If you do not have DevEco Studio, use another platform build; the shared product behaviour is documented in the architecture guide.

## Linux

The Linux client is a C++ application built with Qt 6 and CMake. Install the Qt 6 development packages, a C++ compiler and CMake for your distribution, then run:

```bash
cmake -S linux -B linux/build
cmake --build linux/build
```

On Debian and Ubuntu the Qt 6 base and declarative packages are required. On Arch, install the matching `qt6` packages from the official repositories. On Red Hat based distributions, enable the Qt 6 module before building. The client adapts to the active GNOME or KDE theme rather than shipping a fixed desktop palette.

## Use the CI builds when a local toolchain is unavailable

The repository includes a workflow for iOS, macOS, Android, Windows and Linux. Pushing to the main branch or opening a pull request triggers the matching builds. Each run uploads its artifact, and the artifact is the fastest way to test a change without installing a full native toolchain.

HarmonyOS is intentionally excluded from this list. See the platform guide for the exact artifact produced by each workflow, and the download page for how to retrieve build outputs.

## Common problems

- **Signing errors on Apple platforms.** CI builds are unsigned. Local device installs need a development team.
- **Android SDK version mismatch.** Install the compile SDK requested by the Gradle files instead of changing the project to match an older SDK.
- **Qt not found on Linux.** Install the development package, not only the runtime library, and rebuild from a clean `linux/build` directory.
- **HarmonyOS project will not sync.** Confirm that DevEco Studio 5 is installed and that the HarmonyOS SDK is available; a generic IntelliJ installation will not work.
