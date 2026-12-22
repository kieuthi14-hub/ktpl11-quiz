// ==========================================
// NGÂN HÀNG CÂU HỎI KIỂM TRA HÓA HỌC 10
// Lớp 10C7 • 10 câu trắc nghiệm nhiều lựa chọn • 10 phút
// Hỗ trợ hiển thị kí hiệu đồng vị, ô orbital, chỉ số trên/dưới
// ==========================================

function iso(mass, atomic, sym) {
  return (
    `<span class="inline-flex items-center align-middle font-serif leading-none">` +
    `<span class="flex flex-col items-end text-[0.72em] leading-[1.05] pr-[2px] font-bold">` +
    `<span>${mass}</span><span>${atomic}</span>` +
    `</span>` +
    `<span class="text-[1.15em] font-bold">${sym}</span>` +
    `</span>`
  );
}

function orbitals(boxes) {
  return (
    `<span class="inline-flex items-center align-middle">` +
    boxes
      .map(
        (content, idx) =>
          `<span class="inline-flex items-center justify-center w-9 h-8 border-2 border-slate-700 bg-white text-slate-900 font-bold text-sm leading-none ${idx > 0 ? "-ml-[2px]" : ""}">${content || "&nbsp;"}</span>`
      )
      .join("") +
    `</span>`
  );
}

const HOAHOC10_QUESTIONS = [
  {
    qNum: 1,
    q: "Hạt mang điện trong hạt nhân nguyên tử là",
    options: [
      "Electron.",
      "Proton.",
      "Neutron.",
      "Neutron và electron."
    ],
    answer: 1,
    exp: "Hạt nhân nguyên tử gồm hạt proton (mang điện tích dương +1) và neutron (không mang điện). Electron mang điện tích âm nhưng chuyển động ở lớp vỏ nguyên tử."
  },
  {
    qNum: 2,
    q: "Một nguyên tử oxygen có cấu tạo từ 8 hạt proton, 9 hạt neutron và 8 hạt electron. Kí hiệu nguyên tử nào sau đây là đúng?",
    options: [
      `${iso(17, 8, "O")}`,
      `${iso(8, 17, "O")}`,
      `${iso(16, 8, "O")}`,
      `${iso(9, 8, "O")}`
    ],
    answer: 0,
    exp: `Số hiệu nguyên tử Z = số proton = 8. Số khối A = Z + N = 8 + 9 = 17. Kí hiệu nguyên tử chuẩn là ${iso(17, 8, "O")} (số khối A viết phía trên bên trái, số hiệu nguyên tử Z viết phía dưới bên trái).`
  },
  {
    qNum: 3,
    q: "Sự phân bố electron theo ô orbital nào dưới đây là đúng?",
    options: [
      orbitals(["↑↑"]),
      orbitals(["↑", "↑", "↑"]),
      orbitals(["↑↓", "↑", ""]),
      orbitals(["↑↑", "↑", "↑"])
    ],
    answer: 1,
    exp: "Theo nguyên lí Pauli, hai electron trong cùng một ô orbital phải có chiều spin ngược nhau (↑↓) nên A và D sai. Theo quy tắc Hund, trong cùng phân lớp, electron ưu tiên phân bố vào các ô orbital trống với spin cùng chiều trước khi ghép đôi nên C sai, B đúng."
  },
  {
    qNum: 4,
    q: "Nguyên tố X ở chu kì 3, nhóm IIIA, cấu hình electron nguyên tử của nguyên tố X là",
    options: [
      "1s<sup>2</sup>2s<sup>2</sup>2p<sup>3</sup>.",
      "1s<sup>2</sup>2s<sup>2</sup>2p<sup>6</sup>3s<sup>2</sup>3p<sup>1</sup>.",
      "1s<sup>2</sup>2s<sup>2</sup>2p<sup>5</sup>.",
      "1s<sup>2</sup>2s<sup>2</sup>2p<sup>6</sup>3s<sup>2</sup>3p<sup>3</sup>."
    ],
    answer: 1,
    exp: "Chu kì 3 → có 3 lớp electron. Nhóm IIIA → nguyên tố p hoặc s có 3 electron lớp ngoài cùng (3s<sup>2</sup>3p<sup>1</sup>). Vậy cấu hình electron đầy đủ là 1s<sup>2</sup>2s<sup>2</sup>2p<sup>6</sup>3s<sup>2</sup>3p<sup>1</sup> (Al, Z = 13)."
  },
  {
    qNum: 5,
    q: "Trong một chu kì, theo chiều tăng của điện tích hạt nhân biến đổi nào sau đây đúng?",
    options: [
      "Độ âm điện giảm.",
      "Bán kính nguyên tử tăng.",
      "Tính phi kim giảm.",
      "Độ âm điện tăng."
    ],
    answer: 3,
    exp: "Trong một chu kì, theo chiều tăng điện tích hạt nhân (từ trái sang phải): bán kính nguyên tử giảm, tính kim loại giảm, tính phi kim tăng và độ âm điện tăng."
  },
  {
    qNum: 6,
    q: "Biểu diễn sự tạo thành ion nào sau đây là đúng?",
    options: [
      "Na + 1e → Na<sup>+</sup>",
      "Cl<sub>2</sub> → 2Cl<sup>−</sup> + 2e",
      "Al → Al<sup>3+</sup> + 3e",
      "O<sub>2</sub> + 2e → 2O<sup>2−</sup>"
    ],
    answer: 2,
    exp: "Kim loại nhường electron tạo cation: Al → Al<sup>3+</sup> + 3e đúng. Các ý còn lại sai vì Na → Na<sup>+</sup> + 1e; Cl<sub>2</sub> + 2e → 2Cl<sup>−</sup>; O<sub>2</sub> + 4e → 2O<sup>2−</sup>."
  },
  {
    qNum: 7,
    q: "Anion X<sup>2−</sup> có cấu hình electron [Ne]3s<sup>2</sup>3p<sup>6</sup>. Nguyên tố X có tính chất nào sau đây?",
    options: [
      "Kim loại.",
      "Phi kim.",
      "Trơ của khí hiếm.",
      "Lưỡng tính."
    ],
    answer: 1,
    exp: "Anion X<sup>2−</sup> có 18 electron → nguyên tử X có 16 electron, cấu hình [Ne]3s<sup>2</sup>3p<sup>4</sup> (6 electron lớp ngoài cùng). Do đó X là phi kim (sulfur, S)."
  },
  {
    qNum: 8,
    q: "Theo quy tắc octet, nguyên tử sulfur (Z = 16) có xu hướng",
    options: [
      "Nhận 1 electron.",
      "Nhận 2 electron.",
      "Nhường 8 electron.",
      "Nhận 6 electron."
    ],
    answer: 1,
    exp: "Cấu hình electron của S (Z = 16) là 1s<sup>2</sup>2s<sup>2</sup>2p<sup>6</sup>3s<sup>2</sup>3p<sup>4</sup>, có 6 electron lớp ngoài cùng. Theo quy tắc octet, S có xu hướng nhận 2 electron để đạt 8 electron bền vững của khí hiếm."
  },
  {
    qNum: 9,
    q: "Cho Na (Z = 11), Mg (Z = 12), Al (Z = 13), khi tham gia liên kết thì các nguyên tử Na, Mg, Al có xu hướng tạo thành ion:",
    options: [
      "Na<sup>+</sup>, Mg<sup>+</sup>, Al<sup>+</sup>.",
      "Na<sup>+</sup>, Mg<sup>2+</sup>, Al<sup>4+</sup>.",
      "Na<sup>2+</sup>, Mg<sup>2+</sup>, Al<sup>3+</sup>.",
      "Na<sup>+</sup>, Mg<sup>2+</sup>, Al<sup>3+</sup>."
    ],
    answer: 3,
    exp: "Na (nhóm IA, 1e ngoài cùng) nhường 1e → Na<sup>+</sup>; Mg (nhóm IIA, 2e ngoài cùng) nhường 2e → Mg<sup>2+</sup>; Al (nhóm IIIA, 3e ngoài cùng) nhường 3e → Al<sup>3+</sup>."
  },
  {
    qNum: 10,
    q: `Cho các phát biểu sau về hợp chất ion:
<div class="mt-2 space-y-1 text-sm md:text-[15px] font-medium text-slate-700 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
  <div><b>(a)</b> Liên kết được tạo thành do lực hút tĩnh điện giữa các ion mang điện tích trái dấu.</div>
  <div><b>(b)</b> Được tạo thành giữa kim loại điển hình và phi kim điển hình.</div>
  <div><b>(c)</b> Có nhiệt độ nóng chảy và nhiệt độ sôi cao.</div>
  <div><b>(d)</b> Thường tồn tại ở trạng thái khí ở điều kiện thường.</div>
</div>
<div class="mt-2 font-bold text-slate-800">Số phát biểu đúng là</div>`,
    options: [
      "2.",
      "1.",
      "3.",
      "4."
    ],
    answer: 2,
    exp: "Các phát biểu đúng là (a), (b), (c) → có 3 phát biểu đúng. Phát biểu (d) sai vì hợp chất ion thường tồn tại ở trạng thái rắn (tinh thể ion) ở điều kiện thường."
  }
];

if (typeof window !== "undefined") {
  window.HOAHOC10_QUESTIONS = HOAHOC10_QUESTIONS;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    HOAHOC10_QUESTIONS,
    iso,
    orbitals
  };
}
