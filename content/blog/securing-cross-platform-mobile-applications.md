The most important rule in Flutter app security is that nothing inside the app is secret. Anyone can download your APK and read what is in it. Keep private keys on your server, store login tokens in secure storage, check every permission on the server, and treat obfuscation as a delay, not a defence.

## Flutter security checklist

| Check | Priority |
| --- | --- |
| No private API keys in the app | Must |
| Permissions checked on the server for every request | Must |
| Tokens in Keychain or Keystore, not shared preferences | Must |
| HTTPS everywhere, no debug exceptions in release builds | Must |
| Release build obfuscated | Should |
| Certificate pinning | High-risk apps only |
| Root and jailbreak detection | High-risk apps only |

## 1. Do not ship secrets, including in .env files

A `.env` file feels private because it is not in Git. If a package loads it at runtime, it is copied into the app as an asset, and anyone who unzips the APK can open it. Values passed with `--dart-define` end up in the compiled app too.

Some keys are meant to be public, such as a Google Maps key or a Supabase anonymous key. Restrict them: limit the Maps key to your app's package name and signing certificate, and turn on row level security in Supabase. Payment, SMS and AI keys must stay on your server, with the app calling your own endpoint.

## 2. Store tokens properly

`shared_preferences` writes plain text. Use `flutter_secure_storage`, which relies on the iOS Keychain and Android's key storage:

```dart
const storage = FlutterSecureStorage();

await storage.write(key: 'refresh_token', value: token);
final token = await storage.read(key: 'refresh_token');
await storage.delete(key: 'refresh_token'); // on sign-out
```

Keep access tokens short-lived. If a phone is lost, you should be able to cancel its session from the server.

## 3. Check permissions on the server

Hiding an "Approve" button does not stop anyone from calling the approve endpoint. Every request should be checked again: who is this, and may they do this to this particular record? Changing an ID in a request to see someone else's order is one of the oldest attacks and still one of the most common.

## 4. Obfuscate release builds

```bash
flutter build apk --release --obfuscate --split-debug-info=build/symbols
```

This makes the code harder to read. Keep the symbols folder safe, because you need it to understand crash reports. It does not hide text, so a key in your code is still visible.

## 5. Should you use certificate pinning?

Pinning makes the app accept only your server's certificate. It helps against an attacker who has got a false certificate trusted. It also means that a badly planned certificate change locks every user out until they update.

Advice differs. [OWASP's mobile standard](https://github.com/OWASP/owasp-masvs/discussions/573) supports pinning for apps with high security needs, while others argue against it because of the breakage. My view: use it for banking, payments or health data, always with a backup pin and an expiry plan. For a normal business app, fix the first three points before you think about it.

## 6. Watch what you log

Debug logs often contain tokens, phone numbers and full API responses. Switch them off in release builds, and check what your crash reporting tool collects.

## Common questions

### Is Flutter more secure than React Native?

Not in a way that should decide your choice. Dart is compiled to machine code, which is harder to read than a JavaScript bundle, but both can be reverse engineered. Server checks and token storage matter far more.

### Can I make an app impossible to hack?

No. You can make sure that a hacked app gets nothing extra, because the server refuses anything that user is not allowed to do.

Planning an app that handles customer data? See [Flutter and React Native app development](/services/mobile-app-development).
