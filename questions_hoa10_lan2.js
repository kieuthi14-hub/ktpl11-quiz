// ==========================================
// NGÂN HÀNG ĐỀ KIỂM TRA THƯỜNG XUYÊN HÓA HỌC 10 - LẦN 2
// Lớp 10C7 • 8 mã đề trộn (201 - 208) • 10 câu • 10 phút
// Hiển thị chuẩn công thức hóa học, công thức Lewis & electron của HCl
// ==========================================

const HOA10_L2_CODES = ["201", "202", "203", "204", "205", "206", "207", "208"];

function hclLewis() {
  return (
    `<span class="inline-flex items-center align-middle font-serif font-bold text-[1.02em] leading-none px-1 py-0.5 bg-white border border-slate-200 rounded-md">` +
    `<span>H</span>` +
    `<span class="inline-block w-3.5 h-[2px] bg-slate-800 mx-0.5 align-middle"></span>` +
    `<span class="relative inline-flex items-center justify-center px-[7px] py-[7px] leading-none">` +
    `<span>Cl</span>` +
    `<span class="absolute top-[1px] left-1/2 -translate-x-1/2 flex gap-[2px]"><span class="w-[3.5px] h-[3.5px] rounded-full bg-slate-800"></span><span class="w-[3.5px] h-[3.5px] rounded-full bg-slate-800"></span></span>` +
    `<span class="absolute bottom-[1px] left-1/2 -translate-x-1/2 flex gap-[2px]"><span class="w-[3.5px] h-[3.5px] rounded-full bg-slate-800"></span><span class="w-[3.5px] h-[3.5px] rounded-full bg-slate-800"></span></span>` +
    `<span class="absolute right-[1px] top-1/2 -translate-y-1/2 flex flex-col gap-[2px]"><span class="w-[3.5px] h-[3.5px] rounded-full bg-slate-800"></span><span class="w-[3.5px] h-[3.5px] rounded-full bg-slate-800"></span></span>` +
    `</span>` +
    `</span>`
  );
}

function hclElectron() {
  return (
    `<span class="inline-flex items-center align-middle font-serif font-bold text-[1.02em] leading-none px-1 py-0.5 bg-white border border-slate-200 rounded-md">` +
    `<span>H</span>` +
    `<span class="inline-flex flex-col gap-[2px] mx-[3px]"><span class="w-[3.5px] h-[3.5px] rounded-full bg-slate-800"></span><span class="w-[3.5px] h-[3.5px] rounded-full bg-slate-800"></span></span>` +
    `<span class="relative inline-flex items-center justify-center px-[7px] py-[7px] leading-none">` +
    `<span>Cl</span>` +
    `<span class="absolute top-[1px] left-1/2 -translate-x-1/2 flex gap-[2px]"><span class="w-[3.5px] h-[3.5px] rounded-full bg-slate-800"></span><span class="w-[3.5px] h-[3.5px] rounded-full bg-slate-800"></span></span>` +
    `<span class="absolute bottom-[1px] left-1/2 -translate-x-1/2 flex gap-[2px]"><span class="w-[3.5px] h-[3.5px] rounded-full bg-slate-800"></span><span class="w-[3.5px] h-[3.5px] rounded-full bg-slate-800"></span></span>` +
    `<span class="absolute right-[1px] top-1/2 -translate-y-1/2 flex flex-col gap-[2px]"><span class="w-[3.5px] h-[3.5px] rounded-full bg-slate-800"></span><span class="w-[3.5px] h-[3.5px] rounded-full bg-slate-800"></span></span>` +
    `</span>` +
    `</span>`
  );
}

const HOA10_L2_BASE = [
  {
    origNum: 1,
    q: "Đại lượng đặc trưng cho khả năng hút electron của nguyên tử các nguyên tố khi hình thành liên kết hoá học là",
    options: [
      "Tính kim loại.",
      "Tính phi kim.",
      "Điện tích hạt nhân.",
      "Độ âm điện."
    ],
    answer: 3,
    exp: "Độ âm điện là đại lượng đặc trưng cho khả năng hút electron của nguyên tử một nguyên tố hoá học khi tạo thành liên kết hoá học."
  },
  {
    origNum: 2,
    q: "Nguyên tố có Z = 15 thuộc loại nguyên tố nào?",
    options: [
      "s.",
      "p.",
      "d.",
      "f."
    ],
    answer: 1,
    exp: "Cấu hình electron của nguyên tố có Z = 15 (P) là 1s<sup>2</sup>2s<sup>2</sup>2p<sup>6</sup>3s<sup>2</sup>3p<sup>3</sup>. Electron cuối cùng điền vào phân lớp p nên đây là nguyên tố p."
  },
  {
    origNum: 3,
    q: "Khi hình thành liên kết hóa học, nguyên tử có số hiệu nào sau đây có xu hướng nhường 2 electron để đạt tới cấu hình electron bền vững theo quy tắc octet?",
    options: [
      "(Z = 12).",
      "(Z = 9).",
      "(Z = 11).",
      "(Z = 10)."
    ],
    answer: 0,
    exp: "Z = 12 (Mg) có cấu hình 1s<sup>2</sup>2s<sup>2</sup>2p<sup>6</sup>3s<sup>2</sup> (2 electron lớp ngoài cùng) → xu hướng nhường 2e để đạt cấu hình bền vững [Ne]. Z = 9 nhận 1e; Z = 11 nhường 1e; Z = 10 là khí hiếm bền vững."
  },
  {
    origNum: 4,
    q: "Trong phân tử CO<sub>2</sub> có chứa loại liên kết nào sau đây (biết độ âm điện của nguyên tử C là 2,55 và O là 3,44)?",
    options: [
      "Liên kết ion.",
      "Liên kết cộng hóa trị phân cực.",
      "Liên kết cho – nhận.",
      "Liên kết cộng hóa trị không phân cực."
    ],
    answer: 1,
    exp: "Hiệu độ âm điện Δχ = 3,44 − 2,55 = 0,89 (nằm trong khoảng 0,4 ≤ Δχ &lt; 1,7) nên liên kết C=O trong CO<sub>2</sub> là liên kết cộng hóa trị phân cực."
  },
  {
    origNum: 5,
    q: "Quá trình tạo thành ion Ca<sup>2+</sup> nào sau đây là đúng?",
    options: [
      "Ca → Ca<sup>2+</sup> + 2e.",
      "Ca → Ca<sup>2+</sup> + 1e.",
      "Ca + 2e → Ca<sup>2+</sup>.",
      "Ca + 1e → Ca<sup>2+</sup>."
    ],
    answer: 0,
    exp: "Kim loại Ca (nhóm IIA, 2 electron lớp ngoài cùng) nhường 2 electron để tạo cation Ca<sup>2+</sup>: Ca → Ca<sup>2+</sup> + 2e."
  },
  {
    origNum: 6,
    q: "Cho 2 nguyên tố: X (Z = 20) và Y (Z = 8). Công thức phân tử và bản chất liên kết của hợp chất tạo bởi X và Y là",
    options: [
      "XY, liên kết ion.",
      "X<sub>2</sub>Y, liên kết ion.",
      "XY, liên kết cộng hóa trị có cực.",
      "XY<sub>2</sub>, liên kết cộng hóa trị có cực."
    ],
    answer: 0,
    exp: "X (Z = 20, Ca) nhường 2e tạo X<sup>2+</sup>; Y (Z = 8, O) nhận 2e tạo Y<sup>2−</sup>. Tỉ lệ ion là 1 : 1 nên công thức là XY (CaO), liên kết giữa kim loại điển hình và phi kim điển hình là liên kết ion."
  },
  {
    origNum: 7,
    q: "Cation X<sup>2+</sup> (ion dương) có cấu hình electron ở lớp vỏ ngoài cùng 2p<sup>6</sup>. Cấu hình electron của nguyên tử X là",
    options: [
      "1s<sup>2</sup>2s<sup>2</sup>2p<sup>2</sup>.",
      "1s<sup>2</sup>2s<sup>2</sup>2p<sup>6</sup>3s<sup>2</sup>.",
      "1s<sup>2</sup>2s<sup>2</sup>2p<sup>4</sup>.",
      "1s<sup>2</sup>2s<sup>2</sup>2p<sup>5</sup>."
    ],
    answer: 1,
    exp: "Cation X<sup>2+</sup> có cấu hình 1s<sup>2</sup>2s<sup>2</sup>2p<sup>6</sup> (10 electron) → nguyên tử X có 10 + 2 = 12 electron: 1s<sup>2</sup>2s<sup>2</sup>2p<sup>6</sup>3s<sup>2</sup> (Mg)."
  },
  {
    origNum: 8,
    q: "Nguyên tố R có cấu hình electron: 1s<sup>2</sup>2s<sup>2</sup>2p<sup>3</sup>. Công thức hợp chất oxide ứng với hóa trị cao nhất của R là:",
    options: [
      "R<sub>2</sub>O<sub>5</sub>.",
      "R<sub>2</sub>O<sub>3</sub>.",
      "R<sub>2</sub>O<sub>7</sub>.",
      "RO<sub>3</sub>."
    ],
    answer: 0,
    exp: "R có 5 electron lớp ngoài cùng (2s<sup>2</sup>2p<sup>3</sup>) → thuộc nhóm VA → hóa trị cao nhất với oxygen là V → công thức oxide cao nhất là R<sub>2</sub>O<sub>5</sub> (N<sub>2</sub>O<sub>5</sub>)."
  },
  {
    origNum: 9,
    q: `Nguyên tử của nguyên tố X có cấu hình electron 1s<sup>2</sup>2s<sup>2</sup>2p<sup>6</sup>3s<sup>2</sup>3p<sup>6</sup>4s<sup>1</sup>, nguyên tử của nguyên tố Y có cấu hình electron 1s<sup>2</sup>2s<sup>2</sup>2p<sup>5</sup>. Cho các phát biểu sau:
<div class="mt-2 space-y-1 text-sm md:text-[15px] font-medium text-slate-700 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
  <div><b>(a)</b> Y là nguyên tố s, X là nguyên tố p.</div>
  <div><b>(b)</b> X có 19 electron, thuộc chu kì 4, nhóm IA, là một kim loại.</div>
  <div><b>(c)</b> Ở điều kiện thường, hợp chất tạo thành bởi X và Y ở trạng thái lỏng.</div>
  <div><b>(d)</b> Liên kết giữa X và Y thuộc loại liên kết ion.</div>
</div>
<div class="mt-2 font-bold text-slate-800">Số phát biểu đúng là:</div>`,
    options: ["1", "2", "3", "4"],
    answer: 1,
    keepOptionOrder: true,
    exp: "X là K (Z = 19, nguyên tố s, chu kì 4, nhóm IA, kim loại); Y là F (Z = 9, nguyên tố p, phi kim). (a) sai vì đảo ngược; (b) đúng; (c) sai vì hợp chất ion KF là chất rắn ở điều kiện thường; (d) đúng. Vậy có 2 phát biểu đúng."
  },
  {
    origNum: 10,
    q: `Cho các công thức của hydrochloric acid:
<div class="mt-2 mb-2 flex flex-wrap items-center gap-3 text-sm md:text-[15px] font-semibold text-slate-800 bg-emerald-50/70 p-3 rounded-xl border border-emerald-200">
  <span><b>(1)</b> HCl</span>
  <span><b>(2)</b> ${hclLewis()}</span>
  <span><b>(3)</b> ${hclElectron()}</span>
  <span><b>(4)</b> H – Cl</span>
</div>
<div class="space-y-1 text-sm md:text-[15px] font-medium text-slate-700 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
  <div><b>(a)</b> Công thức (1) là công thức cấu tạo.</div>
  <div><b>(b)</b> Công thức (2) là công thức Lewis.</div>
  <div><b>(c)</b> Công thức (3) là công thức electron.</div>
  <div><b>(d)</b> Trong HCl tồn tại sự xen phủ trục giữa AO s với AO p.</div>
</div>
<div class="mt-2 font-bold text-slate-800">Số phát biểu đúng là:</div>`,
    options: ["1", "2", "3", "4"],
    answer: 2,
    keepOptionOrder: true,
    exp: "(a) sai vì (1) HCl là công thức phân tử (công thức cấu tạo là (4) H – Cl); (b) đúng; (c) đúng; (d) đúng vì liên kết σ trong HCl hình thành do xen phủ trục giữa AO 1s của H và AO 3p của Cl. Vậy có 3 phát biểu đúng."
  }
];

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function seededShuffle(arr, rng) {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const HOA10_L2_BANKS = {};
HOA10_L2_CODES.forEach((code, idx) => {
  const rng = mulberry32(20261224 + (idx + 1) * 7919);
  const shuffledQs = seededShuffle(HOA10_L2_BASE, rng);
  HOA10_L2_BANKS[code] = shuffledQs.map((item, qIdx) => {
    if (item.keepOptionOrder) {
      return {
        qNum: qIdx + 1,
        origNum: item.origNum,
        q: item.q,
        options: item.options.slice(),
        answer: item.answer,
        exp: item.exp
      };
    }
    const mapped = seededShuffle(
      item.options.map((html, oIdx) => ({ html, isCorrect: oIdx === item.answer })),
      rng
    );
    return {
      qNum: qIdx + 1,
      origNum: item.origNum,
      q: item.q,
      options: mapped.map(o => o.html),
      answer: mapped.findIndex(o => o.isCorrect),
      exp: item.exp
    };
  });
});

if (typeof window !== "undefined") {
  window.HOA10_L2_CODES = HOA10_L2_CODES;
  window.HOA10_L2_BASE = HOA10_L2_BASE;
  window.HOA10_L2_BANKS = HOA10_L2_BANKS;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    HOA10_L2_CODES,
    HOA10_L2_BASE,
    HOA10_L2_BANKS,
    hclLewis,
    hclElectron
  };
}
