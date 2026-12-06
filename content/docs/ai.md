---
title: AI integration
description: How Tick embeds Apple Intelligence, exposes optional platform entry points, and supports self-configured OpenAI-compatible models.
navLabel: AI integration
order: 5
---

Tick treats AI as an optional assistant to the task model. The integration policy is deliberately conservative: embed a model only when the platform exposes a public local interface; otherwise give the user a clear way to connect their own provider.

## Three tiers

| Tier | Meaning | Platforms |
| --- | --- | --- |
| Embedded | Ships with the app, no API key | iOS, macOS |
| Optional | A native entry point appears when available | Windows, HarmonyOS |
| Self-configured | No platform assistant is embedded | Android, Linux |

The tier is a property of the platform's public capabilities, not a product edition. No tier unlocks a different task model.

## Embedded: iOS and macOS

Both Apple clients use the FoundationModels framework to reach Apple Intelligence on supported devices. Requests can run on-device or through Apple's cloud models depending on the system's decision. The user does not enter an API key, and Tick does not ship a separate model.

Because the interface is provided by the operating system, availability follows the OS version and device capabilities. On a device without Apple Intelligence, the AI entry point is unavailable rather than silently falling back to an undocumented service.

## Optional: Windows and HarmonyOS

Windows exposes a Fluent-styled AI entry point. It is described as optional because the actual request is sent to an endpoint the user configures. The entry point does not imply that Microsoft provides a free model to the application.

HarmonyOS has an equivalent optional path for Xiaoyi (Pangu). Access requires Huawei developer qualification. Without that qualification, the app uses the same self-configured OpenAI-compatible route as the other platforms.

## Self-configured: Android and Linux

Android vendors ship assistants such as Xiaomi's assistant, vivo's Jovi, Samsung's Bixby, OPPO's Breeno and Honor's YOYO. None of them exposes a public third-party large-model API that a general task app can call. Tick therefore does not pretend to embed them.

On Linux there is no system-level assistant to embed. Both Android and Linux let the user connect an OpenAI-compatible endpoint directly.

## One protocol, many providers

All platforms support the OpenAI-compatible chat protocol. The repository lists the following provider families:

- Qwen
- DeepSeek
- ChatGPT
- Yuanbao
- Claude
- Gemini
- GLM
- Kimi
- Wenxin
- Grok
- StepFun
- MiniMax
- A custom OpenAI-compatible endpoint

The provider list is data, not a set of hard-coded integrations. A compatible base URL and model name are enough to use a provider that is not named here.

## What the assistant can do

The capabilities match the iOS implementation across platforms:

- Generate a task tree from a goal description.
- Hold a multi-turn conversation inside a goal.
- Parse text, Markdown, PDF and DOCX attachments.

Generated content enters the normal task tree. It can be edited, moved, completed or deleted like any other task. The AI does not create a separate hidden store.

## Privacy and data flow

With an embedded Apple model, the request stays within the Apple Intelligence path chosen by the system. With a self-configured provider, the request goes directly from the client to the endpoint the user entered. Tick does not operate a proxy, an account system or a hosted model gateway.

API keys are stored locally by the platform's own secure storage where available. They are not uploaded to the Tick project. The documentation site itself has no backend and cannot read any user data.

## Failure behaviour

If a provider is unavailable, the assistant reports the error and leaves the task tree untouched. There is no offline imitation of a model and no silent switch to a different provider. The user remains in control of which endpoint is used.
