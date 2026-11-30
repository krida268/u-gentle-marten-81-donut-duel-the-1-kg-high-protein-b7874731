import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `Donat 1 Kg Tepung Protein Tinggi — Empuk, Mengembang, Tidak Berminyak

Bahan: 1 kg tepung protein tinggi, 13 g ragi instan, 110 g gula, 2 telur, 500 ml susu hangat (40°C), 90 g mentega, 18 g garam, 1 sdt vanila.

Cara: 1. Campur tepung, ragi, gula, garam. 2. Tuang susu dan telur, uleni 5 menit. 3. Tambah mentega, uleni 12-15 menit sampai kalis elastis. 4. Proofing 1: bulatkan, tutup, 60 menit sampai mengembang 2x lipat. 5. Kempiskan, bagi 24 donat @75 g, bentuk dan lubangi tengahnya. 6. Proofing 2: 30-40 menit sampai terasa ringan. 7. Goreng minyak 170-175°C, 2 menit per sisi, tiriskan di rak kawat.

Topping: (A) Glaze gula: 200 g gula halus + 3 sdm susu + vanila, celup donat hangat. (B) Cokelat meses: lelehkan 150 g cokelat, oles tipis, taburi meses.

Tips: 1. Minyak 170-175°C; terlalu dingin donat menyerap minyak. 2. Jangan over-proofing — donat yang terlalu mengembang kempis saat digoreng. 3. Istirahatkan adonan 10 menit setelah uleni agar gluten rileks dan donat tetap lembut.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(`Wrote /output/entry.txt (${recipe.length} chars)`);
