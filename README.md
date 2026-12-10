# Arslan Cooks 👻 — Android app publishing hub

A static, mobile-friendly APK catalogue for GitHub Pages.

## Files
- `index.html` — responsive catalogue website
- `apps.json` — application data; edit this to add or update apps
- `privacy.html` — starter privacy information; edit before publishing

## Add an application
Edit `apps.json` and add another object inside the `apps` array:

```json
{
  "name": "My App",
  "slug": "my-app",
  "category": "Productivity",
  "version": "1.0.0",
  "size": "18 MB",
  "description": "A short, accurate description.",
  "features": ["Feature one", "Feature two"],
  "packageId": "com.example.myapp",
  "updated": "2026-12-10",
  "downloadUrl": https://github.com/ArslanCooks/BankPathPakistan/releases/latest/download/BankPath.Pakistan_v1.0.apk",
  "releaseUrl": "https://github.com/[YOUR-USERNAME](https://github.com/ArslanCooks/BankPathPakistan/releases/latest/download/BankPath.Pakistan_v1.0.apk)/my-app/releases",
  "icon": "📱"
}
```

Important:
- `downloadUrl` must point to the exact APK asset filename in a published GitHub Release.
- `releaseUrl` should point to the app repository's Releases page.
- Use your real GitHub username and repository names.
- Keep JSON valid: use double quotes, commas between fields, and no trailing comma.
- Do not put passwords, signing keystores, API secrets, private user data, or confidential files in a public repository.
- This website is a catalogue, not an app store and not Google Play. Users install APKs at their own discretion.

## Publish on GitHub Pages
1. Create a public repository named `arslan-cooks`.
2. Upload `index.html`, `apps.json`, and `privacy.html` to the repository root.
3. Open repository Settings → Pages.
4. Under Build and deployment, choose Deploy from a branch.
5. Choose `main` and `/ (root)`, then Save.
6. Wait for deployment. Your site URL will look like `https://YOUR-USERNAME.github.io/arslan-cooks/`.

## Publish APKs
For each app, create a separate public repository, e.g. `my-app`.
1. Open Releases → Draft a new release.
2. Create a tag such as `v1.0.0`.
3. Upload your signed APK. Keep its asset filename stable, e.g. `my-app.apk`.
4. Publish the release.
5. Put the exact release asset URL in `apps.json`, then commit the change.

For an asset named `my-app.apk`, the standard latest-release URL is:
`https://github.com/YOUR-USERNAME/my-app/releases/latest/download/my-app.apk`

## Updates
Build a new signed APK using the same Android application ID and signing key, increase versionCode/versionName, then publish a new release. Update the website's version and date in `apps.json`. Keep a secure backup of your signing key and passwords.
