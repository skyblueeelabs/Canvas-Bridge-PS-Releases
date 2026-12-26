(function () {
  "use strict";

  const GH_API = "https://api.github.com/repos/SkyblueeeLabs/Canvas-Bridge-PS-Releases/releases/latest";
  const GITEE_BASE = "https://gitee.com/skyblueee_1024/Canvas-Bridge-PS-Releases/releases";
  const THEME_STORAGE_KEY = "cb_site_theme";

  function applyTheme(theme) {
    const isDark = theme === "dark";
    if (isDark) {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }

    const toggleBtn = document.getElementById("themeToggleBtn");
    if (toggleBtn) {
      toggleBtn.textContent = isDark ? "☀ 浅色" : "🌙 深色";
      toggleBtn.setAttribute("aria-label", isDark ? "切换到浅色主题" : "切换到深色主题");
      toggleBtn.setAttribute("aria-pressed", isDark ? "true" : "false");
    }
  }

  function setupThemeToggle() {
    let initialTheme = "light";
    try {
      if (localStorage.getItem(THEME_STORAGE_KEY) === "dark") {
        initialTheme = "dark";
      }
    } catch (_) {
      // 存储受限时回退默认浅色主题
    }

    applyTheme(initialTheme);

    const toggleBtn = document.getElementById("themeToggleBtn");
    if (!toggleBtn) return;

    toggleBtn.addEventListener("click", () => {
      const currentIsDark = document.documentElement.getAttribute("data-theme") === "dark";
      const nextTheme = currentIsDark ? "light" : "dark";
      applyTheme(nextTheme);
      try {
        localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
      } catch (_) {
        // 忽略受限存储写入失败
      }
    });
  }

  function formatSize(bytes) {
    if (!bytes || bytes <= 0) return "";
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  }

  async function hydrateLatestRelease() {
    try {
      const res = await fetch(GH_API, {
        headers: { Accept: "application/vnd.github+json" }
      });
      if (!res.ok) return;
      const data = await res.json();
      const tag = data.tag_name || "";
      if (!tag) return;

      const assets = Array.isArray(data.assets) ? data.assets : [];
      const setupAsset = assets.find(
        (a) => typeof a.name === "string" && a.name.endsWith("-setup.exe")
      );

      const navVer = document.getElementById("navVersion");
      const giteeVer = document.getElementById("giteeVerLabel");
      const githubSize = document.getElementById("githubSizeLabel");
      const btnGithub = document.getElementById("btnGithubDownload");
      const btnGitee = document.getElementById("btnGiteeDownload");
      const navDownload = document.getElementById("navDownloadBtn");
      const latestTag = document.getElementById("latestReleaseTag");
      const latestDate = document.getElementById("latestReleaseDate");

      if (navVer) navVer.textContent = tag;
      if (latestTag) latestTag.textContent = tag;

      if (data.published_at && latestDate) {
        latestDate.textContent = String(data.published_at).slice(0, 10);
      }

      if (setupAsset) {
        const sizeText = formatSize(setupAsset.size);
        if (giteeVer) giteeVer.textContent = sizeText ? `${tag} · ${sizeText}` : tag;
        if (githubSize) githubSize.textContent = sizeText ? `${tag} · ${sizeText}` : tag;
        if (btnGithub && setupAsset.browser_download_url) {
          btnGithub.setAttribute("href", setupAsset.browser_download_url);
        }
        const giteeDirect = `${GITEE_BASE}/download/${encodeURIComponent(tag)}/${encodeURIComponent(setupAsset.name)}`;
        if (btnGitee) btnGitee.setAttribute("href", giteeDirect);
        if (navDownload) navDownload.setAttribute("href", giteeDirect);
      }
    } catch (_) {
      // 网络受限时保留静态默认下载链接
    }
  }

  function setupLightbox() {
    const box = document.getElementById("lightbox");
    const imgEl = document.getElementById("lightboxImg");
    const capEl = document.getElementById("lightboxCaption");
    const closeBtn = document.getElementById("lightboxClose");
    if (!box || !imgEl || !capEl) return;

    function close() {
      box.hidden = true;
      imgEl.src = "";
    }

    document.querySelectorAll("img.zoomable").forEach((img) => {
      img.addEventListener("click", () => {
        imgEl.src = img.getAttribute("src") || "";
        imgEl.alt = img.getAttribute("alt") || "";
        capEl.textContent = img.getAttribute("alt") || "";
        box.hidden = false;
      });
    });

    if (closeBtn) closeBtn.addEventListener("click", close);
    box.addEventListener("click", (e) => {
      if (e.target === box) close();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !box.hidden) close();
    });
  }

  setupThemeToggle();
  hydrateLatestRelease();
  setupLightbox();
})();
