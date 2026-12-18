<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=700&size=34&duration=3000&pause=1000&color=F5A623&center=true&vCenter=true&width=760&height=70&lines=GLOW+DESK;Your+phone%2C+reborn+as+an+ambient+light.;Slow+patterns.+True+black.+Zero+fuss." alt="Glow Desk" />

**An ambient light / idle display for Android.**
Leave it beside your laptop: slow patterns on true black, a thin clock, and your notifications as soft cards.

<p>
  <img src="https://img.shields.io/badge/Android-8.0%2B-3DDC84?style=for-the-badge&logo=android&logoColor=white" alt="Android 8.0+" />
  <img src="https://img.shields.io/badge/Expo-Dev%20Client-000020?style=for-the-badge&logo=expo&logoColor=white" alt="Expo" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Skia-GPU%20Canvas-FF2D95?style=for-the-badge" alt="Skia" />
  <img src="https://img.shields.io/badge/Reanimated-UI%20Thread-001A72?style=for-the-badge&logo=react&logoColor=white" alt="Reanimated" />
</p>
<p>
  <img src="https://img.shields.io/badge/Theme-Dark%20Only-111111?style=flat-square&logo=moon&logoColor=F5A623" alt="Dark mode only" />
  <img src="https://img.shields.io/badge/Display-OLED%20Friendly-000000?style=flat-square" alt="OLED friendly" />
  <img src="https://img.shields.io/badge/Battery-Aware-2ECC71?style=flat-square" alt="Battery aware" />
  <img src="https://img.shields.io/badge/Privacy-On--device%20Notifications-8E44AD?style=flat-square" alt="Private" />
  <img src="https://img.shields.io/badge/Orientation-Portrait-F5A623?style=flat-square" alt="Portrait" />
</p>

<p>
  <a href="https://github.com/Shreyansh-DevHub/Glow-Desk/releases/latest"><img src="https://img.shields.io/github/v/release/Shreyansh-DevHub/Glow-Desk?style=flat-square&color=F5A623&label=release" alt="Latest release" /></a>
  <a href="https://github.com/Shreyansh-DevHub/Glow-Desk/stargazers"><img src="https://img.shields.io/github/stars/Shreyansh-DevHub/Glow-Desk?style=flat-square&color=F5A623" alt="Stars" /></a>
  <a href="https://github.com/Shreyansh-DevHub/Glow-Desk/issues"><img src="https://img.shields.io/github/issues/Shreyansh-DevHub/Glow-Desk?style=flat-square&color=FF2D95" alt="Issues" /></a>
  <img src="https://img.shields.io/badge/Play%20Store-Not%20Published-lightgrey?style=flat-square&logo=googleplay&logoColor=white" alt="Not on Play Store" />
  <img src="https://img.shields.io/badge/Open%20Source-Audit%20it%20yourself-2ECC71?style=flat-square" alt="Open source" />
</p>

[**⬇️ Download APK**](https://github.com/Shreyansh-DevHub/Glow-Desk/releases/latest) · [**📲 Install Guide**](#-install-the-apk-sideloading) · [**🚀 Quick Start**](#-quick-start) · [**✨ Features**](#-features) · [**🔋 Battery Design**](#-battery-design)

</div>

---

## 📸 Preview

<!--
  Add screenshots to a /docs or /assets folder and swap these in, e.g.:
  <img src="assets/aurora.png" width="220" />
-->

| 🌌 Aurora | 🌆 Neon Grid | 🌧️ Rain Glass | 🎬 Video BG |
| :---: | :---: | :---: | :---: |
| *screenshot soon* | *screenshot soon* | *screenshot soon* | *screenshot soon* |

---

## ✨ Features

| | |
| --- | --- |
| 🎨 **6 live patterns** | Aurora, Breathing Glow, Lava Lamp, Neon Grid, Starfield, Rain Glass. Swipe to switch. |
| 🕰️ **Thin clock + calendar** | 24h by default, 12h with AM/PM in settings. Optional month calendar under the date. |
| 🎵 **Music widget** | Shows what's playing, hides itself when nothing is. Artwork is read on demand. |
| 🔔 **Notification cards** | Latest three notifications as soft translucent cards. Never stored, never sent anywhere. |
| 🌦️ **Weather + AQI** | Temperature, sky, city and US AQI. **Off by default.** The only feature that uses the network. |
| 🍅 **Pomodoro timer** | Tap to start/pause, hold to reset, drag values like setting an alarm. Stays correct in the background. |
| 🎬 **Video backgrounds** | Import a 9:16 clip, played muted on a loop behind the clock. |
| 🌙 **Night schedule** | Auto-dim and slow down after bedtime. |
| 🔋 **Battery policy** | Dims, slows, or stops entirely as the battery drops. |
| 🛡️ **Burn-in friendly** | The clock drifts slowly when the screen is idle-dimmed. |

---

## 📲 Install the APK (Sideloading)

Glow Desk is **not on the Google Play Store**, so Android treats the APK as coming from an "unknown source". You need to allow that once, for the app you download with.

1. **Download** the latest signed APK from the [Releases page](https://github.com/Shreyansh-DevHub/Glow-Desk/releases/latest).
2. **Tap the file.** Android will say it can't install apps from this source.
3. Tap **Settings** and switch on **Allow from this source** (*Install unknown apps*) for your browser or file manager.
4. Go back and tap **Install**.
5. If **Google Play Protect** warns about an unrecognized developer, tap **More details → Install anyway**.
6. **Afterwards, switch "Install unknown apps" back off** for that browser or file manager.

> 💡 You only need to allow installs for that one app, and only for the moment you install. There's no need to turn off Play Protect or any other global security setting.

### 🔍 Can I trust it?

No honest developer can promise software is "100% secure", so this README won't. Instead, here's what you can check yourself:

| What | Reality |
| --- | --- |
| 📖 **Source code** | Fully open in this repo. Read it, or build the APK yourself (see [Quick Start](#-quick-start)). |
| 🔔 **Notifications** | Read on-device only. Never written to disk, never sent over the network. |
| 🌐 **Network use** | Only the optional weather card, **off by default**. Notification content is never part of a request. |
| 📍 **Location** | No location permission is requested. |
| 🔐 **Permissions** | Notification access (optional, you can decline and everything else still works). |

<details>
<summary><b>✅ Verify your download (SHA-256)</b></summary>

<br>

Compare the hash of the file you downloaded with the one in the release notes:

```bash
# Windows (PowerShell)
Get-FileHash .\glow-desk.apk -Algorithm SHA256

# macOS / Linux
sha256sum glow-desk.apk
```

If the hashes don't match, don't install it. Please [open an issue](https://github.com/Shreyansh-DevHub/Glow-Desk/issues).

</details>

---

## 🚀 Quick Start

> ⚠️ **Not compatible with Expo Go.** Glow Desk uses Skia, a custom dev client and a native notification listener, so a development build is required.

**You'll need:** Node 20+, npm, Android Studio (with SDK), Java 17, and a device or emulator on **Android 8.0+ (API 26+)**.

```bash
# 1. Install dependencies
npm install

# 2. Generate the native Android project
npx expo prebuild --platform android

# 3. Build, install the dev client, and start Metro
npx expo run:android
```

After the first build, `npm start` is enough for JS changes. If you touch anything under `modules/`, rebuild.

### 🔔 Grant notification access

1. Launch Glow Desk and read the short explainer.
2. Tap **Open notification access**, and Android opens *Settings → Notification access*.
3. Enable **Glow Desk** and come back.

Skipping this is fine. Everything works except notification cards. You can enable it later in **Settings → Notifications**.

---

## 👆 Controls

| Gesture | What it does |
| --- | --- |
| **Tap** | Show/hide the control overlay (the first tap after idle dimming just restores brightness) |
| **Swipe ← / →** | Previous / next pattern |
| **Overlay → Settings** | Performance mode, battery rules, night schedule, video background, notifications |
| **Overlay → Background → Video** | Import a 9:16 clip to play behind the clock |
| **Overlay → Done** | Hide the overlay (it also hides itself after 12 s) |

---

## 🔋 Battery Design

Built to run for hours. The big ideas:

- ⚫ **True black base.** Every pattern draws on `#000000`, so most OLED pixels stay off.
- 🎞️ **Capped frame rate.** 24 / 30 / 60 fps per mode, not the display's 90/120 Hz.
- 📐 **Reduced render resolution.** The canvas renders at 50% (Eco) or 75% (Balanced) and gets upscaled.
- 🧵 **UI thread only.** All animation lives in Reanimated shared values, so there are no React renders per frame.
- 🪶 **Cheap effects.** No backdrop blur, and blur masks and additive blending are off in Eco.
- 📡 **Event-driven notifications.** No polling, no wake locks, no background timers.

<details>
<summary><b>🧠 Battery policy table</b></summary>

<br>

| Condition | Result |
| --- | --- |
| Charging | Selected mode, no extra dimming |
| On battery + "Eco when unplugged" | Eco |
| On battery below **20%** | Eco, dimmed, forced to Breathing Glow |
| On battery below **10%** | Animation stopped, very dim static clock, keep-awake released |

**Idle dimming:** after 2 min (default) with no touch, the screen fades to a dim ambient mode. The dim is floored so the clock never disappears.
**Night schedule:** brightness and speed are scaled down between the hours you set.
**Brightness cap:** the slider is bounded by your max-brightness setting.
**Screen off:** keep-awake is released and the animation clock is paused.

</details>

<details>
<summary><b>🎛️ Particle budgets per mode</b></summary>

<br>

- Starfield: 46 / 82 / 140 stars
- Rain Glass: 10 / 16 / 22 bokeh lights and 12 / 18 / 26 droplets
- Aurora: 4 blobs, Lava Lamp: 5 metaballs

</details>

<details>
<summary><b>📊 Measuring battery use</b></summary>

<br>

**Android Studio Profiler** (frame and CPU behaviour):

1. Open the `android/` folder in Android Studio and run the app.
2. *View → Tool Windows → Profiler*, then select the process.
3. Switch Eco → Smooth and watch **CPU**. Eco should be clearly lower.

**adb / batterystats** (real drain over hours):

```bash
adb shell dumpsys batterystats --reset
# ...leave it running for a few hours...
adb shell dumpsys batterystats --charged com.glowdesk.app > glow-batterystats.txt

adb shell dumpsys power | findstr -i "wake lock"
adb shell dumpsys gfxinfo com.glowdesk.app framestats
```

Verify there are no wake locks held when backgrounded, and that UID-level mAh scales with the performance mode.
For a visual timeline, use [Battery Historian](https://github.com/google/battery-historian).

</details>

<details>
<summary><b>💡 Battery tips</b></summary>

<br>

- Charge it overnight. The display costs nothing then.
- Eco at 50% canvas is roughly a third of the GPU work of Smooth.
- Brightness is the dominant OLED cost, so lower the max-brightness cap first.
- Mono White or low-saturation palettes emit the least light.
- Fewer allowed apps means fewer composited cards.
- Use the night schedule and leave idle dimming on.

</details>

---

## 🧩 Widgets in detail

<details>
<summary><b>🌦️ Weather & AQI</b></summary>

<br>

Off by default and the only network feature. When on, it asks `ipwho.is` (fallback `ipapi.co`) once for an approximate city, stores it locally, then queries Open-Meteo forecast and air-quality services every 30 minutes while the app is in the foreground. **No location permission needed.** Turn it on in *Settings → Clock & widgets* or from the quick panel chip.

</details>

<details>
<summary><b>🍅 Pomodoro</b></summary>

<br>

A small card above the clock. Tap to start/pause, hold to reset, drag the focus or break value to set it. Focus and break alternate until stopped. It stores the **end time**, not a counter, so it stays accurate in the background. Off by default; lengths can also be set with steppers in Settings.

</details>

<details>
<summary><b>🎬 Video backgrounds</b></summary>

<br>

Import a 9:16 portrait clip via the system picker. It's copied into the app's private directory (so it survives deleting the original), plays muted on a loop with `contentFit: 'cover'`, and replaces the Skia pattern while active. It uses a `TextureView` instead of `SurfaceView` so the clock and controls stay visible on top.

</details>

<details>
<summary><b>🎵 Music widget</b></summary>

<br>

Uses the notification-listener permission to read the current media session. It appears only while a player reports that it's playing and hides itself otherwise.

</details>

---

## 🗂️ Project Structure

<details>
<summary><b>Click to expand</b></summary>

<br>

```
app.config.ts                 App config: package id, dark mode, nav bar, splash
App.tsx                       Providers + screen routing + onboarding gate
theme.ts                      Dark theme tokens, thin font families
index.ts                      registerRootComponent

patterns/                     Every pattern implements PatternProps
  types.ts · palettes.ts · usePatternClock.ts · PatternStage.tsx
  AuroraPattern · BreathingGlowPattern · LavaLampPattern
  NeonGridPattern · StarfieldPattern · RainGlassPattern
  sequence.ts · index.ts

components/
  Clock · MiniCalendar · PomodoroWidget · MusicWidget · WeatherWidget
  TopWidgets · ControlOverlay · Slider · DimOverlay
  NotificationCard · NotificationStack

screens/
  AmbientScreen · SettingsScreen · OnboardingScreen

services/
  battery/        useBattery · profile · estimate
  media/          useNowPlaying
  weather/        useWeather
  notifications/  useNotificationFeed · observed
  power/          useKeepAwake · useSystemUi

store/
  types.ts · settings.tsx

modules/notification-listener/       Local Expo module (Android only)
  android/src/main/java/.../
    NotificationCapture.kt · MediaCapture.kt
    GlowNotificationService.kt · NotificationListenerModule.kt
```

</details>

---

## 🛠️ Useful Commands

```bash
npm run typecheck                        # tsc --noEmit
npm run export                           # production Android JS bundle
npx expo prebuild --clean                # regenerate android/ from app.config.ts
cd android && ./gradlew assembleDebug    # native build without Metro
```

---

## 🔮 Future Pattern Ideas

🕯️ **Candle** · 🌊 **Ocean swell** · ⏳ **Hourglass sand** · 🌌 **Northern lights curtains** · 🚀 **Deep space zoom** · 🌅 **Tide line** · 🌀 **Generative flow field** · ☔ **Weather-aware palette**

---

## 📝 Notes & Limitations

- Verified with `tsc --noEmit`, `expo export --platform android` and `expo-doctor` (20/20), and tested on a physical Android device.
- Notification access is Android-only. On iOS the ambient display works but notification cards don't.
- `@shopify/react-native-skia` stops at 2.14. The successor package is `react-native-skia`.
- Notification content never leaves the device and is never written to disk.
- The weather card is the only network use, and it starts off.

---

<div align="center">

**Made with 🧡 by [Shreyansh Singh](https://github.com/Shreyansh-DevHub)**

*If Glow Desk lights up your desk, drop a ⭐*

</div># Glow Desk

An ambient light / idle display for Android, built with Expo (custom dev client), TypeScript,
Reanimated and Skia. Leave it running beside a laptop: slow patterns on true black, a thin clock,
and your notifications as soft cards.

Designed to run for hours: every animation lives on the UI thread, the frame rate and canvas
resolution are capped per performance mode, and the app dims, slows down or stops entirely as the
battery drops.

**Dark mode only.** There is no light theme and no theme switch: `userInterfaceStyle: 'dark'` is
applied app-wide through `expo-system-ui`, which sets Android night mode on launch, so the app
ignores the system light/dark setting (there is no `useColorScheme` anywhere in the UI).

**Clock, calendar and music.** The clock shows 24-hour time by default; Settings → Clock & widgets
switches it to 12-hour (with AM/PM). The same card turns on a month calendar under the date and a
music widget at the top of the screen. The music widget asks the notification-listener permission
for the current media session and appears only while a player reports that it is playing; it hides
itself when nothing plays. Artwork is read on demand, so an idle display does no work.

**Weather and AQI card.** A second card can sit under the music card: current temperature, sky,
city and the US air quality index. It is **off by default** and is the only feature that uses the
network. When it is on, it asks `ipwho.is` (or `ipapi.co` as a fallback) once for an approximate
city from your network address, keeps that in app storage, then asks the free Open-Meteo forecast
and air-quality services for the numbers every 30 minutes while the app is in the foreground. It
asks for no location permission. Turn it on in Settings → Clock & widgets or from the quick panel
chip.

**Pomodoro timer.** A small card can sit just above the clock: tap the round button to start or
pause, hold it to reset, and drag the focus or break value up or down to set it, the way an alarm
is set. Focus and break run one after the other until it is stopped. Both lengths can also be set
with the steppers in Settings. It is off by default, and it keeps the end time rather than a
counter, so the timer stays correct while the app is in the background.

**Video backgrounds.** Settings → Background (or the quick panel) can import a 9:16 portrait clip
with the system picker. The clip is copied into the app's private document directory, so it keeps
working after the original is deleted, and it plays muted on a loop with `contentFit: 'cover'` —
it fills the portrait screen and crops the top/bottom edges on taller phones instead of
letterboxing. The import replaces the Skia pattern while it is active. The view is a `TextureView`,
not the default `SurfaceView`, because a SurfaceView is composited below the React tree and would
hide the clock and controls.

---

## Download

Download the latest signed APK from the [Releases page](../../releases/latest).

---

## 1. Requirements

- Node 20+ and npm
- **Android Studio** with the Android SDK, and a device or emulator on **Android 8.0+ (API 26+)**
- Java 17 for the Android toolchain (Android Studio bundles one)
- The app **cannot** run in Expo Go: it uses Skia, a custom dev client and a native notification
  listener module. A development build is required.

> The notification listener is Android-only by design (it reads the Android notification stream).
> On iOS the ambient display works, but notification cards are unavailable.

## 2. Setup and run

From the project root:

```bash
# 1. Install JavaScript dependencies
npm install

# 2. Generate the native Android project (config plugins + local Expo module)
npx expo prebuild --platform android

# 3. Build and install the development client, then start Metro
npx expo run:android
```

`npx expo run:android` compiles the native app once and installs it. Afterwards,
`npm start` (which runs `expo start --dev-client`) is enough for JavaScript changes —
unless you change anything under `modules/`, in which case rebuild.

### Grant notification access

1. On first launch, Glow Desk explains why it wants notification access.
2. Tap **Open notification access** → Android opens *Settings → Notification access*.
3. Enable **Glow Desk**, then return to the app.

If you decline, everything except notification cards keeps working. You can grant access later
from **Settings → Notifications → Grant notification access**.

### Using it

| Action | Result |
| --- | --- |
| Tap | Toggle the control overlay (first tap after idle dimming just restores brightness) |
| Swipe left / right | Previous / next pattern |
| Overlay → Settings | Performance mode, battery rules, night schedule, video background, notifications |
| Overlay → Background → Video | Import a 9:16 clip and use it behind the clock |
| Overlay → Done | Hide the overlay (it also hides itself after 12 s) |

The app is locked to portrait mode and does not rotate. Patterns fill the portrait window size.

### Useful commands

```bash
npm run typecheck                 # tsc --noEmit
npm run export                    # production Android JS bundle (validates the JS graph)
npx expo prebuild --clean         # regenerate android/ from app.config.ts
cd android && ./gradlew assembleDebug   # native build without the Metro side
```

---

## 3. Project structure

```
app.config.ts                 App config: package id, dark mode, nav bar, splash
App.tsx                       Providers + screen routing + one-time onboarding gate
theme.ts                      Dark theme tokens, thin font families
index.ts                      registerRootComponent

patterns/                     Every pattern implements PatternProps
  types.ts                    palette, speed, brightness, fps, renderScale, width, height, paused
  palettes.ts                 Cyberpunk, Sunset, Ocean, Forest, Mono White, Warm Lamp
  usePatternClock.ts          Frame-rate capped animation clock (UI thread)
  PatternStage.tsx            Reduced-resolution Skia canvas host + upscale
  AuroraPattern.tsx           Drifting gradient blobs
  BreathingGlowPattern.tsx    Single soft pulsing light (the low-battery fallback)
  LavaLampPattern.tsx         Metaballs with additive blending
  NeonGridPattern.tsx         Synthwave horizon, perspective grid, scrolling lines
  StarfieldPattern.tsx        Parallax star drift + nebula
  RainGlassPattern.tsx        Bokeh lights and slow droplets on glass
  sequence.ts                 Pattern order used by swipe + auto-cycle (pure)
  index.ts                    Registry and lookup

components/
  Clock.tsx                   Large thin clock/date (12h or 24h), drifts when idle-dimmed
  MiniCalendar.tsx            Month grid in a card, with today circled
  PomodoroWidget.tsx          Focus/break timer above the clock (off by default)
  MusicWidget.tsx             Now-playing card, hidden when nothing plays
  WeatherWidget.tsx           Temperature + AQI card (off by default)
  TopWidgets.tsx              Top status column: music card, then weather card
  ControlOverlay.tsx          Translucent control panel
  Slider.tsx                  Gesture slider that writes shared values (no re-render)
  DimOverlay.tsx              UI-thread black dimming layer
  NotificationCard.tsx        One notification card
  NotificationStack.tsx       Latest three cards

screens/
  AmbientScreen.tsx           Pattern stage, gestures, idle dim, auto-cycle, power policy
  SettingsScreen.tsx          All settings, battery status, allow list
  OnboardingScreen.tsx        Notification-access explanation + system settings hand-off

services/
  battery/useBattery.ts       Event-driven battery level/charging state
  battery/profile.ts          Performance/battery policy (pure function) + night window
  battery/estimate.ts         Drain estimates shown in settings
  media/useNowPlaying.ts      Polls the media session while the widget is on
  weather/useWeather.ts       City lookup + Open-Meteo weather/AQI, only when the card is on
  notifications/useNotificationFeed.ts   Listener events -> cards with timers
  notifications/observed.ts   In-memory list of apps seen this session
  power/useKeepAwake.ts       Keep-awake lifecycle (foreground only)
  power/useSystemUi.ts        Immersive mode, AppState

store/
  types.ts                    Settings shape + defaults
  settings.tsx                Context, validation, AsyncStorage persistence

modules/notification-listener/       Local Expo module (Android only)
  expo-module.config.json
  index.ts                           Typed JS wrapper, optional-module safe
  android/build.gradle
  android/src/main/AndroidManifest.xml   Declares the service (merged by prebuild)
  android/src/main/java/.../NotificationCapture.kt      Buffer, privacy, icons, access check
  android/src/main/java/.../MediaCapture.kt             Current media session (title, artist, art)
  android/src/main/java/.../GlowNotificationService.kt  NotificationListenerService
  android/src/main/java/.../NotificationListenerModule.kt
```

---

## 4. How the battery rules are implemented

**True black base.** Every pattern draws on `#000000` (`Fill` first on every canvas). Light is
limited to soft gradients, so most OLED subpixels stay off.

**Capped frame rate.** `usePatternClock` advances a shared time value only once per target frame
interval (24 / 30 / 60). Skia redraws when that value changes, so the redraw rate follows the cap
rather than the display's 90/120 Hz. When animation is paused, the clock stops and Skia stops
redrawing altogether — no idle redraw loop.

**Reduced render resolution.** `PatternStage` lays the Skia canvas out at `width × renderScale`
(50% in Eco, 75% in Balanced) and upscales it with a compositor transform. The frame buffer really
is smaller, so fragment cost drops with the square of the scale.

**UI thread only.** All animation state is a Reanimated shared value read inside worklets. Sliders
write shared values while dragging and only persist to AsyncStorage on release, so no React render
happens per frame.

**Cheap effects.** No backdrop blur anywhere. Blur masks and additive blending are switched off in
Eco (`reducedEffects`). Notification cards are translucent views, not blurred panels.

**Particle budgets.** Counts scale with the mode: starfield 46/82/140 stars, rain 10/16/22 bokeh
lights and 12/18/26 droplets, four aurora blobs, five metaballs.

**Battery policy** (`services/battery/profile.ts`, one pure function):

| Condition | Result |
| --- | --- |
| Charging | Selected mode, no extra dimming |
| On battery + "Eco when unplugged" | Eco |
| On battery below 20% | Eco, dimmed, forced to Breathing Glow |
| On battery below 10% | Animation stopped, very dim static clock, keep-awake released |

**Idle dimming.** After the configured time (default 2 min) with no touch, the screen fades to a
dim ambient mode and the clock drifts slowly (anti burn-in). A tap restores brightness. The dim is
floored: it removes at most 55% of the light, and the night/battery multiplier never goes below
45%, so the composed level stays at or above 22% and the clock never disappears.

**Night schedule.** Between the configured hours, brightness and speed are multiplied down.

**Background / screen off.** `AppState` releases keep-awake and pauses the animation clock, so
nothing runs while the display is off.

**Notifications are event driven.** The listener service only reacts to `onNotificationPosted`
and forwards a small object. No polling, no wake locks, no background timers. Content is never
persisted or transmitted: the only retained state is a 3-item in-memory buffer used to hand over
events that arrive while JS is still starting.

**Brightness cap.** The brightness slider is bounded by the max-brightness setting, so the display
can never be brighter than you allowed.

---

## 5. Checking battery use

**Android Studio Profiler** (best for frame/CPU behaviour):

1. Open the project's `android/` folder in Android Studio.
2. Run the app on the device, then *View → Tool Windows → Profiler*.
3. Select the process, watch **CPU** while switching Eco → Smooth: Eco should show clearly lower
   CPU and fewer frames.
4. Use **Energy** (where available) for a coarse power view.

**adb / batterystats** (best for real drain over hours):

```bash
# Reset the counters, leave it running for a few hours, then read the report
adb shell dumpsys batterystats --reset
adb shell dumpsys batterystats --charged com.glowdesk.app > glow-batterystats.txt

# Quick view of what is holding wake locks / doing work
adb shell dumpsys power | findstr -i "wake lock"
adb shell dumpsys batterystats --charged | findstr -i glowdesk

# Frame timing per window
adb shell dumpsys gfxinfo com.glowdesk.app framestats
```

Things to verify in the report: no wake locks held by Glow Desk when backgrounded, and UID-level
mAh that scale with the performance mode.

Battery Historian (`docker run -p 9999:9999 gcr.io/android-battery-historian/stable:3.0 --port 9999`)
renders the bugreport as a timeline if you want a visual.

---

## 6. Battery tips

- Keep it on a charger overnight; the display costs nothing then.
- Eco at 50% canvas is roughly a third of the GPU work of Smooth.
- Brightness is the dominant cost on OLED — lower the max-brightness cap before lowering speed.
- Pick Mono White or a low-saturation palette for the least light output.
- Fewer allowed apps means fewer composited cards.
- Use the night schedule so it is automatically dim and slow after bedtime.
- Leave idle dimming on: a dark screen draws near zero.

## 7. Future pattern ideas

- **Candle**: one warm flickering flame-shaped gradient, very low luminance.
- **Ocean swell**: two crossing slow sine bands with a foam highlight.
- **Hourglass sand**: sparse falling grains with a soft pile glow.
- **Northern lights curtains**: vertically stretched ribbons with hue drift.
- **Deep space zoom**: extremely slow scale on the starfield for a sense of travel.
- **Tide line**: a single slowly rising/falling horizon with a reflected glow.
- **Generative flow field**: low-count GPU particles following a noise field, capped at 60 points.
- **Weather-aware palette**: dim warm tones on rain days (needs a weather API — off by default).

---

## Notes and limitations

- Built and verified with `tsc --noEmit`, `expo export --platform android` and `expo-doctor`
  (20/20). The native Android build and on-device behaviour were not executed in this environment
  (no Android SDK/emulator), so the Kotlin module and the visuals have not been run.
- `@shopify/react-native-skia` stops at 2.14; the successor package is `react-native-skia`.
- Notification content never leaves the device and is never written to disk.
- The weather card is the only network use, and it starts off. Notification content is never part
  of a network request.
