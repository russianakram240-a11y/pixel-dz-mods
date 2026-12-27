
    const mods = [
    {
        name: "Arabic Villagers Mod",
        description: "مود القرويين باللغة العربية لماينكرافت.",
        version: "Bedrock",
        image: "file:///C:/Users/Acer/Desktop/pixel-dz-mods/image/villagers.jpg", 
        download: "mods/Arabic-mods.msaddon"
    }
];

const modsContainer = document.getElementById("modsContainer");

function displayMods(list) {
    modsContainer.innerHTML = "";

    list.forEach(mod => {
        modsContainer.innerHTML += `
            <div class="mod-card">
               
                <div class="mod-info">
                    <h2>${mod.name}</h2>
                    <p>${mod.description}</p>
                    <p>${mod.version}</p>
                    <a href="${mod.download}" download class="download-btn">
                        Download
                    </a>
                </div>
            </div>
        `;
    });
}

displayMods(mods);