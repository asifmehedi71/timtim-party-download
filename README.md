# TIMTIM PARTY Download Website

Public landing page for the official TIMTIM PARTY Android APK.

## Current features
- Responsive dark navy / blue landing page
- Reads the latest public GitHub Release from this repository
- Shows release tag, publish date, release notes and APK asset size
- Enables download only when a release contains an APK asset
- Footer owner link opens GitHub's authenticated Release creation page
- No frontend secrets or third-party JavaScript dependencies

## Publish with GitHub Pages
1. Open repository Settings, then Pages.
2. Choose Deploy from a branch.
3. Select branch main and folder root, then Save.
4. Public URL: https://asifmehedi71.github.io/timtim-party-download/

## Publish or update the APK (owner only)
1. Sign in to GitHub using the account that has permission to write to this repository.
2. Open the website and tap Owner: Manage APK at the bottom, or visit:
   https://github.com/asifmehedi71/timtim-party-download/releases/new
3. Enter a version tag such as v1.0.1 and a release title.
4. Add the update notes.
5. Attach the new APK file under Attach binaries.
6. Publish the release. The public website automatically reads the latest published release and displays its APK.

Only repository users with appropriate write permission can publish a release. Other visitors cannot upload an APK through this link.

## Security and hosting limits
- GitHub Pages hosts the public website and GitHub Releases stores APK files.
- The owner link uses GitHub's own sign-in and permission checks; it is not a custom password-based admin panel.
- A custom upload dashboard needs a trusted server-side authentication and upload service. Never put GitHub tokens, passwords, private keys, or admin credentials in this public repository.
- APK files should be attached to Releases, not committed to the Pages website repository.
