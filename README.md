This is a new [**React Native**](https://reactnative.dev) project, bootstrapped using [`@react-native-community/cli`](https://github.com/react-native-community/cli).

# Getting Started

>**Note**: Make sure you have completed the [React Native - Environment Setup](https://reactnative.dev/docs/environment-setup) instructions till "Creating a new application" step, before proceeding.

## Step 1: Start the Metro Server

First, you will need to start **Metro**, the JavaScript _bundler_ that ships _with_ React Native.

To start Metro, run the following command from the _root_ of your React Native project:

```bash
# using npm
npm start

# OR using Yarn
yarn start
```

## Step 2: Start your Application

Let Metro Bundler run in its _own_ terminal. Open a _new_ terminal from the _root_ of your React Native project. Run the following command to start your _Android_ or _iOS_ app:

### For Android

```bash
# using npm
npm run android

# OR using Yarn
yarn android
```

### For iOS

```bash
# using npm
npm run ios

# OR using Yarn
yarn ios
```

If everything is set up _correctly_, you should see your new app running in your _Android Emulator_ or _iOS Simulator_ shortly provided you have set up your emulator/simulator correctly.

This is one way to run your app — you can also run it directly from within Android Studio and Xcode respectively.

### iOS Bitcode Validation

If you encounter an error related to **Bitcode validation** when archiving your app in **Xcode**, you might need to manually run a helper script.

#### How to fix it:

1. Open a terminal in the **root** of your project.
2. Run the following commands:

```bash
cd ios
chmod +x handle_bitcode.sh
./handle_bitcode.sh

# Alternatively, you can use the script defined in package.json:
# using npm
npm run handle-bitcode

# OR using Yarn
yarn handle-bitcode
```

3. Re-archive your app in Xcode. The Bitcode validation error should be resolved.

## Step 3: Modifying your App

Now that you have successfully run the app, let's modify it.

1. Open `App.tsx` in your text editor of choice and edit some lines.
2. For **Android**: Press the <kbd>R</kbd> key twice or select **"Reload"** from the **Developer Menu** (<kbd>Ctrl</kbd> + <kbd>M</kbd> (on Window and Linux) or <kbd>Cmd ⌘</kbd> + <kbd>M</kbd> (on macOS)) to see your changes!

   For **iOS**: Hit <kbd>Cmd ⌘</kbd> + <kbd>R</kbd> in your iOS Simulator to reload the app and see your changes!

## Congratulations! :tada:

You've successfully run and modified your React Native App. :partying_face:

### Now what?

- If you want to add this new React Native code to an existing application, check out the [Integration guide](https://reactnative.dev/docs/integration-with-existing-apps).
- If you're curious to learn more about React Native, check out the [Introduction to React Native](https://reactnative.dev/docs/getting-started).

# Environment Configuration

The project uses [`react-native-config`](https://github.com/lugg/react-native-config) to manage environment variables across `development` and `production` environments.

## Environment Files

Environment files are **not committed to the repository** (listed in `.gitignore`). You need to create them manually in the project root before building.

Create the following two files:

**`.env.development`**
```
API_BASE=https://dev.apikidskat.com
PRIVACY_POLICY_URL=https://www.kidskat.net/more/privacy-policy
TERMS_OF_USAGE_URL=https://www.kidskat.net/more/terms-of-service
SUBSCRIPTION_POLICY_URL=https://www.kidskat.net/more/subscription-policy
HOW_TO_DELETE_USER_URL=https://www.kidskat.net/more/delete-account
APNS=<your_apns_key>
```

**`.env.production`**
```
API_BASE=https://apikidskat.com
PRIVACY_POLICY_URL=https://www.kidskat.net/more/privacy-policy
TERMS_OF_USAGE_URL=https://www.kidskat.net/more/terms-of-service
SUBSCRIPTION_POLICY_URL=https://www.kidskat.net/more/subscription-policy
HOW_TO_DELETE_USER_URL=https://www.kidskat.net/more/delete-account
APNS=<your_apns_key>
```

## Running via CLI (package.json scripts)

| Command | Platform | Environment | Mode |
|---|---|---|---|
| `yarn android` | Android | Development | Debug (Metro) |
| `yarn android:prod` | Android | Production | Debug (Metro) |
| `yarn ios` | iOS | Development | Debug (Metro) |
| `yarn ios:prod` | iOS | Production | Debug (Metro) |
| `yarn build-android-bundle` | Android | Development | Release (bundled) |
| `yarn build-android-bundle:prod` | Android | Production | Release (bundled) |
| `yarn build-ios` | iOS | Development | Release archive |
| `yarn build-ios:prod` | iOS | Production | Release archive |

## Running via IDE

### iOS — Xcode

Open `ios/KidsKat.xcworkspace` in Xcode, then select the scheme from the toolbar:

- **`KidsKat`** — development environment
- **`KidsKat-Production`** — production environment

Each scheme has a Pre-Action that copies the appropriate `.env` file before the build. Select **Debug** or **Release** configuration as needed, then run or archive.

### Android — Android Studio

Open the `android/` folder in Android Studio. Select the build variant from **Build → Select Build Variant**:

| Variant | Environment | Mode |
|---|---|---|
| `debug` | Development | Debug (Metro) |
| `release` | Development | Release (bundled) |
| `productionDebug` | Production | Debug (Metro) |
| `productionRelease` | Production | Release (bundled) |

To run: select the desired variant, then click **Run** or use **Build → Generate Signed Bundle/APK**.

# Troubleshooting

If you can't get this to work, see the [Troubleshooting](https://reactnative.dev/docs/troubleshooting) page.

# Learn More

To learn more about React Native, take a look at the following resources:

- [React Native Website](https://reactnative.dev) - learn more about React Native.
- [Getting Started](https://reactnative.dev/docs/environment-setup) - an **overview** of React Native and how setup your environment.
- [Learn the Basics](https://reactnative.dev/docs/getting-started) - a **guided tour** of the React Native **basics**.
- [Blog](https://reactnative.dev/blog) - read the latest official React Native **Blog** posts.
- [`@facebook/react-native`](https://github.com/facebook/react-native) - the Open Source; GitHub **repository** for React Native.
