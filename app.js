const OWNER = "asifmehedi71";
const REPOSITORY = "timtim-party-download";
const RELEASES_API = `https://api.github.com/repos/${OWNER}/${REPOSITORY}/releases?per_page=10`;

const versionEl = document.getElementById("version");
const dateEl = document.getElementById("release-date");
const statusEl = document.getElementById("status");
const downloadButton = document.getElementById("download-button");
const downloadLabel = document.getElementById("download-label");
const notesEl = document.getElementById("release-notes");

document.getElementById("year").textContent = new Date().getFullYear();

function formatDate(value) {
  if (!value) return "";
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric", month: "long", day: "numeric"
  }).format(new Date(value));
}

function showNoRelease() {
  versionEl.textContent = "First APK release coming soon";
  dateEl.textContent = "";
  statusEl.textContent = "No APK has been published yet. Once the first release is available, you can download it directly from this page.";
  notesEl.replaceChildren();
  const message = document.createElement("p");
  message.textContent = "Version details and update notes will appear here after the first release.";
  notesEl.append(message);
  downloadLabel.textContent = "APK শিগগিরই আসছে";
  downloadButton.classList.add("disabled");
  downloadButton.href = "#";
  downloadButton.setAttribute("aria-disabled", "true");
}

function showError(message) {
  versionEl.textContent = "TIMTIM PARTY — Latest APK";
  dateEl.textContent = "Version 1.0.0";
  statusEl.textContent = message + "  A direct APK download is still available.";
  notesEl.replaceChildren();
  const paragraph = document.createElement("p");
  paragraph.textContent = "The website download link should be updated when a new release is published.";
  notesEl.append(paragraph);
  downloadLabel.textContent = "Download APK";
  downloadButton.classList.remove("disabled");
  downloadButton.href = "https://github.com/asifmehedi71/timtim-party-download/releases/latest/download/TIMTIM_PARTY_DEBUG_APK.1.apk";
  downloadButton.removeAttribute("aria-disabled");
  downloadButton.setAttribute("download", "TIMTIM_PARTY_DEBUG_APK.1.apk");
}

async function loadLatestRelease() {
  try {
    const response = await fetch(RELEASES_API, {
      headers: { Accept: "application/vnd.github+json" },
      cache: "no-store"
    });

    if (response.status === 403 || response.status === 429) {
      showError("The GitHub API rate limit has been reached. Please try again later.");
      return;
    }
    if (!response.ok) {
      showError(`Unable to retrieve release information from GitHub (HTTP ${response.status}).`);
      return;
    }

    const releases = await response.json();
    if (!Array.isArray(releases) || releases.length === 0) {
      showNoRelease();
      return;
    }

    const release = releases.find(item => !item.draft && !item.prerelease) || releases[0];
    const apk = (release.assets || []).find(asset =>
      typeof asset.name === "string" && asset.name.toLowerCase().endsWith(".apk")
    );

    versionEl.textContent = release.tag_name || "Latest version";
    dateEl.textContent = release.published_at ? `Published: ${formatDate(release.published_at)}` : "";

    notesEl.replaceChildren();
    const heading = document.createElement("h3");
    heading.textContent = release.name || release.tag_name || "সর্বশেষ আপডেট";
    const body = document.createElement("p");
    body.textContent = release.body || "No update notes are available for this release.";
    notesEl.append(heading, body);

    if (!apk) {
      downloadLabel.textContent = "APK পাওয়া যায়নি";
      statusEl.textContent = "সর্বশেষ রিলিজে No APK file is attached to the latest release.";
      downloadButton.classList.add("disabled");
      downloadButton.href = "#";
      downloadButton.setAttribute("aria-disabled", "true");
      return;
    }

    downloadButton.href = apk.browser_download_url;
    downloadButton.classList.remove("disabled");
    downloadButton.removeAttribute("aria-disabled");
    downloadButton.setAttribute("download", apk.name);
    downloadLabel.textContent = "Download APK";
    statusEl.textContent = `File: ${apk.name} • ${(apk.size / (1024 * 1024)).toFixed(1)} MB`;
  } catch (error) {
    console.error("TIMTIM release lookup error:", error);
    showError("Unable to connect to GitHub. Check your network or try again later.");
  }
}

loadLatestRelease();


// Welcome sound starts only after a visitor taps, as required by mobile browsers.
(function () {
  const button = document.getElementById("welcome-sound-button");
  if (!button) return;
  const audio = new Audio("./Tim%20Tim%20Party%20Sound%20Weeb%20site.mp3");
  audio.preload = "auto";
  audio.volume = 0.85;
  button.addEventListener("click", async function () {
    try {
      audio.currentTime = 0;
      await audio.play();
      button.textContent = "TIMTIM PARTY sound is playing";
      button.classList.add("is-playing");
    } catch (error) {
      button.textContent = "Sound unavailable — please try again";
      console.error("Welcome sound error:", error);
    }
  });
})();
