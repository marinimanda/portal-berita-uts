// --- CPMK-4: Validasi Form ---
const newsForm = document.getElementById('newsForm');
newsForm.addEventListener('submit', function(e) {
    e.preventDefault();
    let valid = true;
    document.querySelectorAll('.err').forEach(el => el.innerText = '');

    const author = document.getElementById('author').value;
    if(author.trim() === "") {
        document.getElementById('authorErr').innerText = "Nama wajib diisi!";
        valid = false;
    }

    const email = document.getElementById('email').value;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailPattern.test(email)) {
        document.getElementById('emailErr').innerText = "Gunakan format email yang benar!";
        valid = false;
    }

    const memberId = document.getElementById('memberId').value;
    if(memberId <= 0) {
        document.getElementById('memberIdErr').innerText = "ID harus angka positif!";
        valid = false;
    }

    if(valid) {
        alert("Artikel berhasil dikirim!");
        newsForm.reset();
    }
});

// --- CPMK-5: JavaScript DOM Dinamis ---
let articles = [
    { id: 1, title: "Tren AI 2026", cat: "Teknologi" },
    { id: 2, title: "Kesehatan Mental", cat: "Gaya Hidup" },
    { id: 3, title: "Finansial Berkelanjutan", cat: "Ekonomi" },
    { id: 4, title: "E-Sport & Stadion Pintar", cat: "Olahraga" }
];

const container = document.getElementById('dynamicContainer');

function renderList() {
    container.innerHTML = '';
    articles.forEach(item => {
        const row = document.createElement('div');
        row.className = 'list-item';
        row.innerHTML = `
            <span><strong>[${item.cat}]</strong> ${item.title}</span>
            <button class="del-btn" onclick="removeItem(${item.id})">Hapus</button>
        `;
        container.appendChild(row);
    });
}

function removeItem(id) {
    articles = articles.filter(a => a.id !== id);
    renderList();
}

function addDemoNews() {
    const newId = Date.now();
    articles.push({ id: newId, title: "Draft Berita Baru " + newId, cat: "Umum" });
    renderList();
}

renderList();