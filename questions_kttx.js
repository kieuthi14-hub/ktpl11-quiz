// ==========================================
// NGÂN HÀNG 8 MÃ ĐỀ KIỂM TRA THƯỜNG XUYÊN (121 - 128)
// Môn: Giáo dục kinh tế và pháp luật 11
// Thời gian: 15 phút • 5 câu Trắc nghiệm + 5 câu Trả lời ngắn
// ==========================================

const KTTX11_CODES = ["121", "122", "123", "124", "125", "126", "127", "128"];

const SHORT_CONCEPTS = {
  hoc_tap: {
    canonical: "Năng lực học tập.",
    accepted: [
      "nang luc hoc tap",
      "hoc tap",
      "nang luc tu hoc",
      "tu hoc",
      "tu hoc tap",
      "nang luc tu hoc tap",
      "hoc hoi",
      "nang luc hoc hoi",
      "tu hoc hoi",
      "tich luy kien thuc",
      "nang luc hoc tap tich luy kien thuc",
      "hoc tap tich luy kien thuc",
      "hoc tap va ren luyen",
      "tu trau doi"
    ]
  },
  lanh_dao: {
    canonical: "Năng lực lãnh đạo.",
    accepted: [
      "nang luc lanh dao",
      "lanh dao",
      "lanh dao doanh nghiep",
      "nang luc lanh dao doanh nghiep",
      "dinh huong chien luoc",
      "nang luc dinh huong"
    ]
  },
  quan_li: {
    canonical: "Năng lực quản lí.",
    accepted: [
      "nang luc quan li",
      "quan li",
      "quan li kinh doanh",
      "nang luc quan li kinh doanh",
      "quan tri",
      "nang luc quan tri",
      "to chuc quan li",
      "nang luc to chuc quan li",
      "nang luc to chuc",
      "dieu hanh",
      "nang luc dieu hanh"
    ]
  },
  chuyen_mon: {
    canonical: "Năng lực chuyên môn.",
    accepted: [
      "nang luc chuyen mon",
      "chuyen mon",
      "chuyen mon nghiep vu",
      "nang luc chuyen mon nghiep vu",
      "nghiep vu",
      "nang luc nghiep vu",
      "kien thuc chuyen mon",
      "ki nang chuyen mon",
      "tay nghe chuyen mon"
    ]
  },
  cho_ai: {
    canonical: "Kinh doanh cho ai?",
    accepted: [
      "kinh doanh cho ai",
      "ban cho ai",
      "ban hang cho ai",
      "kinh doanh ban cho ai",
      "ban san pham cho ai",
      "phuc vu ai",
      "kinh doanh phuc vu ai",
      "cho ai",
      "khach hang la ai",
      "khach hang nao",
      "doi tuong khach hang",
      "doi tuong khach hang nao",
      "doi tuong nao",
      "ban cho doi tuong nao",
      "ban cho doi tuong khach hang nao",
      "ban cho khach hang nao",
      "kinh doanh cho doi tuong nao",
      "kinh doanh cho doi tuong khach hang nao",
      "xac dinh doi tuong khach hang",
      "xac dinh khach hang"
    ]
  },
  mat_hang_gi: {
    canonical: "Kinh doanh mặt hàng gì?",
    accepted: [
      "kinh doanh mat hang gi",
      "mat hang gi",
      "mat hang nao",
      "ban mat hang gi",
      "ban mat hang nao",
      "kinh doanh mat hang nao",
      "kinh doanh gi",
      "kinh doanh cai gi",
      "ban hang gi",
      "ban gi",
      "ban cai gi",
      "ban san pham gi",
      "ban san pham nao",
      "kinh doanh san pham gi",
      "kinh doanh san pham nao",
      "san pham gi",
      "ban loai gi",
      "ban loai nao",
      "ban banh gi",
      "ban banh loai nao",
      "ban loai banh nao"
    ]
  },
  sang_tao: {
    canonical: "Tính sáng tạo.",
    accepted: [
      "tinh sang tao",
      "sang tao",
      "co tinh sang tao",
      "su sang tao",
      "moi la",
      "tinh moi la",
      "doc dao",
      "tinh doc dao",
      "sang tao moi la",
      "sang tao doc dao"
    ]
  },
  trach_nhiem: {
    canonical: "Trách nhiệm.",
    accepted: [
      "trach nhiem",
      "co trach nhiem",
      "tinh than trach nhiem",
      "pham chat trach nhiem",
      "tinh trach nhiem",
      "trach nhiem xa hoi",
      "trach nhiem voi xa hoi",
      "trach nhiem cong dong",
      "trach nhiem voi cong dong",
      "trach nhiem voi moi truong",
      "trach nhiem bao ve moi truong",
      "trach nhiem voi dat nuoc"
    ]
  },
  ton_trong_con_nguoi: {
    canonical: "Tôn trọng con người.",
    accepted: [
      "ton trong con nguoi",
      "pham chat ton trong con nguoi",
      "ton trong",
      "ton trong nhan vien",
      "ton trong khach hang",
      "ton trong nguoi lao dong",
      "ton trong doi thu",
      "ton trong doi thu canh tranh",
      "ton trong quyen loi",
      "ton trong moi nguoi"
    ]
  },
  gan_ket_loi_ich: {
    canonical: "Gắn kết các lợi ích.",
    accepted: [
      "gan ket cac loi ich",
      "gan ket loi ich",
      "pham chat gan ket cac loi ich",
      "pham chat gan ket loi ich",
      "hai hoa loi ich",
      "hai hoa cac loi ich",
      "ket hop loi ich",
      "ket hop cac loi ich",
      "gan loi ich",
      "gan ket loi ich doanh nghiep va xa hoi",
      "gan ket loi ich doanh nghiep voi xa hoi",
      "gan ket loi ich cong dong",
      "loi ich chung",
      "vi loi ich cong dong"
    ]
  },
  trung_thuc: {
    canonical: "Trung thực.",
    accepted: [
      "trung thuc",
      "pham chat trung thuc",
      "tinh trung thuc",
      "su trung thuc",
      "giu chu tin",
      "chu tin",
      "thanh that",
      "khong gian lan",
      "trung thuc giu chu tin"
    ]
  },
  nguyen_tac: {
    canonical: "Nguyên tắc.",
    accepted: [
      "nguyen tac",
      "pham chat nguyen tac",
      "tinh nguyen tac",
      "co nguyen tac",
      "tuan thu nguyen tac",
      "giu nguyen tac",
      "dung nguyen tac",
      "tuan thu noi quy",
      "giu bi mat kinh doanh",
      "bao mat kinh doanh"
    ]
  },
  tuan_thu_phap_luat: {
    canonical: "Tuân thủ pháp luật.",
    accepted: [
      "tuan thu phap luat",
      "quy tac tuan thu phap luat",
      "pham chat tuan thu phap luat",
      "chap hanh phap luat",
      "tuan thu luat",
      "tuan thu luat phap",
      "chap hanh luat phap",
      "thuong ton phap luat",
      "tuan thu quy dinh phap luat",
      "tuan thu quy dinh cua phap luat"
    ]
  }
};

function normViText(s) {
  return String(s || "")
    .trim()
    .replace(/^(?:c[aâ]u\s*\d+\s*[:.\-]?|tr[aả]\s*l[oờ]i\s*[:.\-]?|[đd][aá]p\s*[aá]n\s*[:.\-]?)\s*/gi, "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\bly\b/g, "li")
    .replace(/\bky\b/g, "ki")
    .replace(/\s+/g, " ")
    .trim();
}

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function hasPhrase(haystack, phrase) {
  if (!haystack || !phrase) return false;
  const re = new RegExp(`(?:^|\\s)${escapeRegExp(phrase)}(?=$|\\s)`);
  return re.test(haystack);
}

function levenshtein(a, b) {
  const m = a.length;
  const n = b.length;
  if (Math.abs(m - n) > 1) return 2;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

function gradeShortAnswer(rawInput, qData) {
  const norm = normViText(rawInput);
  if (!norm) return false;

  const concept = qData && qData.conceptId ? SHORT_CONCEPTS[qData.conceptId] : null;
  const targetAccepted = Array.from(
    new Set([
      ...(concept ? concept.accepted : []),
      ...((qData && Array.isArray(qData.accepted)) ? qData.accepted.map(normViText) : [])
    ])
  ).filter(Boolean);

  if (targetAccepted.length === 0) return false;

  let stripped = norm;
  const leadPattern = /^(?:the hien|do la|day la|la|pham chat|quy tac|dac diem|cau hoi)\s+/;
  while (leadPattern.test(stripped)) {
    stripped = stripped.replace(leadPattern, "").trim();
  }

  if (targetAccepted.includes(norm) || targetAccepted.includes(stripped)) {
    return true;
  }

  if (norm.length <= 110) {
    const matchesTarget = targetAccepted.some(p => hasPhrase(norm, p) || hasPhrase(stripped, p));
    if (matchesTarget) {
      const matchesOther = Object.entries(SHORT_CONCEPTS).some(([cid, c]) => {
        if (qData && cid === qData.conceptId) return false;
        return c.accepted.some(p => hasPhrase(norm, p) || hasPhrase(stripped, p));
      });
      return !matchesOther;
    }
  }

  const candidates = stripped && stripped !== norm ? [norm, stripped] : [norm];
  const matchesTargetFuzzy = candidates.some(cand =>
    cand.length >= 6 && targetAccepted.some(p => p.length >= 7 && levenshtein(cand, p) <= 1)
  );
  if (matchesTargetFuzzy) {
    const matchesOtherFuzzy = Object.entries(SHORT_CONCEPTS).some(([cid, c]) => {
      if (qData && cid === qData.conceptId) return false;
      return candidates.some(cand =>
        cand.length >= 6 && c.accepted.some(p => p.length >= 7 && levenshtein(cand, p) <= 1)
      );
    });
    return !matchesOtherFuzzy;
  }

  return false;
}

const KTTX11_BANKS = {
  "121": [
    {
      qNum: 1,
      type: "mcq",
      q: "Khi xây dựng ý tưởng kinh doanh, người kinh doanh cần trả lời những câu hỏi nào?",
      options: [
        "Mặt hàng gì, bán ở đâu, bán cho ai, giá bao nhiêu?",
        "Mặt hàng gì, bán như thế nào, bán cho ai?",
        "Vốn bao nhiêu, bán ở đâu, lãi bao nhiêu, khi nào hòa vốn?",
        "Mặt hàng gì, giá bao nhiêu, bán cho ai, bán ở đâu?"
      ],
      answer: 1,
      exp: "Khi xây dựng ý tưởng kinh doanh, người kinh doanh cần xác định: kinh doanh mặt hàng gì, kinh doanh cho ai và kinh doanh như thế nào."
    },
    {
      qNum: 2,
      type: "mcq",
      q: "Năng lực quản lí của người kinh doanh thể hiện ở việc nào sau đây?",
      options: [
        "Định hướng chiến lược, năng động, sáng tạo, nắm bắt cơ hội kinh doanh.",
        "Có kiến thức chuyên môn về ngành đang kinh doanh.",
        "Tổ chức, thiết lập các mối quan hệ trong kinh doanh.",
        "Tích lũy kiến thức, rèn luyện kĩ năng kinh doanh."
      ],
      answer: 2,
      exp: "Năng lực quản lí thể hiện ở việc tổ chức, thiết lập các mối quan hệ và điều phối hoạt động kinh doanh."
    },
    {
      qNum: 3,
      type: "mcq",
      q: "Nhu cầu sản phẩm trên thị trường thuộc nguồn nào giúp tạo ý tưởng kinh doanh?",
      options: [
        "Nhu cầu sản phẩm trên thị trường.",
        "Đam mê và hiểu biết của người kinh doanh.",
        "Khả năng huy động các nguồn lực.",
        "Tính sáng tạo của người kinh doanh."
      ],
      answer: 0,
      exp: "Nhu cầu sản phẩm trên thị trường là nguồn cơ hội từ bên ngoài giúp hình thành ý tưởng kinh doanh."
    },
    {
      qNum: 4,
      type: "mcq",
      q: "Đạo đức kinh doanh là gì?",
      options: [
        "Tập hợp các nguyên tắc, chuẩn mực đạo đức cơ bản trong kinh doanh.",
        "Tập hợp các quy định pháp luật bắt buộc trong hoạt động kinh doanh của doanh nghiệp.",
        "Tập hợp các thói quen tốt của người kinh doanh trong cuộc sống.",
        "Tập hợp các quy tắc ứng xử trong gia đình và ngoài xã hội."
      ],
      answer: 0,
      exp: "Đạo đức kinh doanh là tập hợp các nguyên tắc, chuẩn mực đạo đức cơ bản được biểu hiện cụ thể trong hoạt động kinh doanh."
    },
    {
      qNum: 5,
      type: "mcq",
      q: "Một cửa hàng luôn bán đúng giá niêm yết và không gian lận về cân đo. Hành vi này thể hiện phẩm chất nào?",
      options: [
        "Trách nhiệm.",
        "Nguyên tắc.",
        "Tôn trọng con người.",
        "Trung thực."
      ],
      answer: 3,
      exp: "Bán đúng giá niêm yết, không gian lận cân đo là biểu hiện của phẩm chất trung thực trong đạo đức kinh doanh."
    },
    {
      qNum: 6,
      type: "short",
      q: "Chị L thường xuyên tham gia các khóa đào tạo để cập nhật kiến thức kinh doanh mới. Chị L thể hiện năng lực nào?",
      display: "Năng lực học tập.",
      conceptId: "hoc_tap",
      exp: "Thường xuyên học hỏi, tham gia đào tạo để cập nhật kiến thức mới thể hiện năng lực học tập."
    },
    {
      qNum: 7,
      type: "short",
      q: "Anh T muốn mở quán cà phê nhưng chưa biết sẽ bán cho đối tượng khách hàng nào. Anh T cần trả lời câu hỏi nào khi xây dựng ý tưởng kinh doanh?",
      display: "Kinh doanh cho ai?",
      conceptId: "cho_ai",
      exp: "Xác định đối tượng khách hàng là trả lời câu hỏi: Kinh doanh cho ai?"
    },
    {
      qNum: 8,
      type: "short",
      q: "Một doanh nghiệp đầu tư hệ thống xử lí nước thải để không gây ô nhiễm môi trường. Hành vi này thể hiện phẩm chất nào?",
      display: "Trách nhiệm.",
      conceptId: "trach_nhiem",
      exp: "Bảo vệ môi trường, không gây ô nhiễm thể hiện phẩm chất trách nhiệm trong đạo đức kinh doanh."
    },
    {
      qNum: 9,
      type: "short",
      q: "Một doanh nghiệp luôn trả lương đúng hạn và đảm bảo quyền lợi cho nhân viên. Hành vi này thể hiện phẩm chất nào?",
      display: "Tôn trọng con người.",
      conceptId: "ton_trong_con_nguoi",
      exp: "Bảo đảm quyền lợi chính đáng của người lao động là biểu hiện của phẩm chất tôn trọng con người."
    },
    {
      qNum: 10,
      type: "short",
      q: "Một doanh nghiệp vừa tăng lợi nhuận vừa đóng góp cho cộng đồng địa phương. Hành vi này thể hiện phẩm chất nào?",
      display: "Gắn kết các lợi ích.",
      conceptId: "gan_ket_loi_ich",
      exp: "Kết hợp hài hòa giữa lợi ích doanh nghiệp và lợi ích cộng đồng, xã hội thể hiện phẩm chất gắn kết các lợi ích."
    }
  ],
  "122": [
    {
      qNum: 1,
      type: "mcq",
      q: "Ý tưởng kinh doanh cần có những đặc điểm nào?",
      options: [
        "Sáng tạo, độc đáo, ít tốn kém, dễ thực hiện.",
        "Khả thi, nhanh chóng, ít rủi ro, dễ bán hàng.",
        "Sáng tạo, khả thi, mang lại lợi nhuận.",
        "Mới lạ, hấp dẫn, dễ thực hiện, vốn đầu tư thấp."
      ],
      answer: 2,
      exp: "Một ý tưởng kinh doanh tốt cần bảo đảm tính sáng tạo, tính khả thi và mang lại lợi nhuận."
    },
    {
      qNum: 2,
      type: "mcq",
      q: "Cơ hội kinh doanh cần đáp ứng những điều kiện nào?",
      options: [
        "Bền vững, lâu dài, ít cạnh tranh.",
        "Bền vững, hấp dẫn, đúng thời cơ.",
        "Hấp dẫn, nhanh chóng, nhiều lợi nhuận.",
        "Đúng thời cơ, ít vốn, dễ thực hiện."
      ],
      answer: 1,
      exp: "Cơ hội kinh doanh tốt cần đáp ứng điều kiện: bền vững, hấp dẫn và đúng thời cơ."
    },
    {
      qNum: 3,
      type: "mcq",
      q: "Nguồn nội tại giúp tạo ý tưởng kinh doanh gồm những yếu tố nào?",
      options: [
        "Nhu cầu thị trường, nguồn cung ứng và sự cạnh tranh.",
        "Đam mê, nhu cầu thị trường và khả năng huy động vốn.",
        "Hiểu biết, nguồn cung ứng và sự cạnh tranh trên thị trường.",
        "Đam mê, hiểu biết và khả năng huy động nguồn lực."
      ],
      answer: 3,
      exp: "Nguồn nội tại xuất phát từ bản thân người kinh doanh gồm: đam mê, hiểu biết và khả năng huy động nguồn lực."
    },
    {
      qNum: 4,
      type: "mcq",
      q: "Thực hiện tốt đạo đức kinh doanh có tác dụng nào sau đây?",
      options: [
        "Nâng cao chất lượng và uy tín của doanh nghiệp.",
        "Giảm chi phí sản xuất và chi phí quản lí của doanh nghiệp.",
        "Tăng số lượng nhân viên và mở rộng thị trường tiêu thụ.",
        "Mở rộng quy mô sản xuất và tăng số lượng sản phẩm bán ra."
      ],
      answer: 0,
      exp: "Thực hiện tốt đạo đức kinh doanh góp phần nâng cao chất lượng sản phẩm và uy tín của doanh nghiệp."
    },
    {
      qNum: 5,
      type: "mcq",
      q: "Biểu hiện nào sau đây thể hiện phẩm chất tôn trọng con người trong đạo đức kinh doanh?",
      options: [
        "Giữ chữ tín với khách hàng và đối tác kinh doanh lâu dài.",
        "Tôn trọng, bảo đảm quyền lợi chính đáng của nhân viên.",
        "Thực hiện đúng quy định của đơn vị, đảm bảo bí mật kinh doanh.",
        "Gắn lợi ích doanh nghiệp với lợi ích của khách hàng và xã hội."
      ],
      answer: 1,
      exp: "Tôn trọng và bảo đảm quyền lợi chính đáng của nhân viên thể hiện phẩm chất tôn trọng con người."
    },
    {
      qNum: 6,
      type: "short",
      q: "Người kinh doanh năng động, sáng tạo thể hiện năng lực nào?",
      display: "Năng lực lãnh đạo.",
      conceptId: "lanh_dao",
      exp: "Sự năng động, sáng tạo, định hướng chiến lược của chủ thể kinh doanh thể hiện năng lực lãnh đạo."
    },
    {
      qNum: 7,
      type: "short",
      q: "Anh Hùng làm nghề sửa chữa điện thoại, có tay nghề cao và am hiểu sâu về các dòng máy. Anh Hùng thể hiện năng lực nào của người kinh doanh?",
      display: "Năng lực chuyên môn.",
      conceptId: "chuyen_mon",
      exp: "Tay nghề cao và sự am hiểu sâu về ngành nghề đang kinh doanh thể hiện năng lực chuyên môn."
    },
    {
      qNum: 8,
      type: "short",
      q: "Sự tôn trọng thiên nhiên và bảo vệ môi trường là biểu hiện của phẩm chất đạo đức kinh doanh nào?",
      display: "Trách nhiệm.",
      conceptId: "trach_nhiem",
      exp: "Tôn trọng thiên nhiên, bảo vệ môi trường là biểu hiện của phẩm chất trách nhiệm."
    },
    {
      qNum: 9,
      type: "short",
      q: "Một doanh nghiệp kinh doanh đúng ngành nghề đã đăng kí và nộp thuế đầy đủ, đúng hạn. Doanh nghiệp này thực hiện quy tắc đạo đức doanh nhân Việt Nam nào?",
      display: "Tuân thủ pháp luật.",
      conceptId: "tuan_thu_phap_luat",
      exp: "Kinh doanh đúng ngành nghề đăng kí và nộp thuế đầy đủ, đúng hạn là thực hiện quy tắc tuân thủ pháp luật."
    },
    {
      qNum: 10,
      type: "short",
      q: "Một doanh nghiệp tiết lộ bí mật kinh doanh của đối tác cho đối thủ cạnh tranh. Hành vi này vi phạm phẩm chất đạo đức kinh doanh nào?",
      display: "Nguyên tắc.",
      conceptId: "nguyen_tac",
      exp: "Đảm bảo bí mật kinh doanh là yêu cầu của phẩm chất nguyên tắc; tiết lộ bí mật là vi phạm phẩm chất nguyên tắc."
    }
  ],
  "123": [
    {
      qNum: 1,
      type: "mcq",
      q: "Đam mê, hiểu biết và khả năng huy động nguồn lực thuộc nguồn nào giúp tạo ý tưởng kinh doanh?",
      options: [
        "Nguồn bên ngoài.",
        "Nguồn nội tại.",
        "Nguồn cung ứng.",
        "Nguồn thị trường."
      ],
      answer: 1,
      exp: "Đam mê, hiểu biết và khả năng huy động nguồn lực thuộc nguồn lợi thế nội tại của chủ thể kinh doanh."
    },
    {
      qNum: 2,
      type: "mcq",
      q: "Chị M mở cửa hàng hoa vào dịp lễ, khi nhu cầu mua hoa tăng cao. Chị M đã nắm bắt được điều gì?",
      options: [
        "Ý tưởng kinh doanh.",
        "Năng lực lãnh đạo.",
        "Nguồn nội tại.",
        "Cơ hội kinh doanh."
      ],
      answer: 3,
      exp: "Tận dụng điều kiện thuận lợi đúng thời điểm nhu cầu tăng cao là nắm bắt cơ hội kinh doanh."
    },
    {
      qNum: 3,
      type: "mcq",
      q: "Năng lực lãnh đạo của người kinh doanh thể hiện ở việc nào sau đây?",
      options: [
        "Định hướng chiến lược, năng động, sáng tạo, nắm bắt cơ hội.",
        "Tổ chức, thiết lập và duy trì các mối quan hệ trong kinh doanh.",
        "Có kiến thức chuyên môn về ngành đang kinh doanh.",
        "Tích lũy kiến thức, rèn luyện kĩ năng kinh doanh."
      ],
      answer: 0,
      exp: "Năng lực lãnh đạo thể hiện ở việc định hướng chiến lược, năng động, sáng tạo và nắm bắt cơ hội."
    },
    {
      qNum: 4,
      type: "mcq",
      q: "Thực hiện tốt đạo đức kinh doanh giúp doanh nghiệp đạt được điều gì?",
      options: [
        "Giảm chi phí sản xuất và chi phí quản lí.",
        "Tăng số lượng nhân viên và mở rộng thị trường.",
        "Nâng cao chất lượng và uy tín của doanh nghiệp.",
        "Mở rộng quy mô sản xuất và tăng sản phẩm bán ra."
      ],
      answer: 2,
      exp: "Thực hiện tốt đạo đức kinh doanh giúp doanh nghiệp nâng cao chất lượng và uy tín trên thị trường."
    },
    {
      qNum: 5,
      type: "mcq",
      q: "Biểu hiện nào sau đây thể hiện phẩm chất nguyên tắc trong đạo đức kinh doanh?",
      options: [
        "Giữ chữ tín với khách hàng và đối tác kinh doanh lâu dài.",
        "Tôn trọng, bảo đảm quyền lợi chính đáng của nhân viên.",
        "Thực hiện đúng quy định của đơn vị, đảm bảo bí mật.",
        "Gắn lợi ích doanh nghiệp với lợi ích của khách hàng và xã hội."
      ],
      answer: 2,
      exp: "Tuân thủ quy định của đơn vị và bảo đảm bí mật kinh doanh là biểu hiện của phẩm chất nguyên tắc."
    },
    {
      qNum: 6,
      type: "short",
      q: "Anh T phân công công việc cho nhân viên, kiểm tra tiến độ và điều phối hoạt động bán hàng. Anh T thể hiện năng lực nào?",
      display: "Năng lực quản lí.",
      conceptId: "quan_li",
      exp: "Phân công công việc, kiểm tra tiến độ và điều phối hoạt động bán hàng thể hiện năng lực quản lí."
    },
    {
      qNum: 7,
      type: "short",
      q: "Anh K dành thời gian mỗi tuần để học hỏi thêm về quản lí tài chính và marketing. Anh K thể hiện năng lực nào?",
      display: "Năng lực học tập.",
      conceptId: "hoc_tap",
      exp: "Chủ động dành thời gian học hỏi kiến thức tài chính và marketing thể hiện năng lực học tập."
    },
    {
      qNum: 8,
      type: "short",
      q: "Một doanh nghiệp quảng cáo đúng sự thật về chất lượng sản phẩm, không phóng đại. Hành vi này thể hiện phẩm chất nào?",
      display: "Trung thực.",
      conceptId: "trung_thuc",
      exp: "Quảng cáo đúng sự thật, không gian dối thể hiện phẩm chất trung thực."
    },
    {
      qNum: 9,
      type: "short",
      q: "Một doanh nghiệp luôn lắng nghe ý kiến của khách hàng và giải quyết khiếu nại một cách thỏa đáng. Hành vi này thể hiện phẩm chất nào?",
      display: "Tôn trọng con người.",
      conceptId: "ton_trong_con_nguoi",
      exp: "Lắng nghe, bảo đảm quyền lợi khách hàng là biểu hiện của phẩm chất tôn trọng con người."
    },
    {
      qNum: 10,
      type: "short",
      q: "Một doanh nghiệp giữ kín thông tin về công thức sản phẩm mới của mình. Hành vi này thể hiện phẩm chất nào?",
      display: "Nguyên tắc.",
      conceptId: "nguyen_tac",
      exp: "Giữ kín bí mật công thức sản phẩm thể hiện phẩm chất nguyên tắc."
    }
  ],
  "124": [
    {
      qNum: 1,
      type: "mcq",
      q: "Lợi thế nội tại giúp tạo ý tưởng kinh doanh gồm những yếu tố nào?",
      options: [
        "Đam mê, hiểu biết, khả năng huy động nguồn lực.",
        "Nhu cầu thị trường, nguồn cung ứng, sự cạnh tranh.",
        "Đam mê, nhu cầu thị trường, khả năng huy động vốn.",
        "Hiểu biết, nguồn cung ứng, sự cạnh tranh trên thị trường."
      ],
      answer: 0,
      exp: "Lợi thế nội tại gồm đam mê, hiểu biết và khả năng huy động các nguồn lực của người kinh doanh."
    },
    {
      qNum: 2,
      type: "mcq",
      q: "Năng lực chuyên môn của người kinh doanh thể hiện ở việc nào sau đây?",
      options: [
        "Định hướng chiến lược, năng động, sáng tạo, nắm bắt cơ hội kinh doanh.",
        "Tổ chức, thiết lập các mối quan hệ trong kinh doanh.",
        "Có kiến thức, kĩ năng chuyên môn về ngành đang kinh doanh.",
        "Tích lũy kiến thức, rèn luyện kĩ năng kinh doanh."
      ],
      answer: 2,
      exp: "Năng lực chuyên môn là có kiến thức, kĩ năng chuyên môn vững vàng về ngành nghề đang kinh doanh."
    },
    {
      qNum: 3,
      type: "mcq",
      q: "Chị D nghĩ ra cách làm bánh với hương vị mới lạ, chưa ai làm trên thị trường. Ý tưởng của chị D thể hiện đặc điểm nào?",
      options: [
        "Tính sáng tạo.",
        "Tính khả thi.",
        "Tính lợi nhuận.",
        "Tính bền vững."
      ],
      answer: 0,
      exp: "Tạo ra sản phẩm với hương vị mới lạ, chưa có trên thị trường thể hiện tính sáng tạo của ý tưởng kinh doanh."
    },
    {
      qNum: 4,
      type: "mcq",
      q: "Đạo đức kinh doanh có tác dụng gì đối với hành vi của các chủ thể kinh doanh?",
      options: [
        "Giúp doanh nghiệp giảm chi phí sản xuất và chi phí quản lí.",
        "Điều chỉnh, đánh giá, hướng dẫn hành vi của các chủ thể kinh doanh.",
        "Giúp doanh nghiệp tăng số lượng nhân viên và mở rộng thị trường tiêu thụ trong dài hạn.",
        "Giúp doanh nghiệp mở rộng quy mô sản xuất và tăng sản phẩm bán ra."
      ],
      answer: 1,
      exp: "Đạo đức kinh doanh giúp điều chỉnh, đánh giá và hướng dẫn hành vi của các chủ thể kinh doanh."
    },
    {
      qNum: 5,
      type: "mcq",
      q: "Biểu hiện nào sau đây thể hiện phẩm chất gắn kết các lợi ích trong đạo đức kinh doanh?",
      options: [
        "Giữ chữ tín với khách hàng và đối tác kinh doanh lâu dài.",
        "Tôn trọng, bảo đảm quyền lợi chính đáng của nhân viên.",
        "Thực hiện đúng quy định của đơn vị, đảm bảo bí mật kinh doanh và tuân thủ pháp luật.",
        "Gắn lợi ích doanh nghiệp với lợi ích của khách hàng và xã hội."
      ],
      answer: 3,
      exp: "Gắn lợi ích doanh nghiệp với lợi ích khách hàng và xã hội là biểu hiện của phẩm chất gắn kết các lợi ích."
    },
    {
      qNum: 6,
      type: "short",
      q: "Anh K luôn chủ động nắm bắt cơ hội thị trường và vạch ra chiến lược kinh doanh rõ ràng. Anh K thể hiện năng lực nào?",
      display: "Năng lực lãnh đạo.",
      conceptId: "lanh_dao",
      exp: "Chủ động nắm bắt cơ hội và vạch ra chiến lược kinh doanh là biểu hiện của năng lực lãnh đạo."
    },
    {
      qNum: 7,
      type: "short",
      q: "Chị H sắp xếp công việc cho nhân viên, theo dõi tiến độ và đảm bảo cửa hàng hoạt động trơn tru. Chị H thể hiện năng lực nào?",
      display: "Năng lực quản lí.",
      conceptId: "quan_li",
      exp: "Sắp xếp công việc, theo dõi tiến độ và vận hành cửa hàng trơn tru thể hiện năng lực quản lí."
    },
    {
      qNum: 8,
      type: "short",
      q: "Một doanh nghiệp luôn thực hiện đúng cam kết về chất lượng sản phẩm đã quảng cáo. Hành vi này thể hiện phẩm chất nào?",
      display: "Trung thực.",
      conceptId: "trung_thuc",
      exp: "Giữ đúng cam kết với khách hàng về chất lượng đã quảng cáo thể hiện phẩm chất trung thực."
    },
    {
      qNum: 9,
      type: "short",
      q: "Một doanh nghiệp tôn trọng đối thủ cạnh tranh, không dùng thủ đoạn xấu để hạ uy tín của họ. Hành vi này thể hiện phẩm chất nào?",
      display: "Tôn trọng con người.",
      conceptId: "ton_trong_con_nguoi",
      exp: "Tôn trọng đối thủ cạnh tranh, không hạ uy tín người khác thể hiện phẩm chất tôn trọng con người."
    },
    {
      qNum: 10,
      type: "short",
      q: "Một doanh nghiệp tuân thủ pháp luật về bảo vệ môi trường và không xả thải ra sông. Hành vi này thể hiện phẩm chất nào?",
      display: "Trách nhiệm.",
      conceptId: "trach_nhiem",
      exp: "Bảo vệ môi trường, không xả thải bừa bãi thể hiện phẩm chất trách nhiệm."
    }
  ],
  "125": [
    {
      qNum: 1,
      type: "mcq",
      q: "Chị P muốn khởi nghiệp chăn nuôi nhưng chỉ có số vốn ít. Vì sao chị P nên chọn nuôi gà?",
      options: [
        "Vì nuôi gà không cần vốn đầu tư và không tốn công chăm sóc.",
        "Vì thịt gà bán được giá cao hơn thịt lợn rất nhiều trên thị trường.",
        "Vì giống gà rẻ, chuồng trại đơn giản, quay vòng vốn nhanh.",
        "Vì nuôi gà không cần chuồng trại và không cần mua thức ăn."
      ],
      answer: 2,
      exp: "Với số vốn ít, nuôi gà phù hợp vì chi phí giống rẻ, chuồng trại đơn giản và thời gian quay vòng vốn nhanh."
    },
    {
      qNum: 2,
      type: "mcq",
      q: "Nguồn cung ứng thuộc nguồn nào giúp tạo ý tưởng kinh doanh?",
      options: [
        "Nguồn bên ngoài.",
        "Nguồn nội tại.",
        "Nguồn vốn đầu tư.",
        "Nguồn nhân lực."
      ],
      answer: 0,
      exp: "Nguồn cung ứng, nhu cầu thị trường và sự cạnh tranh thuộc nguồn cơ hội bên ngoài."
    },
    {
      qNum: 3,
      type: "mcq",
      q: "Năng lực học tập của người kinh doanh thể hiện ở việc nào sau đây?",
      options: [
        "Định hướng chiến lược, nắm bắt cơ hội kinh doanh.",
        "Tổ chức, thiết lập các mối quan hệ trong kinh doanh.",
        "Có kiến thức chuyên môn về ngành đang kinh doanh.",
        "Tích lũy kiến thức, rèn luyện kĩ năng kinh doanh."
      ],
      answer: 3,
      exp: "Năng lực học tập thể hiện ở việc thường xuyên tích lũy kiến thức và rèn luyện kĩ năng kinh doanh."
    },
    {
      qNum: 4,
      type: "mcq",
      q: "Biểu hiện nào sau đây thể hiện phẩm chất trung thực trong đạo đức kinh doanh?",
      options: [
        "Tạo giá trị cho doanh nghiệp và xã hội.",
        "Giữ chữ tín với khách hàng và đối tác.",
        "Thực hiện đúng quy định của đơn vị.",
        "Gắn lợi ích doanh nghiệp với lợi ích xã hội."
      ],
      answer: 1,
      exp: "Giữ chữ tín trong giao dịch với khách hàng và đối tác thể hiện phẩm chất trung thực."
    },
    {
      qNum: 5,
      type: "mcq",
      q: "Biểu hiện nào sau đây thể hiện phẩm chất trách nhiệm trong đạo đức kinh doanh?",
      options: [
        "Hoàn thành tốt nhiệm vụ, tạo giá trị cho doanh nghiệp và xã hội.",
        "Giữ chữ tín với khách hàng và đối tác kinh doanh lâu dài.",
        "Thực hiện đúng quy định của đơn vị, đảm bảo bí mật kinh doanh và tuân thủ pháp luật.",
        "Gắn lợi ích doanh nghiệp với lợi ích của khách hàng và xã hội."
      ],
      answer: 0,
      exp: "Hoàn thành tốt nhiệm vụ và tạo giá trị cho doanh nghiệp, xã hội thể hiện phẩm chất trách nhiệm."
    },
    {
      qNum: 6,
      type: "short",
      q: "Bà Lan là chủ một công ty may mặc, luôn đưa ra định hướng phát triển rõ ràng và truyền cảm hứng cho nhân viên. Bà Lan thể hiện năng lực nào?",
      display: "Năng lực lãnh đạo.",
      conceptId: "lanh_dao",
      exp: "Đưa ra định hướng phát triển và truyền cảm hứng cho nhân viên thể hiện năng lực lãnh đạo."
    },
    {
      qNum: 7,
      type: "short",
      q: "Chị Hoa muốn mở tiệm bánh nhưng chưa biết nên bán bánh loại nào. Chị Hoa cần trả lời câu hỏi nào khi xây dựng ý tưởng kinh doanh?",
      display: "Kinh doanh mặt hàng gì?",
      conceptId: "mat_hang_gi",
      exp: "Lựa chọn loại sản phẩm để bán là trả lời câu hỏi: Kinh doanh mặt hàng gì?"
    },
    {
      qNum: 8,
      type: "short",
      q: "Một doanh nghiệp luôn thực hiện đúng các quy định về an toàn thực phẩm trong sản xuất. Hành vi này thể hiện phẩm chất nào?",
      display: "Nguyên tắc.",
      conceptId: "nguyen_tac",
      exp: "Tuân thủ đúng quy định, quy trình của đơn vị và pháp luật trong sản xuất thể hiện phẩm chất nguyên tắc."
    },
    {
      qNum: 9,
      type: "short",
      q: "Một doanh nghiệp vừa đảm bảo lợi nhuận vừa mang lại lợi ích cho khách hàng và cộng đồng. Hành vi này thể hiện phẩm chất nào?",
      display: "Gắn kết các lợi ích.",
      conceptId: "gan_ket_loi_ich",
      exp: "Đảm bảo lợi nhuận đi đôi với lợi ích khách hàng và cộng đồng thể hiện phẩm chất gắn kết các lợi ích."
    },
    {
      qNum: 10,
      type: "short",
      q: "Một doanh nghiệp tạo nhiều việc làm cho người dân địa phương và đóng thuế đầy đủ. Hành vi này thể hiện phẩm chất nào?",
      display: "Trách nhiệm.",
      conceptId: "trach_nhiem",
      exp: "Tạo việc làm và đóng góp cho xã hội, nhà nước thể hiện phẩm chất trách nhiệm."
    }
  ],
  "126": [
    {
      qNum: 1,
      type: "mcq",
      q: "Ý tưởng kinh doanh tốt cần có những đặc điểm nào?",
      options: [
        "Mới lạ, độc đáo, ít tốn kém, dễ thực hiện.",
        "Khả thi, nhanh chóng, ít rủi ro, dễ bán hàng.",
        "Hấp dẫn, dễ bán, vốn đầu tư thấp, quay vòng nhanh.",
        "Sáng tạo, khả thi, mang lại lợi nhuận."
      ],
      answer: 3,
      exp: "Ý tưởng kinh doanh tốt phải có tính sáng tạo, khả thi và mang lại lợi nhuận."
    },
    {
      qNum: 2,
      type: "mcq",
      q: "Cơ hội kinh doanh là gì?",
      options: [
        "Ý tưởng kinh doanh có tính sáng tạo và khả thi.",
        "Những điều kiện thuận lợi để thực hiện ý tưởng kinh doanh.",
        "Năng lực cần thiết của người kinh doanh trong hoạt động kinh doanh.",
        "Nguồn lực giúp tạo ý tưởng kinh doanh cho người kinh doanh."
      ],
      answer: 1,
      exp: "Cơ hội kinh doanh là những điều kiện, hoàn cảnh thuận lợi để thực hiện ý tưởng kinh doanh."
    },
    {
      qNum: 3,
      type: "mcq",
      q: "Ông H có kiến thức, kĩ năng và nhiều năm kinh nghiệm trong lĩnh vực sửa chữa ô tô. Ông H thể hiện năng lực nào?",
      options: [
        "Năng lực lãnh đạo doanh nghiệp.",
        "Năng lực quản lí.",
        "Năng lực chuyên môn.",
        "Năng lực học tập."
      ],
      answer: 2,
      exp: "Kiến thức, kĩ năng và kinh nghiệm nghề nghiệp trong lĩnh vực kinh doanh là năng lực chuyên môn."
    },
    {
      qNum: 4,
      type: "mcq",
      q: "Đạo đức kinh doanh có vai trò nào sau đây đối với nền kinh tế?",
      options: [
        "Giúp doanh nghiệp giảm chi phí sản xuất và chi phí quản lí.",
        "Giúp doanh nghiệp tăng số lượng nhân viên và mở rộng thị trường.",
        "Giúp doanh nghiệp mở rộng quy mô sản xuất và tăng sản phẩm bán ra.",
        "Thúc đẩy sự vững mạnh của nền kinh tế."
      ],
      answer: 3,
      exp: "Đạo đức kinh doanh góp phần thúc đẩy sự phát triển lành mạnh và vững mạnh của nền kinh tế."
    },
    {
      qNum: 5,
      type: "mcq",
      q: "Một doanh nghiệp luôn tôn trọng và đảm bảo quyền lợi của nhân viên, khách hàng và đối thủ cạnh tranh. Doanh nghiệp này thể hiện phẩm chất nào?",
      options: [
        "Tôn trọng con người.",
        "Trách nhiệm với xã hội và cộng đồng.",
        "Nguyên tắc.",
        "Trung thực."
      ],
      answer: 0,
      exp: "Tôn trọng, bảo đảm quyền lợi của nhân viên, khách hàng và đối thủ thể hiện phẩm chất tôn trọng con người."
    },
    {
      qNum: 6,
      type: "short",
      q: "Bác Ba là thợ may lành nghề, am hiểu sâu về các loại vải và kĩ thuật may. Bác Ba thể hiện năng lực nào của người kinh doanh?",
      display: "Năng lực chuyên môn.",
      conceptId: "chuyen_mon",
      exp: "Tay nghề giỏi và hiểu biết sâu về kĩ thuật may mặc thể hiện năng lực chuyên môn."
    },
    {
      qNum: 7,
      type: "short",
      q: "Chị Mai thường xuyên đọc sách và tham gia các buổi tập huấn về kinh doanh để nâng cao hiểu biết. Chị Mai thể hiện năng lực nào?",
      display: "Năng lực học tập.",
      conceptId: "hoc_tap",
      exp: "Đọc sách, tham gia tập huấn để nâng cao hiểu biết kinh doanh thể hiện năng lực học tập."
    },
    {
      qNum: 8,
      type: "short",
      q: "Một doanh nghiệp hoàn thành tốt nhiệm vụ sản xuất và tạo nhiều giá trị cho xã hội. Hành vi này thể hiện phẩm chất nào?",
      display: "Trách nhiệm.",
      conceptId: "trach_nhiem",
      exp: "Hoàn thành tốt nhiệm vụ và tạo giá trị cho xã hội thể hiện phẩm chất trách nhiệm."
    },
    {
      qNum: 9,
      type: "short",
      q: "Một doanh nghiệp không dùng thủ đoạn gian lận để cạnh tranh với đối thủ. Hành vi này thể hiện phẩm chất nào?",
      display: "Trung thực.",
      conceptId: "trung_thuc",
      exp: "Cạnh tranh lành mạnh, không gian lận thể hiện phẩm chất trung thực."
    },
    {
      qNum: 10,
      type: "short",
      q: "Một doanh nghiệp luôn tuân thủ đúng các quy định về vệ sinh an toàn thực phẩm. Hành vi này thể hiện phẩm chất nào?",
      display: "Nguyên tắc.",
      conceptId: "nguyen_tac",
      exp: "Chấp hành đúng các quy định về vệ sinh an toàn thực phẩm thể hiện phẩm chất nguyên tắc."
    }
  ],
  "127": [
    {
      qNum: 1,
      type: "mcq",
      q: "Sự cạnh tranh trên thị trường thuộc nguồn nào giúp tạo ý tưởng kinh doanh?",
      options: [
        "Nguồn bên ngoài.",
        "Nguồn nội tại.",
        "Nguồn cung ứng.",
        "Nguồn vốn đầu tư."
      ],
      answer: 0,
      exp: "Sự cạnh tranh trên thị trường cùng nhu cầu sản phẩm và nguồn cung ứng thuộc nguồn bên ngoài."
    },
    {
      qNum: 2,
      type: "mcq",
      q: "Anh K nghĩ ra cách làm đồ uống với công thức mới, chưa từng có trên thị trường. Ý tưởng của anh K thể hiện đặc điểm nào?",
      options: [
        "Tính khả thi.",
        "Tính lợi nhuận.",
        "Tính bền vững.",
        "Tính sáng tạo."
      ],
      answer: 3,
      exp: "Nghĩ ra công thức mới chưa từng có trên thị trường thể hiện tính sáng tạo."
    },
    {
      qNum: 3,
      type: "mcq",
      q: "Anh K nhận thấy nhu cầu về dịch vụ giao hàng tăng cao và quyết định mở công ty giao hàng. Anh K đã nắm bắt được điều gì?",
      options: [
        "Ý tưởng kinh doanh.",
        "Năng lực lãnh đạo.",
        "Cơ hội kinh doanh.",
        "Nguồn nội tại."
      ],
      answer: 2,
      exp: "Nhận thấy nhu cầu thị trường tăng cao và kịp thời triển khai kinh doanh là nắm bắt cơ hội kinh doanh."
    },
    {
      qNum: 4,
      type: "mcq",
      q: "Đạo đức kinh doanh có tác dụng nào sau đây đối với khách hàng?",
      options: [
        "Giúp khách hàng mua được sản phẩm với giá rẻ hơn.",
        "Giúp khách hàng có nhiều lựa chọn sản phẩm hơn.",
        "Giúp khách hàng mua được sản phẩm với số lượng nhiều hơn.",
        "Làm hài lòng khách hàng."
      ],
      answer: 3,
      exp: "Thực hiện tốt đạo đức kinh doanh góp phần tạo niềm tin và làm hài lòng khách hàng."
    },
    {
      qNum: 5,
      type: "mcq",
      q: "Một doanh nghiệp luôn giữ đúng cam kết về chất lượng sản phẩm với khách hàng. Hành vi này thể hiện phẩm chất nào?",
      options: [
        "Trách nhiệm.",
        "Trung thực.",
        "Nguyên tắc.",
        "Tôn trọng con người."
      ],
      answer: 1,
      exp: "Giữ đúng cam kết về chất lượng với khách hàng thể hiện phẩm chất trung thực."
    },
    {
      qNum: 6,
      type: "short",
      q: "Bà Hoa là chủ một cửa hàng tạp hóa, luôn sắp xếp hàng hóa gọn gàng, phân công nhân viên hợp lí và kiểm soát thu chi chặt chẽ. Bà Hoa thể hiện năng lực nào?",
      display: "Năng lực quản lí.",
      conceptId: "quan_li",
      exp: "Sắp xếp hàng hóa, phân công nhân viên và kiểm soát thu chi chặt chẽ thể hiện năng lực quản lí."
    },
    {
      qNum: 7,
      type: "short",
      q: "Chị Thu nghĩ ra cách làm bánh trung thu với nhân mới lạ, chưa từng có trên thị trường. Ý tưởng của chị Thu thể hiện đặc điểm nào?",
      display: "Tính sáng tạo.",
      conceptId: "sang_tao",
      exp: "Nghĩ ra sản phẩm với nhân mới lạ chưa từng có thể hiện tính sáng tạo."
    },
    {
      qNum: 8,
      type: "short",
      q: "Một doanh nghiệp sản xuất sản phẩm chất lượng tốt với giá cả hợp lí, vừa có lãi vừa làm hài lòng khách hàng. Hành vi này thể hiện phẩm chất nào?",
      display: "Gắn kết các lợi ích.",
      conceptId: "gan_ket_loi_ich",
      exp: "Vừa có lãi cho doanh nghiệp vừa mang lại giá trị làm hài lòng khách hàng là gắn kết các lợi ích."
    },
    {
      qNum: 9,
      type: "short",
      q: "Một doanh nghiệp luôn đối xử công bằng với nhân viên, không phân biệt đối xử. Hành vi này thể hiện phẩm chất nào?",
      display: "Tôn trọng con người.",
      conceptId: "ton_trong_con_nguoi",
      exp: "Đối xử công bằng, không phân biệt đối xử với nhân viên thể hiện phẩm chất tôn trọng con người."
    },
    {
      qNum: 10,
      type: "short",
      q: "Một doanh nghiệp đầu tư hệ thống xử lí nước thải để không gây ô nhiễm môi trường. Hành vi này thể hiện phẩm chất nào?",
      display: "Trách nhiệm.",
      conceptId: "trach_nhiem",
      exp: "Đầu tư xử lí nước thải bảo vệ môi trường thể hiện phẩm chất trách nhiệm."
    }
  ],
  "128": [
    {
      qNum: 1,
      type: "mcq",
      q: "Nguồn cung ứng thuộc nguồn nào giúp tạo ý tưởng kinh doanh?",
      options: [
        "Nguồn nội tại.",
        "Nguồn vốn đầu tư.",
        "Nguồn bên ngoài.",
        "Nguồn nhân lực."
      ],
      answer: 2,
      exp: "Nguồn cung ứng là yếu tố từ thị trường bên ngoài giúp hình thành ý tưởng kinh doanh."
    },
    {
      qNum: 2,
      type: "mcq",
      q: "Anh Nam muốn mở cửa hàng bán đồ thể thao nhưng chưa biết sẽ bán cho đối tượng khách hàng nào. Anh Nam chưa trả lời được câu hỏi nào khi xây dựng ý tưởng kinh doanh?",
      options: [
        "Kinh doanh cho ai?",
        "Kinh doanh mặt hàng gì?",
        "Kinh doanh như thế nào?",
        "Kinh doanh ở đâu?"
      ],
      answer: 0,
      exp: "Chưa xác định đối tượng khách hàng nghĩa là chưa trả lời câu hỏi: Kinh doanh cho ai?"
    },
    {
      qNum: 3,
      type: "mcq",
      q: "Ý tưởng kinh doanh tốt cần có những đặc điểm nào?",
      options: [
        "Mới lạ, độc đáo, ít tốn kém, dễ thực hiện.",
        "Sáng tạo, khả thi, mang lại lợi nhuận.",
        "Hấp dẫn, dễ bán, vốn đầu tư thấp, quay vòng nhanh.",
        "Khả thi, nhanh chóng, ít rủi ro, dễ bán hàng."
      ],
      answer: 1,
      exp: "Ý tưởng kinh doanh tốt cần bảo đảm: sáng tạo, khả thi và mang lại lợi nhuận."
    },
    {
      qNum: 4,
      type: "mcq",
      q: "Biểu hiện nào sau đây thể hiện phẩm chất nguyên tắc trong đạo đức kinh doanh?",
      options: [
        "Giữ chữ tín với khách hàng và đối tác kinh doanh lâu dài.",
        "Thực hiện đúng quy định của đơn vị, đảm bảo bí mật.",
        "Tôn trọng, bảo đảm quyền lợi chính đáng của nhân viên.",
        "Gắn lợi ích doanh nghiệp với lợi ích của khách hàng và xã hội."
      ],
      answer: 1,
      exp: "Thực hiện đúng quy định của đơn vị và đảm bảo bí mật kinh doanh là biểu hiện của phẩm chất nguyên tắc."
    },
    {
      qNum: 5,
      type: "mcq",
      q: "Một doanh nghiệp vừa đảm bảo lợi nhuận vừa mang lại lợi ích cho khách hàng và cộng đồng. Doanh nghiệp này thể hiện phẩm chất nào?",
      options: [
        "Trách nhiệm với xã hội và cộng đồng.",
        "Trung thực.",
        "Nguyên tắc.",
        "Gắn kết các lợi ích."
      ],
      answer: 3,
      exp: "Kết hợp hài hòa lợi ích của doanh nghiệp với khách hàng và cộng đồng thể hiện phẩm chất gắn kết các lợi ích."
    },
    {
      qNum: 6,
      type: "short",
      q: "Ông Minh là giám đốc một công ty, luôn đưa ra tầm nhìn dài hạn và dẫn dắt nhân viên vượt qua khó khăn. Ông Minh thể hiện năng lực nào?",
      display: "Năng lực lãnh đạo.",
      conceptId: "lanh_dao",
      exp: "Đưa ra tầm nhìn dài hạn và dẫn dắt nhân viên vượt qua khó khăn thể hiện năng lực lãnh đạo."
    },
    {
      qNum: 7,
      type: "short",
      q: "Chị Phương là chủ một quán ăn, luôn phân công nhân viên hợp lí, kiểm tra chất lượng món ăn và quản lí thu chi chặt chẽ. Chị Phương thể hiện năng lực nào?",
      display: "Năng lực quản lí.",
      conceptId: "quan_li",
      exp: "Phân công nhân viên, kiểm tra chất lượng và quản lí thu chi chặt chẽ thể hiện năng lực quản lí."
    },
    {
      qNum: 8,
      type: "short",
      q: "Một doanh nghiệp luôn công bằng trong kinh doanh, không thiên vị khách hàng quen hay khách hàng mới. Hành vi này thể hiện phẩm chất nào?",
      display: "Trung thực.",
      conceptId: "trung_thuc",
      exp: "Công bằng, minh bạch, không thiên vị trong kinh doanh thể hiện phẩm chất trung thực."
    },
    {
      qNum: 9,
      type: "short",
      q: "Một doanh nghiệp luôn thực hiện đúng nội quy về giờ giấc làm việc và quy trình sản xuất. Hành vi này thể hiện phẩm chất nào?",
      display: "Nguyên tắc.",
      conceptId: "nguyen_tac",
      exp: "Tuân thủ nghiêm túc nội quy và quy trình sản xuất thể hiện phẩm chất nguyên tắc."
    },
    {
      qNum: 10,
      type: "short",
      q: "Một doanh nghiệp vừa đảm bảo lợi nhuận vừa mang lại lợi ích cho khách hàng và cộng đồng. Doanh nghiệp này thể hiện phẩm chất nào?",
      display: "Gắn kết các lợi ích.",
      conceptId: "gan_ket_loi_ich",
      exp: "Đảm bảo lợi nhuận đi đôi với lợi ích của khách hàng và cộng đồng thể hiện phẩm chất gắn kết các lợi ích."
    }
  ]
};

if (typeof window !== "undefined") {
  window.KTTX11_CODES = KTTX11_CODES;
  window.SHORT_CONCEPTS = SHORT_CONCEPTS;
  window.KTTX11_BANKS = KTTX11_BANKS;
  window.normViText = normViText;
  window.gradeShortAnswer = gradeShortAnswer;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    KTTX11_CODES,
    SHORT_CONCEPTS,
    KTTX11_BANKS,
    normViText,
    gradeShortAnswer
  };
}
