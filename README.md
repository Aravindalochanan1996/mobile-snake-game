# mobile-snake-game

This repo now includes:

- The original browser-based Snake game.
- A native Android app shell in [`app/`](C:\Users\aravinalochanan\Projects\mobile-snake-game\app) that loads the game locally with `WebView`.
- A branded Android splash screen and launcher icon.
- A release signing setup that reads local keystore credentials from `keystore.properties`.

## Run the web version

```powershell
npm.cmd start
```

Then open `http://localhost:3000`.

## Test the game logic

```powershell
npm.cmd test
```

## Open as an Android app

1. Open the repository root in Android Studio.
2. Let Android Studio install any missing Gradle or Android SDK components.
3. Build and run the `app` module on an emulator or device.

The Android module copies [`index.html`](C:\Users\aravinalochanan\Projects\mobile-snake-game\index.html) and [`src/`](C:\Users\aravinalochanan\Projects\mobile-snake-game\src) into app assets during build, so the web game remains the single source of truth.

## Run In Android Studio

1. Open [C:\Users\aravinalochanan\Projects\mobile-snake-game](C:\Users\aravinalochanan\Projects\mobile-snake-game) in Android Studio.
2. Wait for the Gradle sync banner to finish.
3. If Android Studio asks to install SDK Platform 34 or build tools, accept.
4. Open `Device Manager` and start an emulator, or connect an Android phone with USB debugging enabled.
5. In the top toolbar, choose the `app` run configuration.
6. Click `Run`.
7. Verify that the splash screen appears first, then the Snake game opens and responds to touch controls.

## Create A Release Keystore

Use Android Studio:

1. Open `Build` -> `Generate Signed Bundle / APK`.
2. Choose `Android App Bundle` or `APK`.
3. Click `Create new...` next to the keystore path.
4. Save the keystore somewhere outside source control, for example `C:\Users\aravinalochanan\Projects\mobile-snake-game\release-keystore.jks`.
5. Choose an alias such as `snake-release` and set strong passwords.

Or use `keytool` manually once Java is installed:

```powershell
keytool -genkeypair -v -keystore release-keystore.jks -alias snake-release -keyalg RSA -keysize 2048 -validity 10000
```

## Configure Signed Builds

1. Copy [keystore.properties.example](C:\Users\aravinalochanan\Projects\mobile-snake-game\keystore.properties.example) to `keystore.properties`.
2. Fill in the real values:

```properties
storeFile=release-keystore.jks
storePassword=your-store-password
keyAlias=snake-release
keyPassword=your-key-password
```

`keystore.properties` and keystore files are ignored by git.

## Build Signed APK Or AAB

After `keystore.properties` is present, you can use either Android Studio or Gradle:

- Android Studio: `Build` -> `Generate Signed Bundle / APK`
- APK output: `assembleRelease`
- AAB output: `bundleRelease`

Typical output locations:

- APK: [app/build/outputs/apk/release](C:\Users\aravinalochanan\Projects\mobile-snake-game\app\build\outputs\apk\release)
- AAB: [app/build/outputs/bundle/release](C:\Users\aravinalochanan\Projects\mobile-snake-game\app\build\outputs\bundle\release)
