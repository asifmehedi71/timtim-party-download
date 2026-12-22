# TIMTIM PARTY Download Website

Public landing page for the official TIMTIM PARTY Android APK.

## Current features
- Responsive dark navy / blue landing page
- Reads the latest public GitHub Release from this repository
- Shows release tag, publish date, release notes and APK asset size
- Enables download only when a release contains an `.apk` asset
- No frontend secrets or third-party JavaScript dependencies

## Publish with GitHub Pages
1. Open repository **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select branch `main` and folder `/ (root)`, then Save.
4. GitHub will provide the public Pages URL after deployment.

## Publish a new APK
Create a GitHub Release in this repository and attach the APK file as a release asset. The website automatically displays the latest published release.

## Important security notes
- Never put GitHub tokens, passwords, private keys, or admin credentials in this public repository.
- This first version is a public download landing page only. A secure private admin upload panel requires a server-side authentication and upload workflow; it must not be implemented with a password hard-coded in browser JavaScript.
- GitHub Releases are used for APK distribution because the APK is larger than the practical size limit for a GitHub Pages site file.
