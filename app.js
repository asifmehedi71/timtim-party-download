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
  return new Intl.DateTimeFormat("bn-BD", {
    year: "numeric", month: "long", day: "numeric"
  }).format(new Date(value));
}

function showNoRelease() {
  versionEl.textContent = "প্রথম APK রিলিজ শিগগিরই আসছে";
  dateEl.textContent = "";
  statusEl.textContent = "এখনো কোনো APK প্রকাশ করা হয়নি। নতুন রিলিজ প্রকাশ হলে এই পেজ থেকেই ডাউনলোড করা যাবে।";
  notesEl.replaceChildren();
  const message = document.createElement("p");
  message.textContent = "প্রথম আপডেট প্রকাশের পর এখানে Version ও Update Notes দেখা যাবে।";
  notesEl.append(message);
  downloadLabel.textContent = "APK শিগগিরই আসছে";
  downloadButton.classList.add("disabled");
  downloadButton.href = "#";
  downloadButton.setAttribute("aria-disabled", "true");
}

function showError(message) {
  versionEl.textContent = "TIMTIM PARTY — সর্বশেষ APK";
  dateEl.textContent = "Version 1.0.0";
  statusEl.textContent = message + " তবে সরাসরি APK ডাউনলোড করা যাবে।";
  notesEl.replaceChildren();
  const paragraph = document.createElement("p");
  paragraph.textContent = "নতুন রিলিজ প্রকাশ হলে ওয়েবসাইটের ডাউনলোড লিংক আপডেট করতে হবে।";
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
      showError("GitHub API-র অনুরোধের সীমা সাময়িকভাবে পূর্ণ হয়েছে। পরে আবার চেষ্টা করো।");
      return;
    }
    if (!response.ok) {
      showError(`GitHub থেকে তথ্য পাওয়া যায়নি (HTTP ${response.status})।`);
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

    versionEl.textContent = release.tag_name || "সর্বশেষ ভার্সন";
    dateEl.textContent = release.published_at ? `প্রকাশিত: ${formatDate(release.published_at)}` : "";

    notesEl.replaceChildren();
    const heading = document.createElement("h3");
    heading.textContent = release.name || release.tag_name || "সর্বশেষ আপডেট";
    const body = document.createElement("p");
    body.textContent = release.body || "এই রিলিজের জন্য কোনো আপডেট নোট দেওয়া হয়নি।";
    notesEl.append(heading, body);

    if (!apk) {
      downloadLabel.textContent = "APK পাওয়া যায়নি";
      statusEl.textContent = "সর্বশেষ রিলিজে APK ফাইল সংযুক্ত করা হয়নি।";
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
    statusEl.textContent = `ফাইল: ${apk.name} • ${(apk.size / (1024 * 1024)).toFixed(1)} MB`;
  } catch (error) {
    console.error("TIMTIM release lookup error:", error);
    showError("GitHub-এর সঙ্গে সংযোগ করা যাচ্ছে না। নেটওয়ার্ক বা GitHub API সাময়িক সমস্যা হতে পারে।");
  }
}

loadLatestRelease();


// TIMTIM PARTY welcome sound: browsers may block autoplay until visitor interacts.
(function setupWelcomeSound() {
  const welcomeAudio = new Audio("./Tim%20Tim%20Party%20Sound%20Weeb%20site.mp3");
  welcomeAudio.preload = "auto";
  welcomeAudio.volume = 0.85;
  welcomeAudio.setAttribute("aria-label", "TIMTIM PARTY welcome sound");

  const soundButton = document.createElement("button");
  soundButton.type = "button";
  soundButton.textContent = "🔊 Play welcome sound";
  soundButton.className = "welcome-sound-button";
  soundButton.setAttribute("aria-label", "Play TIMTIM PARTY welcome sound");
  soundButton.hidden = true;
  document.body.append(soundButton);

  const playWelcome = async () => {
    try {
      welcomeAudio.currentTime = 0;
      await welcomeAudio.play();
      soundButton.hidden = true;
    } catch (error) {
      soundButton.hidden = false;
    }
  };

  soundButton.addEventListener("click", playWelcome);
  window.addEventListener("pageshow", () => {
    playWelcome();
  }, { once: true });
})();
