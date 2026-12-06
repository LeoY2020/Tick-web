---
title: Android skins
description: Eight compile-time themes over one Kotlin codebase, with stable identifiers and no forked apps.
navLabel: Android skins
order: 3
---

Android is the only Tick target that ships multiple visual skins. The skins are not separate applications and they are not downloaded at runtime. They are themes selected at compile time from the same Kotlin source tree.

## The eight skins

| Skin | Character | Surface |
| --- | --- | --- |
| Emerald Green | Deep, grounded green | Opaque |
| Azure | Clear, high-contrast blue | Opaque |
| Indigo | Muted violet-blue | Opaque |
| Lemon Yellow | Warm yellow with dark ink | Opaque |
| Sky Blue | Light, airy blue | Opaque |
| Vibrant Orange | Saturated emphasis colour | Opaque |
| Glass Orange | Semi-transparent orange material | Translucent |
| Lake Blue | Teal-leaning natural blue | Opaque |

The swatches on this site are representative renderings of the named themes. They are not official brand assets, and they are not a replacement for the theme tokens in the Android project.

## One codebase, compile-time selection

A skin changes colour roles, surface treatment and, for Glass Orange, translucency. It does not change the product model. Goals, tasks, progress rules and navigation stay identical across all eight variants.

Because selection happens at compile time, a release build contains exactly one skin. There is no theme store, no remote configuration fetch and no runtime download. That keeps startup deterministic and avoids a network dependency in an offline task manager.

```kotlin
enum class TickSkin(val id: String) {
    EMERALD("emerald"),
    AZURE("azure"),
    INDIGO("indigo"),
    LEMON("lemon"),
    SKY("sky"),
    VIBRANT_ORANGE("vibrant-orange"),
    GLASS_ORANGE("glass-orange"),
    LAKE_BLUE("lake-blue")
}
```

The exact enum name and package in the repository may differ, but the contract is the same: a skin is a build-time identity, not a user account setting stored on a server.

## Stable identifiers

The identifier of each skin is stable across releases. `emerald` means the emerald theme in every build; renaming a display label does not rename the identifier. This matters for three reasons:

1. Saved user preferences and test fixtures can refer to a skin without breaking when copy changes.
2. Screenshots and issue reports can name a theme unambiguously.
3. The build matrix can select a skin by identifier without parsing a localized label.

Display names may be translated. Identifiers are not.

## Glass Orange and translucency

Glass Orange is the only skin that uses a translucent material. It increases blur and lowers surface opacity while keeping text contrast above the readable threshold. The other seven skins use opaque surfaces.

Translucency is a surface property, not a decoration applied everywhere. Cards, sheets and the app bar use the material; body text sits on a solid enough layer to remain legible. The implementation also respects reduced-transparency accessibility settings where the platform exposes them.

## Design consistency across skins

All skins share one spacing scale, one typography scale and one component structure. Only the colour roles and surface treatment change. This prevents the common failure mode where a theme fork quietly drifts into a different product.

The Material 3 Expressive components introduced in recent Android work are part of the shared structure. A skin changes how those components are coloured; it does not replace the extended FAB with a different interaction or swap the bottom sheet for a modal dialog.

## Adding or changing a skin

A new skin is a token set and, when needed, a surface treatment. It is not a new screen tree. When contributing a skin, keep the identifier stable, document the intended contrast behaviour in both light and dark mode, and verify the four task states and the goal progress views. See the contributing guide for the branch and commit conventions used in this repository.
