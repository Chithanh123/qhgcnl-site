/* Quan hệ giữa các nước lớn sau Chiến tranh Lạnh */
window.IMG = "assets/img/";

/* Video đã xác minh tồn tại qua YouTube oEmbed (HTTP 200) */
window.VIDEO = {
  ussr_fall:   { id: "mh-7ZROynv8", t: "Winter 1991: the final collapse of the USSR", s: "AFP News Agency" },
  kremlin_flag:{ id: "TDj_5SYp_zE", t: "25/12/1991 — lá cờ đỏ hạ xuống khỏi Điện Kremlin", s: "simple" },
  ussr_15:     { id: "lCwJbAyAD7k", t: "The Fall of the Soviet Union — tách thành 15 quốc gia", s: "Sam Steffen" },
  reagan_wall: { id: "5MDFX-dNtsM", t: "“Tear Down this Wall” — Reagan tại Brandenburg Gate (1987)", s: "Ronald Reagan Presidential Foundation & Institute" },
  wall_night:  { id: "X9t8ynUCp2Q", t: "Berlin: The Night the Wall Fell — footage hiếm 1989", s: "Free Documentary - History" },
  wall_fall:   { id: "r-IXZvy5pmM", t: "Fall of the Berlin Wall 1989", s: "Tune Wave Music" },
  nine11_dw:   { id: "ppUSZlntc7M", t: "9/11 — The Day That Changed the World", s: "DW Documentary" },
  nine11_un:   { id: "IDvgPfa5xLg", t: "9/11: Unseen Footage from September 11, 2001", s: "THIRTEEN" },
  kosovo_day:  { id: "sMAowyCo4As", t: "Kosovo War Day by Day — NATO không kích Nam Tư 1999", s: "Frontline by ITN" },
  kosovo_aj:   { id: "iV0m7abAJUA", t: "Serbia marks NATO bombing anniversary — 24/3/2009", s: "Al Jazeera English" },
  crisis2008:  { id: "Y7l9aUOSp0E", t: "The 2008 Financial Crisis Explained — Lehman Brothers", s: "FinCap | Money Explained" },
  lehman:      { id: "BnDbdQa_r38", t: "The Collapse of Lehman Brothers — A Simple Overview", s: "Company Man" },
  georgia08:   { id: "FFyi4qyZgmk", t: "War in the Caucasus — 8/8/2008 (Nga – Gruzia)", s: "Al Jazeera English" },
  tbilisi08:   { id: "wQ9yUnvNnNA", t: "Russian tanks roll towards Tbilisi — 14/8/2008", s: "Al Jazeera English" },
  munich07:    { id: "hQ58Yv6kP44", t: "Putin's famous Munich Speech 2007", s: "Voevoda" },
  munich_sub:  { id: "RslvgLJZoi4", t: "Full 2007 Munich Security Conference Speech (phụ đề EN)", s: "USSR Decoded" },
  crimea_nyt:  { id: "l10BsQzOGKM", t: "Vladimir Putin Announces Crimea Annexation (2014)", s: "The New York Times" },
  crimea_full: { id: "Ayu3Ecdbl0Q", t: "Phát biểu của Tổng thống Nga về Crimea ngày 18/3/2014", s: "euronews" },
  crimea_c4:   { id: "d8VXU1WPWmA", t: "Putin's Crimea ‘victory speech’", s: "Channel 4 News" },
  ukr_inv:     { id: "ftCjQ7OKFrs", t: "Diễn biến tại Ukraine ngày 24/2/2022", s: "Al Jazeera English" },
  ukr_1yr:     { id: "a9yG386vhsA", t: "Ukraine war one year on: Overview", s: "Al Jazeera English" },
  ukr_review:  { id: "xTCBu_uEpjY", t: "2022 in review: A year of conflict in Ukraine", s: "Al Jazeera English" },
  sixparty_cha:{ id: "XScIyU4krAc", t: "An Inside Look at the Six-Party Talks (Victor Cha)", s: "Carnegie Council for Ethics in International Affairs" },
  sixparty_h:  { id: "IQTHFQ-CWS4", t: "North Korea: Beyond the Six-Party Talks", s: "Institute of Politics at Harvard Kennedy School" },
  quad_aukus:  { id: "FNl7wJ1Uy_0", t: "QUAD & AUKUS: Compete or complement?", s: "WION" },
  usip_ip:     { id: "mmBRgv7WnYU", t: "Beyond AUKUS and the Quad — chiến lược Ấn Độ Dương – Thái Bình Dương của Mỹ", s: "United States Institute of Peace" },
  cop28:       { id: "Vow-HGNVHT8", t: "COP28 climate talks end in agreement to transition away from fossil fuels", s: "NBC News" },
  china_wto:   { id: "l95coKR8JdA", t: "Doha 2001 · WTO thông qua việc kết nạp Trung Quốc", s: "AP Archive" },
  china_gavel: { id: "K5JswKmhI2c", t: "Striking the gavel · Trung Quốc hội nhập kinh tế thế giới", s: "China Culture" },
  china_tariff:{ id: "Fr_8cZRFI6M", t: "Tháng 4/2025 · Trung Quốc thông báo mức thuế bổ sung 84% với hàng Mỹ", s: "ABC News (Australia)" },
};

/* ---------------- DANH SÁCH 10 VẤN ĐỀ ---------------- */
window.QLIST = [
  { n: 1,  short: "Khái niệm nước lớn" },
  { n: 2,  short: "Phân tầng quyền lực" },
  { n: 3,  short: "Đặc trưng CSĐN" },
  { n: 4,  short: "Thay đổi sức mạnh" },
  { n: 5,  short: "Toàn cầu hóa" },
  { n: 6,  short: "Hợp tác hay xung đột" },
  { n: 7,  short: "Tính bị động" },
  { n: 8,  short: "Mâu thuẫn 35 năm" },
  { n: 9,  short: "Đặc điểm xung đột – hợp tác" },
  { n: 10, short: "Tác động tới QHQT" },
];


/* ---------------- BẢN ĐỒ: NƯỚC LỚN ---------------- */
window.MAPPOWERS = {
  "1": {
    "name": "Hoa Kỳ",
    "color": "#8dffc4",
    "cap": "Washington, D.C.",
    "tier": "Siêu cường có ảnh hưởng toàn cầu",
    "q": [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "short": "Mỹ chi khoảng 954 tỷ USD cho quân sự năm 2025, tương đương 33% tổng chi toàn cầu. Liên minh giúp chuyển nguồn lực thành ảnh hưởng. Khó khăn trong việc duy trì một chính quyền ổn định ở Afghanistan cho thấy giới hạn của ảnh hưởng ấy.",
    "metric": "GDP danh nghĩa năm 2025 đạt 30,77 nghìn tỷ USD. USD chiếm 56,77% dự trữ ngoại hối toàn cầu quý IV/2025.",
    "refs": [
      "U.gdp",
      "U.dollar",
      "sip",
      "U.nato",
      "D.alliance.1",
      "U.afg",
      "U.fed"
    ]
  },
  "2": {
    "name": "Trung Quốc",
    "color": "#ffcf6b",
    "cap": "Bắc Kinh",
    "tier": "Cường quốc có ảnh hưởng toàn cầu",
    "q": [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "short": "Trung Quốc là một trong năm thành viên thường trực Hội đồng Bảo an. Từ gia nhập WTO năm 2001 đến cùng các nước sáng lập AIIB, Trung Quốc vừa thực hiện quy tắc chung vừa góp phần xây dựng thể chế.",
    "metric": "GDP danh nghĩa năm 2025 đạt 19,5 nghìn tỷ USD. Nhân dân tệ chiếm 1,95% dự trữ ngoại hối toàn cầu quý IV/2025.",
    "refs": [
      "C.1",
      "U.dollar",
      "U.un",
      "C.0",
      "C.2",
      "Q.10.12",
      "council23"
    ]
  },
  "3": {
    "name": "Liên bang Nga",
    "color": "#5fd7ff",
    "cap": "Moskva",
    "tier": "Cường quốc có ảnh hưởng về an ninh",
    "q": [
      1,
      2,
      4,
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "short": "Quyền phủ quyết tại Hội đồng Bảo an cho phép Nga ngăn thông qua một dự thảo về vấn đề thực chất, như ngày 25/2/2022. Quyền này không áp dụng tại Đại hội đồng. Trong kinh tế, khả năng tìm nguồn thay thế của EU làm thay đổi ảnh hưởng của Nga.",
    "metric": "Nga chi khoảng 190 tỷ USD cho quân sự năm 2025. Tỷ trọng của Nga trong lượng khí đốt EU nhập khẩu giảm từ 45% năm 2021 xuống 12% năm 2025.",
    "refs": [
      "sip",
      "F.ru-eu",
      "U.un",
      "U.ukr",
      "ga18",
      "gasVolume"
    ]
  },
  "4": {
    "name": "Nhật Bản",
    "color": "#c77dff",
    "cap": "Tokyo",
    "tier": "Cường quốc kinh tế và công nghệ",
    "q": [
      1,
      2,
      3,
      4,
      5,
      6,
      8,
      9,
      10
    ],
    "short": "Nhật Bản kết hợp đầu tư, vốn vay phát triển và hợp tác khu vực với cam kết an ninh trong liên minh Mỹ – Nhật. Hợp tác kinh tế với Trung Quốc vẫn tiếp diễn khi hai nước có bất đồng trên biển.",
    "metric": "Năm 2025, GDP danh nghĩa đạt khoảng 4,44 nghìn tỷ USD. Chi tiêu quân sự ước đạt 62,2 tỷ USD.",
    "refs": [
      "U.gdp",
      "sip",
      "F.jp-in",
      "D.alliance.1",
      "Q.4.3",
      "F.cn-jp",
      "Q.8.3",
      "Q.8.4"
    ]
  },
  "5": {
    "name": "Ấn Độ",
    "color": "#45ff9a",
    "cap": "New Delhi",
    "tier": "Cường quốc đang lên",
    "q": [
      1,
      2,
      3,
      4,
      5,
      6,
      8,
      9,
      10
    ],
    "short": "Ấn Độ duy trì tự chủ chiến lược. Nước này hợp tác với Mỹ và Nhật Bản trong Quad, cùng Nga và Trung Quốc tham gia BRICS và SCO. Trao đổi với Trung Quốc vẫn lớn dù hai nước chưa giải quyết xong tranh chấp biên giới.",
    "metric": "Năm 2025, Ấn Độ chi khoảng 92,1 tỷ USD cho quân sự. Trong tài khóa 2024–2025, nước này nhập 113,46 tỷ USD hàng hóa từ Trung Quốc.",
    "refs": [
      "sip",
      "F.cn-in",
      "D.alliance.3",
      "bric",
      "sco",
      "gal"
    ]
  },
  "6": {
    "name": "Liên minh châu Âu",
    "color": "#4d9dff",
    "cap": "Brussels, nơi đặt nhiều cơ quan của EU",
    "tier": "Chủ thể lớn về kinh tế và thể chế",
    "q": [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "short": "Quy mô thị trường chung giúp EU có sức thương lượng về thương mại và tiêu chuẩn. Trong an ninh, cần phân biệt EU với các nước thành viên tham gia NATO. Nghĩa vụ theo Điều 5 thuộc về các bên ký Hiệp ước Bắc Đại Tây Dương.",
    "metric": "EU có khoảng 450,4 triệu dân ngày 1/1/2025. Đồng euro chiếm 20,25% dự trữ ngoại hối toàn cầu quý IV/2025.",
    "refs": [
      "euchange",
      "U.dollar",
      "euTrade",
      "D.alliance.0",
      "U.nato",
      "dualNato",
      "gdprScope"
    ]
  }
};

window.MAPHOTSPOTS = [
  {
    "id": "ukraine",
    "name": "Ukraine",
    "lon": 31.2,
    "lat": 49,
    "q": [
      4,
      6,
      7,
      8,
      9,
      10
    ],
    "img": "ukraine-2022-tank.jpg",
    "desc": "Ngày 5/12/1994, Ukraine, Nga, Mỹ và Anh ký Giác thư Budapest về các bảo đảm an ninh gắn với việc Ukraine gia nhập Hiệp ước Không phổ biến vũ khí hạt nhân với tư cách quốc gia không có vũ khí hạt nhân. Nga, Mỹ và Anh tái khẳng định tôn trọng độc lập, chủ quyền và biên giới hiện có của Ukraine. Điểm 6 quy định tham vấn khi xuất hiện tình huống đặt ra vấn đề về các cam kết. Giác thư không đặt ra nghĩa vụ phòng thủ tập thể như Điều 5 Hiệp ước Bắc Đại Tây Dương. Năm 2014, sau khi Nga tuyên bố sáp nhập Crimea, Đại hội đồng Liên Hợp Quốc thông qua Nghị quyết 68/262, khẳng định toàn vẹn lãnh thổ của Ukraine và kêu gọi không công nhận việc thay đổi quy chế của Crimea và Sevastopol. Xung đột Nga – Ukraine leo thang tháng 2/2022. Ngày 25/2, dự thảo về Ukraine có 11 phiếu thuận tại Hội đồng Bảo an nhưng bị Nga phủ quyết. Ngày 2/3, Đại hội đồng thông qua Nghị quyết ES-11/1 với 141 phiếu thuận. Việt Nam kêu gọi đối thoại và giải quyết bất đồng bằng biện pháp hòa bình trên cơ sở luật pháp quốc tế và Hiến chương Liên Hợp Quốc.",
    "refs": [
      "D.ukraine.0",
      "D.vnUkraine.0",
      "U.ukr",
      "U.gar",
      "U.un",
      "bud",
      "D.alliance.0",
      "tri3",
      "tri22",
      "bud2"
    ],
    "pairs": [
      [
        "us-ru",
        2
      ],
      [
        "ru-eu",
        2
      ]
    ]
  },
  {
    "id": "georgia",
    "name": "Gruzia (Nam Ossetia)",
    "lon": 43.9,
    "lat": 42.2,
    "q": [
      4,
      6,
      8,
      9
    ],
    "desc": "Xung đột Nga – Gruzia tháng 8/2008 liên quan đến Nam Ossetia và Abkhazia làm quan hệ Nga với phương Tây thêm căng thẳng. Hoạt động chính thức của Hội đồng NATO – Nga bị gián đoạn. Cùng với khủng hoảng tài chính, đây là một căn cứ để chọn 2008 làm mốc chuyển tiếp.",
    "refs": [
      "Q.4.1",
      "rnat",
      "fin08"
    ],
    "pairs": [
      [
        "us-ru",
        1
      ],
      [
        "ru-eu",
        1
      ]
    ]
  },
  {
    "id": "kosovo",
    "name": "Kosovo (Balkan)",
    "lon": 20.9,
    "lat": 42.6,
    "q": [
      4,
      6,
      8,
      9,
      10
    ],
    "desc": "Từ ngày 24/3 đến 10/6/1999, NATO tiến hành chiến dịch không kích kéo dài 78 ngày tại Nam Tư. Nga phản đối và tạm ngừng một số hoạt động với NATO. Sau Nghị quyết 1244 của Hội đồng Bảo an, Nga vẫn tham gia lực lượng quốc tế KFOR tại Kosovo. Bất đồng về sử dụng vũ lực và phối hợp sau xung đột diễn ra trong cùng một năm.",
    "refs": [
      "koso",
      "rnat",
      "tri1"
    ],
    "pairs": [
      [
        "us-ru",
        0
      ]
    ]
  },
  {
    "id": "mideast",
    "name": "Trung Đông",
    "lon": 43.5,
    "lat": 33.2,
    "q": [
      1,
      6,
      8,
      10
    ],
    "img": "",
    "desc": "Hội đồng Bảo an có nhiều bất đồng về vấn đề Iraq năm 2003. Ngày 8/12/2023, dự thảo yêu cầu ngừng bắn nhân đạo ngay lập tức tại Gaza nhận 13 phiếu thuận, 1 phiếu trắng và 1 phiếu chống của Mỹ. Do Mỹ là thành viên thường trực, dự thảo không được thông qua. Có thể đối chiếu với lá phiếu của Nga về Ukraine năm 2022.",
    "refs": [
      "iraq",
      "gaza13",
      "U.un",
      "U.ukr",
      "council23"
    ],
    "pairs": [
      [
        "us-ru",
        2
      ]
    ]
  },
  {
    "id": "hormuz",
    "name": "Eo biển Hormuz",
    "lon": 56.5,
    "lat": 26.6,
    "q": [
      5,
      6,
      7,
      10
    ],
    "desc": "Theo Cơ quan Thông tin Năng lượng Mỹ, khoảng 20 triệu thùng dầu mỗi ngày đi qua eo biển Hormuz năm 2024, tương đương khoảng một phần năm tiêu thụ chất lỏng dầu mỏ toàn cầu. Gián đoạn vận chuyển có thể khiến nhiều nước nhập khẩu chịu tác động cùng lúc. Mức độ tổn thương tùy vào dự trữ, nguồn thay thế và chi phí chuyển đổi.",
    "refs": [
      "hormuz",
      "Q.5.1"
    ],
    "pairs": [
      [
        "ru-in",
        2
      ],
      [
        "ru-jp",
        2
      ]
    ]
  },
  {
    "id": "korea",
    "name": "Bán đảo Triều Tiên",
    "lon": 127.2,
    "lat": 39,
    "q": [
      6,
      8,
      9,
      10
    ],
    "desc": "Trong tiến trình đàm phán sáu bên giai đoạn 2003–2008, Trung Quốc, Mỹ, Nga, Nhật Bản và hai miền Triều Tiên cùng thông qua Tuyên bố chung ngày 19/9/2005 tại Bắc Kinh. Năm 2006, Hội đồng Bảo an thông qua Nghị quyết 1718 theo Điều 41 Hiến chương Liên Hợp Quốc. Đối thoại và biện pháp hạn chế có thể được sử dụng trong cùng một tiến trình.",
    "refs": [
      "sgkor",
      "Q.10.4",
      "Q.10.5"
    ],
    "pairs": [
      [
        "us-cn",
        1
      ],
      [
        "cn-jp",
        1
      ]
    ]
  },
  {
    "id": "taiwan",
    "name": "Eo biển Đài Loan",
    "lon": 119.5,
    "lat": 24,
    "q": [
      3,
      4,
      6,
      8,
      9
    ],
    "desc": "Bắc Kinh đặt mục tiêu thống nhất, còn Đài Loan duy trì chính quyền tự quản. Washington giữ quan hệ không chính thức với Đài Bắc. Khủng hoảng 1995–1996 cho thấy một động thái mà bên này coi là răn đe có thể làm bên kia lo ngại và phản ứng mạnh hơn.",
    "refs": [
      "tw",
      "tw2",
      "tw3"
    ],
    "pairs": [
      [
        "us-cn",
        0
      ],
      [
        "us-cn",
        2
      ]
    ]
  },
  {
    "id": "scs",
    "name": "Biển Đông",
    "lon": 114,
    "lat": 12,
    "q": [
      3,
      5,
      6,
      8,
      10
    ],
    "img": "great-wall-of-sand.jpg",
    "desc": "Ngày 12/7/2016, hội đồng trọng tài trong vụ Philippines kiện Trung Quốc bác cơ sở pháp lý cho yêu sách về quyền lịch sử đối với tài nguyên trong đường chín đoạn ở phần vượt quá giới hạn của UNCLOS. Hội đồng không xác định chủ quyền đối với các đảo hay phân định biển. Trung Quốc bác bỏ phán quyết. Việt Nam chủ trương giải quyết tranh chấp bằng biện pháp hòa bình trên cơ sở luật pháp quốc tế, trong đó có UNCLOS 1982, đồng thời tiếp tục hợp tác kinh tế trong RCEP.",
    "refs": [
      "C.18",
      "C.19",
      "C.20",
      "C.17"
    ],
    "pairs": [
      [
        "us-cn",
        2
      ],
      [
        "cn-jp",
        2
      ]
    ]
  },
  {
    "id": "galwan",
    "name": "Thung lũng Galwan",
    "lon": 78.2,
    "lat": 34.8,
    "q": [
      6,
      8,
      9,
      10
    ],
    "desc": "Đụng độ tháng 6/2020 gây thương vong và làm suy giảm lòng tin giữa Ấn Độ và Trung Quốc. Hai bên vẫn đối thoại và đạt thỏa thuận về tuần tra tại một số khu vực ngày 21/10/2024. Kiểm soát căng thẳng mới là một bước trong quá trình giải quyết tranh chấp biên giới.",
    "refs": [
      "C.16",
      "gat",
      "gal"
    ],
    "pairs": [
      [
        "cn-in",
        2
      ],
      [
        "cn-in",
        0
      ]
    ]
  },
  {
    "id": "okinawa",
    "name": "Đông nam đảo Okinawa",
    "lon": 129.2,
    "lat": 25.1,
    "q": [
      6,
      8,
      9
    ],
    "desc": "Ngày 6/12/2025, một sự việc trên vùng biển phía đông nam đảo Okinawa dẫn tới các thông báo khác nhau từ Nhật Bản và Trung Quốc. Nhật Bản nêu lo ngại về an toàn, còn Trung Quốc phản đối cách giải thích của Nhật Bản. Đối chiếu hai thông báo giúp phân biệt sự kiện với lập trường của từng bên và lý giải nhu cầu duy trì liên lạc khi có sự cố.",
    "refs": [
      "Q.8.3",
      "Q.8.4"
    ],
    "pairs": [
      [
        "cn-jp",
        2
      ],
      [
        "us-jp",
        2
      ]
    ]
  }
];

window.PAIRS = [
  {
    "id": "us-cn",
    "a": 1,
    "b": 2,
    "name": "Mỹ – Trung Quốc",
    "score": [
      0,
      1,
      -1
    ],
    "sum": [
      "Hội nhập kinh tế và bất đồng an ninh cùng gia tăng.",
      "Hội nhập tạo lợi ích chung, đồng thời làm rõ chênh lệch thương mại.",
      "Cạnh tranh về công nghệ và quyền đặt quy tắc chi phối quan hệ, nhưng hai bên vẫn cần phối hợp trong một số lĩnh vực."
    ],
    "coop": [
      "Thỏa thuận về mở cửa thị trường tạo đà cho thương mại và tiến trình gia nhập WTO.",
      "Hai nước cùng các bên liên quan thảo luận về vấn đề hạt nhân trên bán đảo Triều Tiên.",
      "Hai bên phối hợp về khí hậu từ tuyên bố năm 2014 đến việc cùng nộp văn kiện tham gia Thỏa thuận Paris năm 2016. Trong thương mại, các thỏa thuận năm 2020 và 2025 chỉ giải quyết một phần bất đồng."
    ],
    "conf": [
      "Vấn đề Đài Loan tác động trực tiếp đến lòng tin giữa hai nước.",
      "Mỹ nhập siêu hàng hóa từ Trung Quốc tăng mạnh so với năm 2000.",
      "Thuế nhập khẩu làm tăng chi phí giao dịch. Kiểm soát xuất khẩu bán dẫn hạn chế khả năng tiếp cận công nghệ."
    ],
    "q": [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "timeline": [
      [
        [
          "1995–1996",
          "Khủng hoảng eo biển Đài Loan khiến quan hệ thêm căng thẳng. Washington duy trì quan hệ không chính thức với Đài Bắc, trong khi Bắc Kinh đặt mục tiêu thống nhất.",
          [
            "tw",
            "tw2",
            "tw3"
          ]
        ],
        [
          "5/1999",
          "Đại sứ quán Trung Quốc tại Belgrade bị trúng bom trong chiến dịch không kích của NATO tại Nam Tư. Sự việc làm tổn hại lòng tin, nhưng hai bên vẫn tiếp tục đàm phán thương mại trong năm đó.",
          [
            "bel",
            "koso"
          ]
        ],
        [
          "11/1999",
          "Mỹ và Trung Quốc đạt thỏa thuận song phương về tiếp cận thị trường trong quá trình Trung Quốc đàm phán gia nhập WTO.",
          [
            "p98"
          ]
        ]
      ],
      [
        [
          "11/12/2001",
          "Trung Quốc trở thành thành viên thứ 143 của WTO. Các cam kết gia nhập mở rộng khuôn khổ trao đổi với Mỹ.",
          [
            "U.wtoCN"
          ]
        ],
        [
          "19/9/2005",
          "Mỹ và Trung Quốc cùng bốn bên khác thông qua Tuyên bố chung tại Bắc Kinh về vấn đề hạt nhân trên bán đảo Triều Tiên.",
          [
            "Q.10.4"
          ]
        ]
      ],
      [
        [
          "2/4/2009",
          "Hai nước tham gia hội nghị G20 ở London, phối hợp ứng phó với khủng hoảng tài chính.",
          [
            "U.london"
          ]
        ],
        [
          "12/11/2014",
          "Ngày 12/11/2014 tại Bắc Kinh, Mỹ và Trung Quốc công bố Tuyên bố chung về biến đổi khí hậu. Mỹ đặt mục tiêu giảm phát thải khí nhà kính toàn nền kinh tế từ 26% đến 28% vào năm 2025 so với 2005. Trung Quốc đặt mục tiêu đạt đỉnh phát thải CO₂ vào khoảng năm 2030, phấn đấu sớm hơn, và đưa tỷ trọng năng lượng phi hóa thạch trong tiêu thụ năng lượng sơ cấp lên khoảng 20% vào năm 2030. Đây là các mục tiêu công bố khi đó. Bằng cách cùng nêu phần việc của mình, hai bên giúp các nước khác dự liệu mức đóng góp của hai nền kinh tế lớn, giảm tâm lý chờ nhau hành động và tạo thuận lợi cho đàm phán tại Paris năm 2015. Đó là một biểu hiện của vai trò đồng quản trị vấn đề toàn cầu.",
          [
            "cl14",
            "clcn"
          ]
        ],
        [
          "12/12/2015",
          "Các bên thông qua Thỏa thuận Paris tại COP21. Những trao đổi trước đó giữa Mỹ và Trung Quốc góp phần tạo đồng thuận, còn quyết định thuộc về các bên tham gia đàm phán đa phương.",
          [
            "Q.10.2",
            "clcn"
          ]
        ],
        [
          "3/9/2016",
          "Ngày 3/9/2016, hai nước cùng nộp văn kiện tham gia Thỏa thuận Paris. Đây là bước cụ thể để thỏa thuận sớm đạt ngưỡng có hiệu lực, với ít nhất 55 bên chiếm ít nhất 55% tổng phát thải khí nhà kính toàn cầu.",
          [
            "cl16",
            "Q.10.2"
          ]
        ],
        [
          "2/4/2018",
          "Trung Quốc áp thêm thuế với 128 dòng hàng để đáp lại biện pháp của Mỹ về thép và nhôm theo Điều 232.",
          [
            "Q.7.5",
            "Q.7.6"
          ]
        ],
        [
          "6/7 và 23/8/2018",
          "Trong tiến trình riêng theo Điều 301, Mỹ áp thêm thuế 25% lên 818 dòng hàng trị giá khoảng 34 tỷ USD, sau đó thêm khoảng 16 tỷ USD hàng hóa. Trung Quốc đáp trả, trong đó có đậu tương Mỹ.",
          [
            "U.nes",
            "U.tar",
            "Q.7.10",
            "Q.7.11",
            "C.7"
          ]
        ],
        [
          "15/1/2020",
          "Trong thỏa thuận giai đoạn một ký ngày 15/1/2020, Trung Quốc cam kết mua thêm ít nhất 200 tỷ USD hàng hóa và dịch vụ Mỹ thuộc danh mục trong hai năm 2020–2021 so với mức cơ sở năm 2017. Con số này là mức cam kết, cần phân biệt với giá trị mua thực tế.",
          [
            "phase1"
          ]
        ],
        [
          "10/2022",
          "Mỹ kiểm soát xuất khẩu một số công nghệ bán dẫn tiên tiến liên quan đến Trung Quốc.",
          [
            "U.bis"
          ]
        ],
        [
          "11/2023",
          "Hai nước công bố Tuyên bố Sunnylands về khí hậu. Tại Woodside, lãnh đạo hai nước nhất trí nối lại liên lạc quân sự cấp cao.",
          [
            "U.climate",
            "Q.8.6"
          ]
        ],
        [
          "30/10/2025",
          "Sau tham vấn tại Kuala Lumpur và cuộc gặp cấp cao ở Busan, Mỹ công bố giảm 10 điểm phần trăm đối với phần thuế bổ sung liên quan đến fentanyl từ ngày 10/11/2025. Việc giảm này chỉ áp dụng cho một thành phần của tổng thuế suất.",
          [
            "Q.8.7",
            "busUS",
            "busCN"
          ]
        ],
        [
          "27/1/2026",
          "Việc Mỹ rút khỏi Thỏa thuận Paris có hiệu lực ngày 27/1/2026. Sự thay đổi này cho thấy giới hạn của phối hợp quốc tế khi ưu tiên trong nước thay đổi.",
          [
            "withdraw"
          ]
        ],
        [
          "19/11/2026",
          "Hai nhà lãnh đạo gặp nhau tại Thâm Quyến nhân dịp APEC, sau các cuộc tiếp xúc tại Bắc Kinh và Washington.",
          [
            "C.11",
            "C.12"
          ]
        ]
      ]
    ]
  },
  {
    "id": "cn-ru",
    "a": 2,
    "b": 3,
    "name": "Trung Quốc – Nga",
    "score": [
      1,
      2,
      2
    ],
    "sum": [
      "Hai bên ưu tiên ổn định biên giới sau khi Liên Xô tan rã.",
      "Quan hệ được củng cố qua cả điều ước song phương và tổ chức khu vực.",
      "Xét theo mức cam kết, Nga – Trung Quốc thuộc mức liên kết. Hai nước phối hợp chiến lược nhưng không cam kết phòng thủ chung. Hai bên mở rộng hợp tác về thương mại, năng lượng và các vấn đề đa phương."
    ],
    "coop": [
      "Cơ chế tiếp xúc thường kỳ góp phần xây dựng lòng tin.",
      "Hai bên có thêm cơ chế để trao đổi khi xuất hiện nguy cơ an ninh.",
      "Năng lượng, thị trường tiêu thụ và BRICS tạo thêm động lực hợp tác."
    ],
    "conf": [
      "Phạm vi hợp tác ban đầu còn hẹp, tập trung vào khu vực biên giới.",
      "Nghĩa vụ tham vấn khác với nghĩa vụ phòng thủ tập thể.",
      "Khả năng tìm khách hàng và nhà cung cấp thay thế khác nhau khiến chi phí điều chỉnh không cân xứng."
    ],
    "q": [
      2,
      3,
      5,
      6,
      8,
      9,
      10
    ],
    "timeline": [
      [
        [
          "1996",
          "Trung Quốc và Nga xác lập quan hệ đối tác phối hợp chiến lược. Hai nước cùng Kazakhstan, Kyrgyzstan và Tajikistan hình thành Nhóm Thượng Hải.",
          [
            "c_ru",
            "sco"
          ]
        ],
        [
          "23/4/1997",
          "Ngày 23/4/1997, Nga và Trung Quốc thông qua tuyên bố chung về một thế giới đa cực và việc thiết lập trật tự quốc tế mới. Đây là sự phối hợp về quan niệm trật tự thế giới từ trước cuộc khủng hoảng Kosovo năm 1999.",
          [
            "multi97"
          ]
        ]
      ],
      [
        [
          "6/2001",
          "Năm nước thuộc Nhóm Thượng Hải và Uzbekistan thành lập Tổ chức Hợp tác Thượng Hải (SCO).",
          [
            "sco"
          ]
        ],
        [
          "16/7/2001",
          "Hai nước ký Hiệp ước láng giềng hữu nghị và hợp tác. Điều 9 quy định liên hệ và tham vấn khi xảy ra những tình huống đe dọa an ninh nêu trong hiệp ước. Xét theo mức cam kết, Nga – Trung Quốc thuộc mức liên kết. Hai nước phối hợp chiến lược nhưng không cam kết phòng thủ chung.",
          [
            "D.alliance.2",
            "rusLink"
          ]
        ]
      ],
      [
        [
          "2009",
          "Nga tổ chức hội nghị cấp cao BRIC đầu tiên với sự tham gia của Trung Quốc, Ấn Độ và Brazil.",
          [
            "bric"
          ]
        ],
        [
          "16/5/2024",
          "Tại Bắc Kinh, Chủ tịch Tập Cận Bình và Tổng thống Vladimir Putin ký tuyên bố chung về làm sâu sắc hơn quan hệ đối tác phối hợp chiến lược toàn diện trong thời đại mới.",
          [
            "rucn"
          ]
        ],
        [
          "8/2024",
          "Thông cáo chung của hai chính phủ tái khẳng định nguyên tắc không liên minh, không đối đầu và không nhằm vào bên thứ ba. Xét theo mức cam kết, Nga – Trung Quốc thuộc mức liên kết. Hai nước phối hợp chiến lược nhưng không cam kết phòng thủ chung.",
          [
            "rusLink",
            "D.alliance.2",
            "rucn"
          ]
        ],
        [
          "10/2024",
          "Tuyên bố Kazan của BRICS khuyến khích hợp tác thanh toán trên cơ sở tự nguyện.",
          [
            "Q.10.13"
          ]
        ],
        [
          "2024",
          "Thương mại song phương đạt 244,8 tỷ USD theo thống kê Trung Quốc. Quy mô trao đổi chưa đủ để xác định tính chất liên minh.",
          [
            "F.cn-ru",
            "D.alliance.2",
            "rusLink"
          ]
        ]
      ]
    ]
  },
  {
    "id": "cn-eu",
    "a": 2,
    "b": 6,
    "name": "Trung Quốc – EU",
    "score": [
      1,
      2,
      0
    ],
    "sum": [
      "Thương mại có thêm kênh đối thoại chính trị trực tiếp.",
      "Quan hệ kinh tế được đặt trong khuôn khổ đối tác rộng hơn.",
      "EU tiếp tục giao thương trong khi tìm cách giảm rủi ro ở những ngành có nguồn cung tập trung."
    ],
    "coop": [
      "Hai bên tìm lợi ích chung trong khoa học và công nghệ.",
      "Đối thoại thường kỳ tạo điều kiện thương lượng về quy tắc.",
      "Ứng phó biến đổi khí hậu và bảo tồn đa dạng sinh học là những lợi ích chung."
    ],
    "conf": [
      "Đối thoại về quyền con người cho thấy khác biệt về giá trị vẫn tồn tại.",
      "EU nhập từ Trung Quốc nhiều hơn xuất sang thị trường này. Lợi ích về tiếp cận thị trường khác nhau.",
      "Mức độ tập trung nguồn cung đầu vào và nhập siêu lớn khiến EU quan tâm tới đa dạng hóa."
    ],
    "q": [
      2,
      3,
      5,
      6,
      7,
      9
    ],
    "timeline": [
      [
        [
          "2/4/1998",
          "EU và Trung Quốc tổ chức hội nghị cấp cao đầu tiên tại London.",
          [
            "chneuro"
          ]
        ],
        [
          "22/12/1998",
          "Hai bên ký thỏa thuận về hợp tác khoa học và công nghệ.",
          [
            "chneuro"
          ]
        ]
      ],
      [
        [
          "2003",
          "Sau khi Trung Quốc gia nhập WTO, hai bên xác lập quan hệ đối tác chiến lược toàn diện.",
          [
            "eu03",
            "chneuro"
          ]
        ],
        [
          "2005–2007",
          "Hai bên mở đối thoại chiến lược năm 2005 và khởi động đàm phán về khuôn khổ đối tác mới năm 2007.",
          [
            "chneuro",
            "eu03"
          ]
        ]
      ],
      [
        [
          "6/2023",
          "Hội đồng châu Âu nhìn nhận Trung Quốc đồng thời là đối tác, đối thủ cạnh tranh và đối thủ mang tính hệ thống.",
          [
            "C.14"
          ]
        ],
        [
          "10/2024",
          "Sau cuộc điều tra về trợ cấp, EU áp thuế đối kháng đối với xe điện chạy pin nhập khẩu từ Trung Quốc. Tranh chấp tập trung vào một ngành cụ thể trong quan hệ thương mại rộng lớn.",
          [
            "eutrade"
          ]
        ],
        [
          "2025",
          "Theo Eurostat, EU nhập siêu 359,8 tỷ EUR hàng hóa từ Trung Quốc. Máy móc và thiết bị điện nằm trong các nhóm nhập khẩu chính.",
          [
            "eu"
          ]
        ]
      ]
    ]
  },
  {
    "id": "cn-jp",
    "a": 2,
    "b": 4,
    "name": "Trung Quốc – Nhật Bản",
    "score": [
      1,
      0,
      -1
    ],
    "sum": [
      "Hợp tác kinh tế phát triển trong khi ký ức lịch sử tiếp tục ảnh hưởng đến lòng tin.",
      "Trao đổi hàng hóa tăng cùng với hội nhập khu vực.",
      "Quan hệ thương mại gắn bó cùng tồn tại với bất đồng an ninh trên biển."
    ],
    "coop": [
      "Hai bên coi trao đổi khoa học và công nghệ là lợi ích chung.",
      "Đối thoại cấp cao góp phần nối lại trao đổi về lợi ích dài hạn.",
      "Thị trường và mạng lưới sản xuất tạo động lực duy trì trao đổi."
    ],
    "conf": [
      "Khác biệt trong cách nhìn nhận lịch sử còn tác động tới dư luận.",
      "Thống nhất phương hướng hợp tác chưa giải quyết các bất đồng về lịch sử và trên biển.",
      "Nhận thức khác nhau về sự cố trên biển làm gia tăng nguy cơ hiểu lầm."
    ],
    "q": [
      2,
      3,
      5,
      6,
      8,
      9
    ],
    "timeline": [
      [
        [
          "1998",
          "Nhật Bản và Trung Quốc công bố Tuyên bố chung về xây dựng quan hệ đối tác hữu nghị và hợp tác vì hòa bình và phát triển.",
          [
            "cnja"
          ]
        ]
      ],
      [
        [
          "2001",
          "Trung Quốc gia nhập WTO, mở rộng khuôn khổ kinh tế cho các doanh nghiệp Nhật Bản.",
          [
            "C.0"
          ]
        ],
        [
          "5/2008",
          "Hai bên ra tuyên bố chung về thúc đẩy quan hệ cùng có lợi dựa trên lợi ích chiến lược chung.",
          [
            "C.15"
          ]
        ]
      ],
      [
        [
          "1/1/2022",
          "RCEP có hiệu lực với Nhật Bản, Trung Quốc và một số thành viên khác. Doanh nghiệp hai nước có thêm khuôn khổ thương mại khu vực dù vẫn còn bất đồng trên biển.",
          [
            "crcep"
          ]
        ],
        [
          "2024",
          "Trung Quốc chiếm khoảng 23% giá trị hàng hóa Nhật Bản nhập khẩu.",
          [
            "F.cn-jp"
          ]
        ],
        [
          "6/12/2025",
          "Sau sự cố ở phía đông nam đảo Okinawa, Nhật Bản nêu lo ngại về an toàn. Trung Quốc phản đối cách diễn giải của Nhật Bản.",
          [
            "Q.8.3",
            "Q.8.4"
          ]
        ]
      ]
    ]
  },
  {
    "id": "cn-in",
    "a": 2,
    "b": 5,
    "name": "Trung Quốc – Ấn Độ",
    "score": [
      0,
      1,
      -1
    ],
    "sum": [
      "Hai nước tìm cách ổn định biên giới để tạo điều kiện phát triển.",
      "Đàm phán chính trị đi cùng mở rộng thương mại.",
      "Căng thẳng biên giới làm giảm lòng tin, song hợp tác kinh tế và đa phương vẫn tiếp diễn."
    ],
    "coop": [
      "Các biện pháp xây dựng lòng tin giúp giảm nguy cơ sự cố.",
      "Hai bên thống nhất một số nguyên tắc để tiếp tục đàm phán.",
      "Cả hai cùng tham gia BRICS và SCO, duy trì đối thoại về quản lý biên giới."
    ],
    "conf": [
      "Quản lý tình hình dọc Đường Kiểm soát thực tế khác với việc thống nhất đường biên giới cuối cùng.",
      "Đồng thuận về nguyên tắc vẫn cần được cụ thể hóa. Chênh lệch thương mại cũng tăng so với năm 2000.",
      "Thỏa thuận tuần tra chỉ xử lý một phần bất đồng. Thương mại cũng chênh lệch lớn giữa hai chiều."
    ],
    "q": [
      2,
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "timeline": [
      [
        [
          "1993 và 1996",
          "Hai bên ký các thỏa thuận duy trì hòa bình và xây dựng lòng tin dọc Đường Kiểm soát thực tế ở khu vực biên giới.",
          [
            "C.16"
          ]
        ]
      ],
      [
        [
          "2003–2005",
          "Hai bên lập cơ chế đại diện đặc biệt năm 2003 và ký thỏa thuận về các nguyên tắc chính trị định hướng giải quyết vấn đề biên giới năm 2005.",
          [
            "C.16"
          ]
        ]
      ],
      [
        [
          "2017",
          "Ấn Độ trở thành thành viên chính thức của SCO, có thêm diễn đàn tiếp xúc với Trung Quốc.",
          [
            "sco"
          ]
        ],
        [
          "6/2020",
          "Đụng độ tại thung lũng Galwan gây thương vong và khiến quan hệ căng thẳng.",
          [
            "gat"
          ]
        ],
        [
          "10/2024",
          "Hai bên đạt thỏa thuận về tuần tra tại một số khu vực. Vấn đề biên giới vẫn cần đàm phán.",
          [
            "gal"
          ]
        ]
      ]
    ]
  },
  {
    "id": "us-ru",
    "a": 1,
    "b": 3,
    "name": "Mỹ – Nga",
    "score": [
      1,
      0,
      -2
    ],
    "sum": [
      "Nga và Mỹ tìm kiếm cách phối hợp trong trật tự an ninh châu Âu sau Chiến tranh Lạnh.",
      "Lợi ích an ninh chung giúp duy trì tham vấn nhưng quan niệm về trật tự châu Âu vẫn khác nhau.",
      "Bất đồng về an ninh châu Âu lan sang kinh tế và ngoại giao."
    ],
    "coop": [
      "Hai bên phối hợp về kiểm soát vũ khí và không phổ biến vũ khí hạt nhân, trong đó có việc cùng ký Giác thư Budapest với Anh và Ukraine năm 1994.",
      "Chống khủng bố và quản lý khủng hoảng tạo cơ sở phối hợp.",
      "New START từng tạo khuôn khổ song phương để giảm rủi ro chiến lược."
    ],
    "conf": [
      "Việc NATO mở rộng và bất đồng về Kosovo làm suy giảm lòng tin.",
      "Bất đồng về mở rộng NATO và xung đột Nga – Gruzia thu hẹp dư địa hợp tác.",
      "Mỹ mở rộng các biện pháp hạn chế đối với Nga. Hai nước khác biệt sâu sắc trong vấn đề Ukraine."
    ],
    "q": [
      1,
      2,
      4,
      6,
      7,
      8,
      9,
      10
    ],
    "timeline": [
      [
        [
          "7/1991",
          "Mỹ và Liên Xô ký START I. Sau khi Liên Xô tan rã, vấn đề kế thừa các cam kết trở thành một nội dung quan trọng trong quan hệ Mỹ – Nga.",
          [
            "timeline"
          ]
        ],
        [
          "1/2/1992",
          "Tại Trại David, hai tổng thống tuyên bố Mỹ và Nga không còn coi nhau là đối thủ.",
          [
            "c92"
          ]
        ],
        [
          "1993",
          "Mỹ và Nga ký START II. Hiệp ước không có hiệu lực. Trường hợp này cho thấy cần tách mốc ký kết khỏi thời điểm phát sinh nghĩa vụ theo hiệp ước.",
          [
            "startii"
          ]
        ],
        [
          "6/1994",
          "Nga tham gia chương trình Đối tác vì hòa bình của NATO.",
          [
            "rnat",
            "timeline"
          ]
        ],
        [
          "5/12/1994",
          "Ngày 5/12/1994, Ukraine, Nga, Mỹ và Anh ký Giác thư Budapest về các bảo đảm an ninh gắn với việc Ukraine gia nhập Hiệp ước Không phổ biến vũ khí hạt nhân với tư cách quốc gia không có vũ khí hạt nhân. Nga, Mỹ và Anh tái khẳng định tôn trọng độc lập, chủ quyền và biên giới hiện có của Ukraine. Điểm 6 quy định tham vấn khi xuất hiện tình huống đặt ra vấn đề về các cam kết. Giác thư không đặt ra nghĩa vụ phòng thủ tập thể như Điều 5 Hiệp ước Bắc Đại Tây Dương.",
          [
            "bud",
            "D.alliance.0"
          ]
        ],
        [
          "5/1997",
          "Văn kiện sáng lập NATO – Nga mở kênh tham vấn giữa Nga với Mỹ và các đồng minh.",
          [
            "rnat"
          ]
        ],
        [
          "6/1997",
          "Tổng thống Nga dự hội nghị cấp cao tám nước tại Denver. Đây là một bước mở rộng vai trò của Nga trong cơ chế tham vấn giữa các nền kinh tế lớn.",
          [
            "denver"
          ]
        ],
        [
          "1999",
          "NATO kết nạp Ba Lan, Hungary và Cộng hòa Séc. Nga tạm ngừng một số hoạt động với NATO vì Kosovo, sau đó vẫn tham gia KFOR.",
          [
            "U.nato1999",
            "rnat",
            "koso"
          ]
        ]
      ],
      [
        [
          "9/2001",
          "Sau vụ khủng bố ngày 11/9, Nga bày tỏ đoàn kết với Mỹ. Chống khủng bố trở thành một ưu tiên hợp tác.",
          [
            "timeline",
            "rnat"
          ]
        ],
        [
          "13/12/2001",
          "Mỹ thông báo rút khỏi Hiệp ước ABM. Việc rút khỏi hiệp ước có hiệu lực ngày 13/6/2002.",
          [
            "abm",
            "timeline"
          ]
        ],
        [
          "24/5/2002",
          "Hai nước ký Hiệp ước Moskva về cắt giảm vũ khí chiến lược. Kênh song phương tồn tại song song với tham vấn trong Hội đồng NATO – Nga.",
          [
            "sort02",
            "rnat"
          ]
        ],
        [
          "28/5/2002",
          "Hội đồng NATO – Nga ra đời, tạo diễn đàn thường trực để trao đổi về an ninh.",
          [
            "rnat"
          ]
        ],
        [
          "3/2003",
          "Nga cùng Pháp và Đức phản đối việc sử dụng vũ lực tại Iraq. Bất đồng về thẩm quyền quyết định nổi lên dù hai bên vẫn hợp tác chống khủng bố.",
          [
            "iraq",
            "timeline"
          ]
        ],
        [
          "2003–2005",
          "Những biến động chính trị ở Gruzia và Ukraine khiến khác biệt giữa Mỹ và Nga về tương lai khu vực hậu Xô viết bộc lộ rõ hơn.",
          [
            "timeline"
          ]
        ],
        [
          "3/2004",
          "NATO kết nạp bảy thành viên, trong đó có ba nước Baltic.",
          [
            "U.nato1999",
            "rnat"
          ]
        ],
        [
          "2/2007",
          "Tại Hội nghị An ninh Munich, Tổng thống Vladimir Putin phê phán xu hướng đơn cực và việc NATO mở rộng.",
          [
            "timeline"
          ]
        ],
        [
          "3/4/2008",
          "Tuyên bố Bucharest của NATO nêu triển vọng Ukraine và Gruzia trở thành thành viên, chưa ấn định thời điểm kết nạp.",
          [
            "nato08"
          ]
        ],
        [
          "8/2008",
          "Xung đột Nga – Gruzia làm gián đoạn các cuộc họp chính thức của Hội đồng NATO – Nga.",
          [
            "Q.4.1",
            "rnat"
          ]
        ]
      ],
      [
        [
          "3/2009",
          "Tại Geneva, ngoại trưởng hai nước khởi động nỗ lực điều chỉnh quan hệ, tập trung vào các lĩnh vực còn lợi ích chung.",
          [
            "obama",
            "timeline"
          ]
        ],
        [
          "8/4/2010",
          "Trong quá trình điều chỉnh quan hệ dưới thời Tổng thống Obama, hai nước ký New START tại Praha.",
          [
            "obama",
            "timeline"
          ]
        ],
        [
          "17/3/2011",
          "Mỹ bỏ phiếu thuận và Nga bỏ phiếu trắng khi Hội đồng Bảo an thông qua Nghị quyết 1973 về Libya. Việc nghị quyết được thông qua chưa đồng nghĩa các bên thống nhất về cách thực hiện.",
          [
            "lby",
            "timeline"
          ]
        ],
        [
          "2013",
          "Việc Nga cho Edward Snowden tạm trú làm gia tăng căng thẳng ngoại giao.",
          [
            "timeline"
          ]
        ],
        [
          "5/3/2014",
          "Ngày 5/3/2014 tại Paris, đại diện Mỹ, Anh và Ukraine họp tham vấn về Giác thư Budapest. Theo thông cáo của ba bên, Nga được mời nhưng không tham dự.",
          [
            "bud",
            "bud2"
          ]
        ],
        [
          "24/3/2014",
          "Sau khi Nga tuyên bố sáp nhập Crimea, lãnh đạo G7 ra Tuyên bố La Hay, đình chỉ tham gia khuôn khổ G8. Nghị quyết 68/262 ngày 27/3 khẳng định toàn vẹn lãnh thổ của Ukraine.",
          [
            "g7h",
            "D.ukraine.0"
          ]
        ],
        [
          "7/2014",
          "Trong bối cảnh khủng hoảng Ukraine và vụ máy bay MH17 bị bắn rơi, Mỹ mở rộng các biện pháp hạn chế theo lĩnh vực đối với Nga.",
          [
            "timeline"
          ]
        ],
        [
          "9/2015",
          "Nga can thiệp quân sự tại Syria. Hai bên có ưu tiên khác nhau về tương lai chính trị của Syria.",
          [
            "timeline"
          ]
        ],
        [
          "2/8/2019",
          "Hiệp ước INF chấm dứt hiệu lực. Một khuôn khổ quản lý cạnh tranh chiến lược giữa hai nước không còn.",
          [
            "timeline"
          ]
        ],
        [
          "2/2022",
          "Sau sự kiện Crimea năm 2014, xung đột Nga – Ukraine leo thang tháng 2/2022. Mỹ áp dụng thêm các biện pháp hạn chế đối với Nga.",
          [
            "ukrus",
            "tri3",
            "U.gar"
          ]
        ],
        [
          "25/2/2022",
          "Dự thảo về Ukraine do Mỹ, Albania và nhiều nước khác đồng bảo trợ nhận 11 phiếu thuận tại Hội đồng Bảo an nhưng bị Nga phủ quyết.",
          [
            "U.ger",
            "U.ukr",
            "tri3"
          ]
        ],
        [
          "2/2023",
          "Nga tuyên bố đình chỉ tham gia New START. Cần phân biệt việc đình chỉ tham gia với thời điểm hiệp ước hết hiệu lực.",
          [
            "timeline"
          ]
        ],
        [
          "18/2/2025",
          "Đại diện Mỹ và Nga gặp tại Riyadh, thảo luận về quan hệ song phương và vấn đề Ukraine.",
          [
            "riadh"
          ]
        ],
        [
          "15/8/2025",
          "Tổng thống Mỹ và Tổng thống Nga gặp tại Alaska. Tiếp xúc cấp cao cho thấy hai bên còn kênh đối thoại dù chưa giải quyết được những bất đồng cơ bản.",
          [
            "as25"
          ]
        ],
        [
          "5/2/2026",
          "New START hết hiệu lực, thu hẹp khuôn khổ kiểm soát vũ khí song phương.",
          [
            "newStartEnd"
          ]
        ]
      ]
    ]
  },
  {
    "id": "us-eu",
    "a": 1,
    "b": 6,
    "name": "Mỹ – EU",
    "score": [
      1,
      1,
      1
    ],
    "sum": [
      "Quan hệ xuyên Đại Tây Dương có nhiều khuôn khổ khác nhau.",
      "Đồng thuận về an ninh giữa các đồng minh vẫn đi cùng tranh chấp thương mại Mỹ – EU.",
      "Hai bên tìm cách khoanh vùng tranh chấp để tiếp tục hợp tác."
    ],
    "coop": [
      "Mỹ và EU phối hợp về thị trường và các vấn đề quốc tế.",
      "Cơ chế giải quyết tranh chấp của WTO cho phép các bên nêu yêu cầu dựa trên quy tắc chung.",
      "Đình chỉ thuế trả đũa giúp giảm chi phí của tranh chấp máy bay dân dụng."
    ],
    "conf": [
      "Nghĩa vụ theo Điều 5 thuộc về các nước thành viên NATO. EU với tư cách tổ chức không phải bên ký hiệp ước.",
      "Chính sách hỗ trợ công nghiệp gây tranh chấp kéo dài trong ngành máy bay dân dụng.",
      "Khác biệt trong tiếp cận thị trường vẫn đòi hỏi đàm phán theo ngành."
    ],
    "q": [
      1,
      2,
      4,
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "timeline": [
      [
        [
          "3/12/1995",
          "Tại Madrid, Mỹ và EU thông qua Chương trình nghị sự mới xuyên Đại Tây Dương, tạo khuôn khổ hợp tác kinh tế và chính trị.",
          [
            "euus95",
            "D.alliance.0"
          ]
        ]
      ],
      [
        [
          "9/2001",
          "Sau ngày 11/9, NATO lần đầu viện dẫn Điều 5. Cần tách kênh liên minh giữa các nước khỏi quan hệ giữa Mỹ với EU.",
          [
            "U.nato"
          ]
        ],
        [
          "2004",
          "Cộng đồng châu Âu yêu cầu tham vấn tại WTO về các biện pháp của Mỹ đối với máy bay dân dụng cỡ lớn, hồ sơ DS317.",
          [
            "boj"
          ]
        ]
      ],
      [
        [
          "2019–2020",
          "Trong tranh chấp máy bay dân dụng, WTO cho phép Mỹ áp dụng biện pháp đối kháng khoảng 7,5 tỷ USD mỗi năm trong vụ Airbus năm 2019 và EU tới gần 4 tỷ USD mỗi năm trong vụ Boeing năm 2020.",
          [
            "airbus",
            "boeing"
          ]
        ],
        [
          "6/2021",
          "Mỹ và EU nhất trí đình chỉ áp thuế trả đũa liên quan tới tranh chấp máy bay dân dụng trong 5 năm.",
          [
            "Q.8.8",
            "aircraft"
          ]
        ],
        [
          "21/8/2025",
          "Theo mục 2 của tuyên bố chung, với phần lớn hàng EU, Mỹ dự kiến áp mức cao hơn giữa thuế tối huệ quốc và mức 15%, có ngoại lệ.",
          [
            "euTrade"
          ]
        ]
      ]
    ]
  },
  {
    "id": "us-jp",
    "a": 1,
    "b": 4,
    "name": "Mỹ – Nhật Bản",
    "score": [
      2,
      2,
      2
    ],
    "sum": [
      "Hai nước điều chỉnh cách phối hợp trong liên minh có từ năm 1960.",
      "Điều chỉnh sự hiện diện của Mỹ đặt ra yêu cầu chia sẻ trách nhiệm.",
      "Liên minh là một kênh để Mỹ chuyển nguồn lực thành ảnh hưởng ở châu Á."
    ],
    "coop": [
      "Cam kết dài hạn giúp hai bên xác định trách nhiệm trong môi trường mới.",
      "Tham vấn giữa các bộ trưởng ngoại giao và quốc phòng giúp thống nhất mục tiêu.",
      "Hai nước tham vấn định kỳ nhằm củng cố độ tin cậy của cam kết an ninh."
    ],
    "conf": [
      "Điều V gắn với lãnh thổ do Nhật Bản quản lý. Mỗi nước hành động theo quy định và thủ tục hiến pháp của mình.",
      "Giảm gánh nặng cho các địa phương, nhất là Okinawa, đòi hỏi thỏa thuận về địa điểm, chi phí và tiến độ.",
      "Mỹ vẫn nhập siêu hàng hóa từ Nhật Bản. Cán cân thương mại và cam kết an ninh phản ánh hai mặt khác nhau."
    ],
    "q": [
      1,
      2,
      3,
      4,
      6,
      8,
      9
    ],
    "timeline": [
      [
        [
          "7/1993",
          "Hai nước thiết lập khuôn khổ đàm phán kinh tế nhằm xử lý các trở ngại về tiếp cận thị trường. Việc duy trì liên minh không loại bỏ bất đồng thương mại.",
          [
            "ujtr"
          ]
        ],
        [
          "1996–1997",
          "Tuyên bố chung năm 1996 tái khẳng định liên minh. Hướng dẫn năm 1997 làm rõ cách phối hợp trong bối cảnh an ninh đã thay đổi.",
          [
            "D.alliance.1",
            "uj1",
            "uj97"
          ]
        ]
      ],
      [
        [
          "2005–2006",
          "Sau văn kiện của cơ chế tham vấn an ninh cấp bộ trưởng năm 2005, hai nước công bố lộ trình điều chỉnh năm 2006.",
          [
            "uj2"
          ]
        ]
      ],
      [
        [
          "12/2024",
          "Tham vấn về răn đe mở rộng cho thấy Nhật Bản tiếp tục coi trọng bảo đảm an ninh từ Mỹ.",
          [
            "japanUS",
            "Q.4.3",
            "D.alliance.1"
          ]
        ],
        [
          "7/2/2025",
          "Tại Washington, Thủ tướng Ishiba Shigeru và Tổng thống Donald Trump tái khẳng định liên minh, đồng thời thảo luận hợp tác kinh tế. Sự thay đổi lãnh đạo không làm mất đi cơ sở hiệp ước.",
          [
            "usj25"
          ]
        ]
      ]
    ]
  },
  {
    "id": "us-in",
    "a": 1,
    "b": 5,
    "name": "Mỹ – Ấn Độ",
    "score": [
      -1,
      1,
      1
    ],
    "sum": [
      "Bất đồng về không phổ biến vũ khí hạt nhân ảnh hưởng đến hợp tác kinh tế.",
      "Hai bên điều chỉnh chính sách để tháo gỡ một trở ngại trong quan hệ.",
      "Đối tác chiến lược với Mỹ là một phần trong chính sách đa dạng hóa của Ấn Độ."
    ],
    "coop": [
      "Tiếp xúc cấp cao giúp nối lại trao đổi chính trị.",
      "Nhu cầu điện năng của Ấn Độ tạo động lực cho thỏa thuận sử dụng năng lượng hạt nhân vì mục đích hòa bình.",
      "Công nghệ, kết nối và lợi ích ở Ấn Độ Dương – Thái Bình Dương tạo cơ sở phối hợp."
    ],
    "conf": [
      "Các biện pháp hạn chế của Mỹ làm thu hẹp khả năng hợp tác tài chính.",
      "Thỏa thuận chuyên ngành cần các thủ tục phê chuẩn và giám sát riêng.",
      "Ấn Độ duy trì tự chủ chiến lược, quan hệ với Nga và tư cách thành viên BRICS. Quad không đặt ra nghĩa vụ phòng thủ tập thể."
    ],
    "q": [
      2,
      3,
      4,
      6,
      8,
      9,
      10
    ],
    "timeline": [
      [
        [
          "1998",
          "Mỹ áp dụng các biện pháp hạn chế sau các vụ thử hạt nhân của Ấn Độ.",
          [
            "usa98"
          ]
        ],
        [
          "3/2000",
          "Tổng thống Bill Clinton thăm Ấn Độ, mở thêm cơ hội đối thoại.",
          [
            "inusa"
          ]
        ]
      ],
      [
        [
          "2005–2008",
          "Sáng kiến Mỹ – Ấn Độ năm 2005 mở đường cho hiệp định hợp tác hạt nhân dân sự song phương. Hiệp định có hiệu lực tháng 12/2008.",
          [
            "usainn",
            "usin123"
          ]
        ]
      ],
      [
        [
          "2/2020",
          "Hai bên nâng cấp quan hệ lên Đối tác chiến lược toàn diện toàn cầu.",
          [
            "U.india"
          ]
        ],
        [
          "2021",
          "Trong tuyên bố chung ngày 12/3, lãnh đạo Mỹ, Ấn Độ, Nhật Bản và Australia đề ra các hướng phối hợp của Bộ tứ, gồm y tế, khí hậu và công nghệ. Xét mức cam kết, đây là liên kết chiến lược. Tuyên bố không đặt ra nghĩa vụ phòng thủ chung cho bốn nước.",
          [
            "D.alliance.3",
            "quadAu"
          ]
        ]
      ]
    ]
  },
  {
    "id": "ru-eu",
    "a": 3,
    "b": 6,
    "name": "Nga – EU",
    "score": [
      1,
      1,
      -2
    ],
    "sum": [
      "Hai bên xây dựng nền tảng pháp lý cho quan hệ sau Chiến tranh Lạnh.",
      "Hai bên mở rộng hợp tác từ kinh tế sang an ninh và giao lưu xã hội.",
      "Bất đồng về Ukraine làm thay đổi mức độ tuỳ thuộc lẫn nhau trong lĩnh vực năng lượng."
    ],
    "coop": [
      "Đối thoại chính trị và trao đổi hàng hóa có khuôn khổ chung.",
      "Các lộ trình giúp xác định chương trình chung về kinh tế, tư pháp, an ninh đối ngoại, nghiên cứu và giáo dục.",
      "Khí đốt vẫn được trao đổi với khối lượng nhỏ hơn trước."
    ],
    "conf": [
      "Hiệp định hợp tác chưa tạo ra thị trường thống nhất với Nga.",
      "Xung đột Nga – Gruzia năm 2008 bộc lộ giới hạn của đồng thuận về an ninh khu vực.",
      "EU áp dụng các biện pháp hạn chế và đẩy mạnh tìm nguồn thay thế."
    ],
    "q": [
      2,
      4,
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "timeline": [
      [
        [
          "1994–1997",
          "Hiệp định Đối tác và Hợp tác giữa các Cộng đồng châu Âu, các nước thành viên và Nga được ký năm 1994 và có hiệu lực năm 1997.",
          [
            "euPca"
          ]
        ]
      ],
      [
        [
          "2003–2005",
          "Hai bên thống nhất xây dựng bốn không gian chung năm 2003 và thông qua các lộ trình thực hiện tháng 5/2005.",
          [
            "euru"
          ]
        ],
        [
          "8/2008",
          "Xung đột tại Gruzia khiến tình hình an ninh châu Âu thêm căng thẳng.",
          [
            "Q.4.1"
          ]
        ]
      ],
      [
        [
          "2014 và 2022",
          "EU áp dụng biện pháp hạn chế sau sự kiện Crimea năm 2014, sau đó mở rộng khi xung đột Nga – Ukraine leo thang tháng 2/2022.",
          [
            "D.ukraine.0",
            "eurus22",
            "U.gar"
          ]
        ],
        [
          "Từ 2022",
          "EU hỗ trợ tài chính cho Ukraine trong lúc giảm mua khí đốt từ Nga. Quan hệ với một bên thứ ba tác động đến ưu tiên của EU trong quan hệ với Nga.",
          [
            "ukra",
            "F.ru-eu"
          ]
        ],
        [
          "2021–2025",
          "Tỷ trọng của Nga trong lượng khí đốt EU nhập khẩu giảm từ 45% xuống 12%.",
          [
            "F.ru-eu",
            "gasVolume"
          ]
        ]
      ]
    ]
  },
  {
    "id": "ru-jp",
    "a": 3,
    "b": 4,
    "name": "Nga – Nhật Bản",
    "score": [
      0,
      1,
      -1
    ],
    "sum": [
      "Vấn đề lãnh thổ gắn với đàm phán hiệp ước hòa bình.",
      "Trao đổi kinh tế đi cùng đàm phán chính trị.",
      "Tranh chấp lãnh thổ đan xen với khác biệt về an ninh châu Âu."
    ],
    "coop": [
      "Hai bên tiếp tục đối thoại sau khi Liên Xô tan rã.",
      "Hai nước xây dựng chương trình hợp tác trên nhiều lĩnh vực.",
      "Nhật Bản vẫn nhập khí tự nhiên hóa lỏng từ Nga do nhu cầu bảo đảm nguồn cung."
    ],
    "conf": [
      "Khác biệt về chủ quyền cản trở việc ký hiệp ước.",
      "Tiến triển kinh tế chưa tạo được đồng thuận về lãnh thổ.",
      "Các biện pháp hạn chế và đình trệ đàm phán làm thu hẹp dư địa thỏa hiệp."
    ],
    "q": [
      4,
      5,
      6,
      8,
      9
    ],
    "timeline": [
      [
        [
          "1993",
          "Tuyên bố Tokyo đặt vấn đề quy thuộc bốn đảo ở phía nam quần đảo Kuril, phía Nhật Bản gọi là Vùng lãnh thổ phương Bắc, trong quá trình đàm phán hiệp ước hòa bình.",
          [
            "ruj1"
          ]
        ]
      ],
      [
        [
          "2001–2003",
          "Tuyên bố Irkutsk năm 2001 và Kế hoạch hành động năm 2003 tạo thêm khuôn khổ tiếp xúc giữa hai nước.",
          [
            "ruj1"
          ]
        ]
      ],
      [
        [
          "3/2022",
          "Sau khi Nhật Bản áp dụng các biện pháp hạn chế liên quan đến xung đột Nga – Ukraine, Nga tuyên bố dừng đàm phán hiệp ước hòa bình.",
          [
            "ruj2"
          ]
        ],
        [
          "2025",
          "Theo JOGMEC, Nga cung cấp 8,9% tổng lượng khí tự nhiên hóa lỏng Nhật Bản nhập khẩu trong năm 2025.",
          [
            "F.ru-jp"
          ]
        ]
      ]
    ]
  },
  {
    "id": "ru-in",
    "a": 3,
    "b": 5,
    "name": "Nga – Ấn Độ",
    "score": [
      1,
      2,
      2
    ],
    "sum": [
      "Ấn Độ và Nga xác lập lại cơ sở quan hệ sau khi Liên Xô tan rã.",
      "Đối thoại thường kỳ giúp chuyển định hướng đối tác thành các chương trình cụ thể.",
      "Ấn Độ tiếp tục hợp tác với Nga đồng thời mở rộng quan hệ với Mỹ và Nhật Bản."
    ],
    "coop": [
      "Hai bên cùng muốn duy trì hợp tác lâu dài.",
      "Nhu cầu điện năng dài hạn của Ấn Độ gắn với năng lực công nghệ của Nga.",
      "Năng lượng và BRICS là hai kênh gắn kết kinh tế và ngoại giao."
    ],
    "conf": [
      "Tên gọi đối tác chiến lược chưa đủ để xác định nghĩa vụ phòng thủ.",
      "Các dự án dài hạn đòi hỏi cam kết về vốn và công nghệ vượt ra ngoài trao đổi hàng hóa một năm.",
      "Chênh lệch xuất nhập khẩu lớn khiến ưu tiên thương mại của hai bên khác nhau."
    ],
    "q": [
      2,
      4,
      5,
      6,
      8,
      9,
      10
    ],
    "timeline": [
      [
        [
          "28/1/1993",
          "Hai nước ký Hiệp ước hữu nghị và hợp tác.",
          [
            "inr0"
          ]
        ],
        [
          "3/10/2000",
          "Hai bên xác lập quan hệ đối tác chiến lược.",
          [
            "inr0"
          ]
        ]
      ],
      [
        [
          "5/12/2008",
          "Tuyên bố chung ghi nhận hợp tác hạt nhân dân sự tại Kudankulam.",
          [
            "inr0"
          ]
        ]
      ],
      [
        [
          "2010",
          "Quan hệ được nâng lên Đối tác chiến lược đặc biệt và ưu tiên.",
          [
            "ruinsummit"
          ]
        ],
        [
          "2024–2025",
          "Trong tài khóa này, Ấn Độ nhập từ Nga lượng hàng trị giá gấp khoảng 13 lần giá trị hàng xuất sang Nga.",
          [
            "F.ru-in"
          ]
        ]
      ]
    ]
  },
  {
    "id": "jp-in",
    "a": 4,
    "b": 5,
    "name": "Nhật Bản – Ấn Độ",
    "score": [
      0,
      1,
      2
    ],
    "sum": [
      "Bất đồng an ninh từng tác động trực tiếp tới hợp tác phát triển.",
      "Hợp tác kinh tế gắn dần với tham vấn khu vực.",
      "Hợp tác về hạ tầng, nhân lực và khu vực tạo nhiều lợi ích chung."
    ],
    "coop": [
      "Đối thoại cấp cao năm 2000 mở lại triển vọng hợp tác.",
      "Tiếp xúc cấp cao và hợp tác phát triển tạo kênh trao đổi dài hạn.",
      "Vốn vay của Nhật Bản hỗ trợ các dự án tại Ấn Độ. Cả hai cũng tham gia Quad."
    ],
    "conf": [
      "Khác biệt về không phổ biến vũ khí hạt nhân ảnh hưởng tới các khoản vay mới.",
      "Nâng cấp quan hệ chưa tạo ra cam kết về phòng thủ tập thể.",
      "Nhật Bản là đồng minh hiệp ước của Mỹ, còn Ấn Độ coi trọng tự chủ chiến lược."
    ],
    "q": [
      2,
      3,
      4,
      6,
      8,
      9,
      10
    ],
    "timeline": [
      [
        [
          "1998",
          "Sau các vụ thử hạt nhân của Ấn Độ, Nhật Bản tạm dừng cam kết cho vay bằng đồng yên đối với các dự án mới.",
          [
            "inj98"
          ]
        ],
        [
          "2000",
          "Hai nước thiết lập quan hệ đối tác toàn cầu.",
          [
            "inj"
          ]
        ]
      ],
      [
        [
          "2006",
          "Nhật Bản và Ấn Độ xác lập quan hệ Đối tác chiến lược và toàn cầu.",
          [
            "inj"
          ]
        ]
      ],
      [
        [
          "1/8/2011",
          "Hiệp định Đối tác kinh tế toàn diện Nhật Bản – Ấn Độ có hiệu lực, bổ sung khuôn khổ thương mại và đầu tư cho hợp tác phát triển.",
          [
            "incepa"
          ]
        ],
        [
          "2014",
          "Hai nước xác lập quan hệ Đối tác chiến lược và toàn cầu đặc biệt.",
          [
            "inj"
          ]
        ],
        [
          "27/3/2025",
          "Nhật Bản cam kết cho vay tối đa 191,736 tỷ yên cho sáu dự án tại Ấn Độ.",
          [
            "F.jp-in"
          ]
        ],
        [
          "2025",
          "Tầm nhìn chung cho thập kỷ tới xác định các ưu tiên hợp tác dài hạn của hai nước.",
          [
            "jpvision"
          ]
        ]
      ]
    ]
  },
  {
    "id": "eu-jp",
    "a": 6,
    "b": 4,
    "name": "EU – Nhật Bản",
    "score": [
      1,
      1,
      2
    ],
    "sum": [
      "Đối thoại vượt ra ngoài khuôn khổ thương mại.",
      "Phối hợp chính trị đi cùng hợp tác kinh tế và giao lưu giữa người dân.",
      "Thương mại và quan hệ chính trị có các hiệp định riêng."
    ],
    "coop": [
      "Hai bên thống nhất tham vấn về các vấn đề quốc tế.",
      "Kế hoạch hợp tác bao quát hòa bình, kinh tế, thách thức toàn cầu và giao lưu xã hội.",
      "Quy tắc chung giúp doanh nghiệp tiếp cận thị trường và tạo thêm kênh ngoại giao."
    ],
    "conf": [
      "Tuyên bố định hướng cần được cụ thể hóa bằng thỏa thuận chuyên ngành.",
      "Mức độ mở cửa thị trường từng ngành vẫn cần thương lượng.",
      "Xuất khẩu hàng hóa của EU sang Nhật Bản năm 2025 giảm 2,5% so với 2024. Hiệp định không bảo đảm kim ngạch năm nào cũng tăng."
    ],
    "q": [
      2,
      3,
      5,
      6,
      8,
      9,
      10
    ],
    "timeline": [
      [
        [
          "18/7/1991",
          "Tại La Hay, Nhật Bản cùng Cộng đồng châu Âu và các nước thành viên thông qua tuyên bố chung về quan hệ hai bên.",
          [
            "euj"
          ]
        ]
      ],
      [
        [
          "2001",
          "EU và Nhật Bản thông qua kế hoạch hành động cho một thập kỷ hợp tác với bốn nhóm mục tiêu.",
          [
            "euj"
          ]
        ]
      ],
      [
        [
          "2019",
          "Hiệp định Đối tác kinh tế có hiệu lực.",
          [
            "euepa"
          ]
        ],
        [
          "1/1/2025",
          "Hiệp định Đối tác chiến lược có hiệu lực đầy đủ, bổ sung khuôn khổ hợp tác chính trị.",
          [
            "japEU",
            "F.eu-jp"
          ]
        ]
      ]
    ]
  },
  {
    "id": "eu-in",
    "a": 6,
    "b": 5,
    "name": "EU – Ấn Độ",
    "score": [
      1,
      1,
      1
    ],
    "sum": [
      "Thương mại gắn với hợp tác phát triển.",
      "Hai bên phát triển quan hệ đối tác và chuẩn bị đàm phán mở cửa thị trường.",
      "Đàm phán thương mại trải qua nhiều năm gián đoạn và nối lại."
    ],
    "coop": [
      "Đối thoại chính trị phát triển cùng nhu cầu tiếp cận thị trường.",
      "Kế hoạch hành động giúp chuyển mục tiêu chung thành chương trình hợp tác.",
      "Máy móc, thiết bị vận tải và hóa chất là các nhóm hàng EU bán sang Ấn Độ."
    ],
    "conf": [
      "Thỏa thuận hợp tác chung chưa tạo thành khu vực thương mại tự do.",
      "Khởi động đàm phán chưa mang lại ưu đãi thuế quan ngay cho doanh nghiệp.",
      "Kết thúc đàm phán, ký kết và có hiệu lực là ba mốc pháp lý khác nhau."
    ],
    "q": [
      2,
      3,
      5,
      6,
      7,
      9,
      10
    ],
    "timeline": [
      [
        [
          "1994–2000",
          "Cộng đồng châu Âu và Ấn Độ ký hiệp định hợp tác năm 1994. EU và Ấn Độ tổ chức hội nghị cấp cao đầu tiên năm 2000.",
          [
            "ein"
          ]
        ]
      ],
      [
        [
          "2004–2005",
          "EU và Ấn Độ xác lập quan hệ đối tác chiến lược năm 2004, thông qua Kế hoạch hành động chung năm 2005.",
          [
            "ein"
          ]
        ],
        [
          "2007",
          "Hai bên khởi động đàm phán thương mại và đầu tư.",
          [
            "ein",
            "ein22",
            "F.eu-in"
          ]
        ]
      ],
      [
        [
          "2022",
          "Hai bên khởi động lại đàm phán thương mại tự do.",
          [
            "ein22"
          ]
        ],
        [
          "27/1/2026",
          "EU và Ấn Độ tuyên bố kết thúc đàm phán. Kim ngạch hàng hóa năm 2025 phản ánh trao đổi trước mốc này.",
          [
            "pollEU",
            "F.eu-in"
          ]
        ]
      ]
    ]
  }
];

/* ---------------- TIẾN ĐỘ LƯU TRỮ (keys) ---------------- */
window.STORE = { done: "qhgcnl_done", best: "qhgcnl_best", boot: "qhgcnl_boot" };
