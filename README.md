# Glow Desk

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
