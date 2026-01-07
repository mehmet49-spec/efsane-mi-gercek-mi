const legendsData = [
    {
        rank: 1,
        title: "Atlantis Kıtası",
        origin: "Yunan Mitolojisi",
        category: "Kayıp Uygarlık",
        verdict: "🤔 Muhtemelen Efsane",
        description: "Platon’un yazılarına göre Atlantis, gelişmiş bir uygarlıktı ancak büyük bir felaketle yok oldu."
    },
    {
        rank: 2,
        title: "Bermuda Şeytan Üçgeni",
        origin: "Atlantik Okyanusu",
        category: "Gizemli Bölge",
        verdict: "⚠️ Abartılmış Gerçek",
        description: "Gemi ve uçak kayıpları çoğunlukla hava koşulları ve insan hatasıyla açıklanıyor."
    },
    {
        rank: 3,
        title: "Loch Ness Canavarı",
        origin: "İskoçya",
        category: "Kriptid",
        verdict: "🐉 Efsane",
        description: "1930’lardan beri birçok fotoğraf ve iddia ortaya atıldı ancak kanıtlanamadı."
    },
    {
        rank: 4,
        title: "Area 51",
        origin: "ABD / Nevada",
        category: "Komplo Teorisi",
        verdict: "👽 Kısmen Gerçek",
        description: "Gizli askeri üs gerçek, uzaylı iddiaları ise kanıtlanmış değil."
    }
];

const grid = document.getElementById("legends-grid");
const tableBody = document.getElementById("legends-table-body");

/* KARTLAR */
function renderCards() {
    grid.innerHTML = "";
    legendsData.forEach((l, i) => {
        const card = document.createElement("div");
        card.className = "legend-card fade-in";
        card.innerHTML = `
            <span class="rank">#${l.rank}</span>
            <h3>${l.title}</h3>
            <p>${l.origin}</p>
            <strong>${l.verdict}</strong>
        `;
        card.addEventListener("click", () => openModal(l));
        grid.appendChild(card);
    });
}

/* TABLO */
function renderTable() {
    tableBody.innerHTML = "";
    legendsData.forEach(l => {
        tableBody.innerHTML += `
            <tr>
                <td>${l.rank}</td>
                <td>${l.title}</td>
                <td>${l.origin}</td>
            </tr>
        `;
    });
}

/* MODAL */
function openModal(legend) {
    document.getElementById("modal-title").innerText = legend.title;
    document.getElementById("modal-text").innerText = legend.description;
    document.getElementById("modal").classList.add("show");
}

function closeModal() {
    document.getElementById("modal").classList.remove("show");
}

/* MENU */
document.getElementById("menu-button").onclick = () => {
    document.getElementById("main-nav").classList.toggle("is-active");
};

renderCards();
renderTable();

