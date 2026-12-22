const OWNER = "asifmehedi71";
const REPOSITORY = "timtim-party-download";
const RELEASES_API = `https://api.github.com/repos/${OWNER}/${REPOSITORY}/releases/latest`;

const versionEl = document.getElementById("version");
const dateEl = document.getElementById("release-date");
const statusEl = document.getElementById("status");
const downloadButton = document.getElementById("download-button");
const downloadLabel = document.getElementById("download-label");
const notesEl = document.getElementById("release-notes");

document.getElementById("year").textContent = new Date().getFullYear();

function formatDate(value) {
  if (!value) return "";
  return new Intl.DateTimeFormat("bn-BD", { year: "numeric", month: "long", day: "numeric" }).format(new Date(value));
}

function showNoRelease() {
  versionEl.textContent = "প্রথম APK রিলিজ শিগগিরই আসছে";
  statusEl.textContent = "এখনো কোনো APK প্রকাশ করা হয়নি। নতুন রিলিজ প্রকাশ হলে এই পেজ থেকেই ডাউনলোড করা যাবে।";
  notesEl.innerHTML = "<p>প্রথম আপডেট প্রকাশের পর এখানে Version ও Update Notes দেখা যাবে।</p>";
  downloadLabel.textContent = "APK শিগগিরই আসছে";
}

async function loadLatestRelease() {
  try {
    const response = await fetch(RELEASES_API, {
      headers: { Accept: "application/vnd.github+json" },
      cache: "no-store"
    });
    if (response.status === 404) return showNoRelease();
    if (!response.ok) throw new Error(`Release lookup failed: ${response.status}`);

    const release = await response.json();
    const apk = (release.assets || []).find(asset => asset.name.toLowerCase().endsWith(".apk"));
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
      return;
    }

    downloadButton.href = apk.browser_download_url;
    downloadButton.classList.remove("disabled");
    downloadButton.removeAttribute("aria-disabled");
    downloadButton.setAttribute("download", apk.name);
    downloadLabel.textContent = "Download APK";
    statusEl.textContent = `ফাইল: ${apk.name} • ${(apk.size / (1024 * 1024)).toFixed(1)} MB`;
  } catch (error) {
    versionEl.textContent = "রিলিজ তথ্য এখন পাওয়া যাচ্ছে না";
    downloadLabel.textContent = "আবার চেষ্টা করো";
    statusEl.textContent = "ইন্টারনেট সংযোগ পরীক্ষা করে কিছুক্ষণ পর আবার চেষ্টা করো।";
    notesEl.textContent = "সর্বশেষ আপডেটের তথ্য লোড করা যায়নি।";
    console.error(error);
  }
}

loadLatestRelease();