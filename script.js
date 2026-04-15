const computerData = {
    1: {
        title: "Generasi Pertama (1940 - 1956)",
        tech: "Vacuum Tubes (Tabung Vakum)",
        desc: "Komputer generasi ini berukuran sangat besar, memenuhi seluruh ruangan, dan sangat cepat panas.",
        examples: "ENIAC, EDVAC, UNIVAC I",
        points: ["Menggunakan bahasa mesin (0 & 1)", "Memori sangat kecil", "Instalasi listrik sangat besar"]
    },
    2: {
        title: "Generasi Kedua (1956 - 1963)",
        tech: "Transistor",
        desc: "Transistor menggantikan tabung vakum, membuat komputer lebih kecil, lebih cepat, dan lebih hemat energi.",
        examples: "IBM 7094, CDC 1604",
        points: ["Mulai menggunakan bahasa assembly", "Lebih murah dan efisien", "Penyimpanan magnetik diperkenalkan"]
    },
    3: {
        title: "Generasi Ketiga (1964 - 1971)",
        tech: "Integrated Circuits (IC)",
        desc: "Ribuan transistor ditempatkan pada satu chip silikon tunggal. Munculnya monitor dan keyboard.",
        examples: "IBM 360, PDP-8",
        points: ["Penggunaan Sistem Operasi (OS)", "Mampu menjalankan banyak aplikasi sekaligus", "Skala ukuran semakin ringkas"]
    },
    4: {
        title: "Generasi Keempat (1971 - Sekarang)",
        tech: "Microprocessor (VLSI)",
        desc: "Ribuan IC dimasukkan ke dalam satu chip mikroprosesor tunggal. Ini adalah era PC yang kita kenal.",
        examples: "Apple II, IBM PC, Laptop",
        points: ["Lahirnya Internet", "GUI (Antarmuka Grafis) seperti Windows & Mac", "Chip Intel dan AMD mendominasi"]
    },
    5: {
        title: "Generasi Kelima (Masa Depan)",
        tech: "Artificial Intelligence (AI)",
        desc: "Fokus pada pengolahan bahasa alami dan kemampuan belajar mandiri (Neural Networks).",
        examples: "Superkomputer, Robotika, Quantum Computer",
        points: ["Pemrosesan Paralel", "Teknologi Superkonduktor", "Voice Recognition & Machine Learning"]
    }
};

function showGen(num) {
    // Update button active state
    const buttons = document.querySelectorAll('.tab-btn');
    buttons.forEach((btn, index) => {
        btn.classList.toggle('active', index === num - 1);
    });

    // Update Content
    const data = computerData[num];
    const display = document.getElementById('content-display');
    
    display.innerHTML = `
        <h2>${data.title}</h2>
        <p><strong>Teknologi Utama:</strong> <span class="highlight">${data.tech}</span></p>
        <p>${data.desc}</p>
        <h3>Karakteristik:</h3>
        <ul>
            ${data.points.map(p => `<li>${p}</li>`).join('')}
        </ul>
        <p><strong>Contoh:</strong> ${data.examples}</p>
    `;
}

// Inisialisasi tampilan awal
showGen(1);