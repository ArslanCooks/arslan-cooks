# Arslan Cooks — APK Store

A responsive, Apple-inspired white storefront for Android apps, with BankPath featured.

## Upload to your existing GitHub Pages repository

1. Download and extract `arslan-cooks-apk-store.zip`.
2. Open `https://github.com/ArslanCooks/arslan-cooks`.
3. Upload the contents of the extracted folder to the repository root (not the enclosing folder).
4. Keep your existing GitHub Pages source/branch setting. If Pages is configured to publish from `/ (root)`, `index.html` must be in the repository root.
5. Upload `bankpath.apk` and `dusksleep.apk` into the `apps/` folder, or remove/edit the Dusk Sleep listing if you do not want it shown yet.
6. Edit `apps.json` to enter accurate app versions, update dates and descriptions.
7. Commit the changes and wait for GitHub Pages to deploy.

Website URL: https://arslancooks.github.io/arslan-cooks/

## Adding another app

Add its APK under `apps/`, then add an object to the `apps` array in `apps.json`:
```json
{
  "id": "my-new-app",
  "name": "My New App",
  "version": "1.0.0",
  "updated": "2026-12-25",
  "category": "Productivity",
  "description": "A short, accurate description.",
  "apk": "apps/my-new-app.apk",
  "featured": false
}
```
The current homepage has a dedicated featured area for BankPath and a prebuilt Dusk Sleep card. The JavaScript reads app metadata and checks APK availability for these cards. For a fully dynamic new card, add a matching card in `index.html` using the same `data-app-download` and `<id>-hint` pattern.

## Notes

- This is a static website; it does not upload files to GitHub automatically.
- Replace placeholder app details with verified information before publishing.
- GitHub Pages serves files publicly. Anyone with the URL can download APKs you upload.
- Consider publishing large APKs as GitHub Release assets instead of committing them to the repository.
- APK downloads are not the same as Google Play distribution. Users may see Android's unknown-app installation warning.
