   const mods = [
    {
        name: "Arabic Villagers Mod",
        description: "مود القرويين باللغة العربية لماينكرافت.",
        version: "Bedrock",
        image: "./image/villagers.jpg",
        download: "https://github.com/russianakram240-a11y/pixel-dz-mods/releases/download/v1.0.0/arabic-mod.mcaddon"
    }
];

// عرض المودات
const modsContainer = document.getElementById("modsContainer");

function displayMods(list) {
    if (!modsContainer) return;

    modsContainer.innerHTML = "";

    list.forEach(mod => {
        modsContainer.innerHTML += `
            <div class="mod-card">
                <img src="${mod.image}" alt="${mod.name}">
                <div class="mod-info">
                    <h2>${mod.name}</h2>
                    <p>${mod.description}</p>
                    <p>${mod.version}</p>
                    <a href="${mod.download}" class="download-btn">
                        Download
                    </a>
                </div>
            </div>
        `;
    });
}

displayMods(mods);

// نظام التحديثات
const currentVersion = "1.0.0";
const updateBtn = document.getElementById("updateBtn");
const updateMessage = document.getElementById("updateMessage");

if (updateBtn && updateMessage) {
    updateBtn.addEventListener("click", async () => {
        try {
            const response = await fetch("./version.json?t=" + Date.now());

            if (!response.ok) {
                throw new Error("Update check failed");
            }

            const data = await response.json();

            if (data.version !== currentVersion) {
                updateMessage.textContent = "يوجد تحديث جديد!";
            } else {
                updateMessage.textContent =
                    "أنت تستخدم أحدث إصدار: " + data.version;
            }
        } catch (error) {
            updateMessage.textContent =
                "تعذر التحقق من التحديث. حاول لاحقاً.";
        }
    });
}

// زر تثبيت التطبيق
let installPrompt;

const installBtn = document.getElementById("installBtn");

if (installBtn) {
    window.addEventListener("beforeinstallprompt", (e) => {
        e.preventDefault();
        installPrompt = e;
        installBtn.hidden = false;
    });

    installBtn.addEventListener("click", async () => {
        if (!installPrompt) return;

        installPrompt.prompt();
        await installPrompt.userChoice;

        installPrompt = null;
        installBtn.hidden = true;
    });
}

// Service Worker
if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./service-worker.js")
            .then(() => console.log("PIXEL DZ MODS Ready!"))
            .catch(error => console.error(error));
    });
}