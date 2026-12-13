/* IR.011.03 · Hệ thống hóa Bài 8 và liên hệ 10 câu vấn đáp. */
window.CHINA = {
  title: "Trung Quốc và các nước lớn",
  intro: "Năm 2001, Trung Quốc gia nhập WTO. Mười lăm năm sau, Ngân hàng Đầu tư Cơ sở hạ tầng châu Á do Bắc Kinh đề xuất đi vào hoạt động. Điều gì giúp một nước từng cần vốn đầu tư từ bên ngoài trở thành bên khởi xướng một ngân hàng đa phương?",
  stages: [
    ["1991–2000", "Giữ môi trường ổn định để phát triển", "Sau các biện pháp trừng phạt của phương Tây vì sự kiện Thiên An Môn năm 1989, Bắc Kinh tìm cách giảm cô lập. Trung Quốc cần công nghệ của Nhật Bản và châu Âu, thị trường Mỹ và biên giới ổn định. Các thỏa thuận với Ấn Độ năm 1993 và 1996 giúp quản lý căng thẳng. Khủng hoảng eo biển Đài Loan 1995–1996 vẫn để lại nghi kỵ lớn với Mỹ."],
    ["2001–2008", "Tận dụng cơ hội từ hội nhập", "Ngày 11/12/2001, Trung Quốc trở thành thành viên thứ 143 của WTO. Doanh nghiệp nước ngoài tìm đến thị trường và cơ sở sản xuất ở Trung Quốc. Bắc Kinh cùng Moskva và bốn nước Trung Á lập Tổ chức Hợp tác Thượng Hải năm 2001, rồi chủ trì đàm phán sáu bên từ năm 2003. Hội nhập kinh tế và ngoại giao khu vực cùng mở rộng."],
    ["Từ 2008", "Chủ động định hình môi trường quốc tế", "Khủng hoảng tài chính 2008 đánh dấu bước ngoặt. Năm 2010, GDP danh nghĩa Trung Quốc đạt khoảng 6,19 nghìn tỷ USD, vượt Nhật Bản ở mức 5,81 nghìn tỷ USD. Bắc Kinh đề xuất Vành đai và Con đường năm 2013, rồi cùng các nước khác sáng lập AIIB. Trong khi Nga xích lại gần Trung Quốc, Mỹ kiểm soát xuất khẩu công nghệ và EU tìm cách giảm phụ thuộc vào một số chuỗi cung ứng."]
  ],
  // World Bank WDI, NY.GDP.MKTP.CD, 11/11/2026. Năm, Trung Quốc, Nhật Bản, Mỹ (nghìn tỷ USD hiện hành).
  gdp: [
    [1991,0.385,3.725,6.158],
    [1992,0.429,4.065,6.52],
    [1993,0.447,4.632,6.859],
    [1994,0.567,5.104,7.287],
    [1995,0.738,5.64,7.64],
    [1996,0.869,5.021,8.073],
    [1997,0.968,4.58,8.578],
    [1998,1.037,4.15,9.063],
    [1999,1.104,4.689,9.631],
    [2000,1.224,5.042,10.251],
    [2001,1.355,4.439,10.582],
    [2002,1.49,4.246,10.929],
    [2003,1.684,4.573,11.456],
    [2004,1.984,4.941,12.217],
    [2005,2.318,4.876,13.039],
    [2006,2.791,4.648,13.816],
    [2007,3.604,4.625,14.474],
    [2008,4.667,5.16,14.77],
    [2009,5.19,5.337,14.478],
    [2010,6.193,5.812,15.049],
    [2011,7.672,6.279,15.6],
    [2012,8.674,6.334,16.254],
    [2013,9.743,5.272,16.881],
    [2014,10.675,4.986,17.608],
    [2015,11.281,4.534,18.295],
    [2016,11.456,5.11,18.805],
    [2017,12.538,5.038,19.612],
    [2018,14.148,5.154,20.657],
    [2019,14.56,5.246,21.54],
    [2020,14.996,5.189,21.375],
    [2021,18.202,5.226,23.726],
    [2022,18.317,4.448,26.055],
    [2023,18.27,4.385,27.812],
    [2024,18.73,4.19,29.298],
    [2025,19.498,4.435,30.77]
  ],
  cases: [
    {
      title: "Động lực trong nước",
      text: "Trong mô hình mười vòng tròn đồng tâm, Kevin Rudd đặt việc duy trì quyền lãnh đạo của Đảng Cộng sản Trung Quốc ở trung tâm, tiếp đó là thống nhất quốc gia và phát triển kinh tế. Nghiên cứu của Kang, Wong và Chan năm 2025 về diễn ngôn chính trị Trung Quốc cũng nhấn mạnh ổn định chế độ. Đây là hai cách lý giải ưu tiên của lãnh đạo, cần đối chiếu với hành vi thực tế.",
      question: "Tại sao mục tiêu ổn định trong nước có thể khiến chính sách đối ngoại cứng rắn hơn?",
      answer: "Một nhượng bộ về vấn đề lãnh thổ có thể khiến lãnh đạo chịu sức ép trong nước. Ngược lại, căng thẳng kéo dài có thể ảnh hưởng đến đầu tư và việc làm. Cần nêu cả hai chi phí trước khi dự đoán phản ứng của Bắc Kinh."
    },
    {
      title: "Đậu tương Mỹ và thương chiến 2018",
      text: "Theo số liệu của Mỹ, năm 2018 Mỹ nhập 538,5 tỷ USD hàng hóa từ Trung Quốc nhưng chỉ xuất sang Trung Quốc 120,3 tỷ USD. Bắc Kinh có ít hàng nhập khẩu hơn để đánh thuế đối ứng. Tháng 7 năm đó, Trung Quốc áp thêm thuế 25% lên đậu tương Mỹ. Trước tranh chấp, khoảng 30% sản lượng đậu tương của Mỹ được bán cho Trung Quốc.",
      question: "Trung Quốc bị động hay chủ động trong trường hợp này?",
      answer: "Bắc Kinh phải phản ứng trước quyết định của Washington, nhưng tự chọn mặt hàng có tác động lớn đến người bán Mỹ. Doanh nghiệp nhập khẩu Trung Quốc cũng chịu chi phí khi phải đổi nguồn hàng. Đó là giới hạn của việc dùng phụ thuộc kinh tế để gây sức ép."
    },
    {
      title: "Cạnh tranh công nghệ và hợp tác khí hậu",
      text: "Mỹ hạn chế xuất khẩu một số chip tiên tiến sang Trung Quốc năm 2022. Tháng 11/2023, hai nước công bố Tuyên bố Sunnylands về hợp tác khí hậu và nhất trí nối lại liên lạc quân sự cấp cao tại cuộc gặp riêng ở California. Tháng 4/2025, Trung Quốc kiểm soát xuất khẩu một số đất hiếm và nam châm, khiến nhiều hãng ô tô nước ngoài gặp khó.",
      question: "Các cuộc gặp cấp cao năm 2026 có chứng minh cạnh tranh đã kết thúc?",
      answer: "Các cuộc gặp ở Bắc Kinh tháng 5, Washington tháng 9 và Thâm Quyến tháng 11 cho thấy hai bên duy trì đối thoại. Hãy kiểm tra thêm thay đổi về chính sách thương mại, công nghệ và an ninh trước khi kết luận về xu hướng dài hạn."
    },
    {
      title: "Trung Quốc đã là siêu cường?",
      text: "Năm 2025, GDP danh nghĩa Trung Quốc khoảng 19,5 nghìn tỷ USD, so với 30,8 nghìn tỷ USD của Mỹ. SIPRI ước tính chi tiêu quân sự Trung Quốc là 336 tỷ USD, còn Mỹ chi 954 tỷ USD. Trung Quốc có ảnh hưởng toàn cầu về sản xuất và thương mại. Để đánh giá khả năng dẫn dắt hệ thống, cần xem thêm tài chính, công nghệ và khả năng duy trì hợp tác với đối tác.",
      question: "Đà tăng trưởng chậm lại có đồng nghĩa với ảnh hưởng suy giảm?",
      answer: "Tốc độ tăng và quy mô tích lũy là hai đại lượng khác nhau. Beckley nhấn mạnh sức bền của ưu thế Mỹ. Brands và Beckley cho rằng cảm nhận cơ hội đang thu hẹp có thể làm tăng xu hướng chấp nhận rủi ro. Đây là giả thuyết để kiểm nghiệm, chưa đủ để khẳng định Trung Quốc đã đạt đỉnh."
    },
    {
      title: "Nga – Trung có phải là liên minh?",
      text: "Bobo Lo dùng khái niệm “trục tiện lợi” năm 2008 để diễn giải tính thực dụng của quan hệ này. Kể từ 2022, nhu cầu về thị trường và nguồn năng lượng kéo hai nước xích lại gần nhau. Tuy nhiên, mức độ lệ thuộc lẫn nhau có thể khác nhau khi mỗi bên có số lượng đối tác thay thế khác nhau.",
      question: "Nên dùng tiêu chí nào để phân biệt phối hợp chiến lược với liên minh phòng thủ?",
      answer: "Đọc nghĩa vụ trong điều ước. Điều 9 Hiệp ước Trung Quốc – Nga năm 2001 yêu cầu liên hệ và tham vấn ngay khi an ninh bị đe dọa. Điều khoản này không buộc hai bên tự động tham chiến. Hãy đánh giá riêng cam kết pháp lý và mức độ phối hợp trên thực tế."
    },
    {
      title: "Việt Nam, Biển Đông và hợp tác kinh tế",
      text: "RCEP tạo điều kiện để doanh nghiệp Việt Nam kết nối với thị trường và nguồn nguyên liệu Trung Quốc. Tại Biển Đông, Việt Nam chủ trương giải quyết hòa bình tranh chấp trên cơ sở luật pháp quốc tế, trong đó có UNCLOS 1982. Việt Nam có thể duy trì hợp tác thương mại đồng thời bảo vệ quyền và lợi ích hợp pháp trên biển.",
      question: "Phán quyết ngày 12/7/2016 trong vụ Philippines kiện Trung Quốc đã giải quyết những gì?",
      answer: "Hội đồng trọng tài theo Phụ lục VII UNCLOS bác cơ sở pháp lý cho quyền lịch sử đối với tài nguyên trong đường chín đoạn ở phần vượt quá giới hạn do Công ước quy định. Hội đồng không xác định chủ quyền lãnh thổ đối với đảo và không phân định biển. Trung Quốc bác bỏ phán quyết. Cần phân biệt nội dung phán quyết với phản ứng chính trị của các bên."
    }
  ],
  media: [
    ["img", "wto-geneva.jpg", "Trụ sở WTO tại Geneva. Trung Quốc trở thành thành viên ngày 11/12/2001."],
    ["vid", "china_wto", "Hội nghị Bộ trưởng ở Doha tháng 11/2001"],
    ["vid", "china_gavel", "Đối chiếu cách kể về cùng sự kiện gia nhập WTO"],
    ["img", "brics-2023.jpg", "Lãnh đạo các nước BRICS ở Johannesburg, tháng 8/2023."],
    ["vid", "china_tariff", "Mức thuế tại thời điểm bản tin tháng 4/2025"],
    ["img", "great-wall-of-sand.jpg", "Một số thực thể ở quần đảo Trường Sa. Bản đồ minh họa vị trí địa lý."]
  ],
  sources: [
    ["WTO · Hồ sơ gia nhập của Trung Quốc","https://www.wto.org/english/thewto_e/acc_e/a1_chine_e.htm"],
    ["World Bank · GDP danh nghĩa của Trung Quốc, Nhật Bản và Mỹ","https://data.worldbank.org/indicator/NY.GDP.MKTP.CD?locations=CN-JP-US"],
    ["AIIB · Lịch sử hình thành ngân hàng","https://www.aiib.org/en/about-aiib/history/index.html"],
    ["SIPRI · Chi tiêu quân sự thế giới năm 2025","https://www.sipri.org/publications/2026/sipri-fact-sheets/trends-world-military-expenditure-2025"],
    ["Kevin Rudd · Mười vòng tròn đồng tâm","https://asiasociety.org/sites/default/files/2021-02/AvoidableWarVol3_final.pdf#page=78"],
    ["Kang, Wong & Chan · What Does China Want? (2025)","https://www.belfercenter.org/research-analysis/what-does-china-want"],
    ["Cục Điều tra Dân số Mỹ · Thương mại hàng hóa Mỹ – Trung","https://www.census.gov/foreign-trade/balance/c5700.html"],
    ["Bộ Nông nghiệp Mỹ · Tác động của thuế trả đũa","https://www.ers.usda.gov/sites/default/files/_laserfiche/publications/102980/ERR-304.pdf#page=23"],
    ["Bộ Thương mại Mỹ · Kiểm soát xuất khẩu bán dẫn năm 2022","https://www.bis.gov/press-release/commerce-implements-new-export-controls-advanced-computing-semiconductor-manufacturing-items-peoples"],
    ["Bộ Ngoại giao Mỹ · Tuyên bố Sunnylands năm 2023","https://2021-2025.state.gov/sunnylands-statement-on-enhancing-cooperation-to-address-the-climate-crisis/"],
    ["IEA · Đất hiếm và rủi ro chuỗi cung ứng","https://www.iea.org/reports/rare-earth-elements/executive-summary"],
    ["Nhà Trắng · Các cuộc gặp tháng 5 và tháng 9/2026","https://www.whitehouse.gov/fact-sheets/2026/09/fact-sheet-president-donald-j-trump-advances-a-fair-and-reciprocal-relationship-with-china-while-hosting-historic-state-visit/"],
    ["Bộ Ngoại giao Trung Quốc · Cuộc gặp Thâm Quyến tháng 11/2026","https://www.mfa.gov.cn/eng./xw/zyxw/202611/t20261119_12063139.html"],
    ["Trung Quốc – Nga · Hiệp ước láng giềng hữu nghị và hợp tác năm 2001","https://www.fmprc.gov.cn/eng/zy/gb/202405/t20240531_11367098.html"],
    ["Hội đồng châu Âu · Chính sách của EU với Trung Quốc năm 2023","https://www.consilium.europa.eu/en/press/press-releases/2023/06/30/european-council-conclusions-on-china-30-june-2023/pdf/"],
    ["Bộ Ngoại giao Nhật Bản · Tuyên bố chung Nhật – Trung năm 2008","https://www.mofa.go.jp/region/asia-paci/china/joint0805.html"],
    ["Bộ Ngoại giao Ấn Độ · Các thỏa thuận biên giới Trung – Ấn","https://www.mea.gov.in/Portal/LegalTreatiesDoc/CH05B0585.pdf#page=1"],
    ["Bộ Công Thương Việt Nam · Chuỗi cung ứng trong RCEP","https://moit.gov.vn/tin-tuc/thi-truong-nuoc-ngoai/hiep-dinh-rcep-mo-rong-thi-truong-nang-cao-gia-tri-hang-viet-trong-chuoi-cung-ung.html"],
    ["PCA · Thông cáo về phán quyết Biển Đông năm 2016","https://docs.pca-cpa.org/2016/07/PH-CN-20160712-Press-Release-No-11-English.pdf#page=1"],
    ["Bộ Ngoại giao Trung Quốc · Phản ứng với phán quyết","https://www.fmprc.gov.cn/eng/zy/gb/202405/t20240531_11367334.html"],
    ["Bộ Ngoại giao Việt Nam · Quan điểm về giải quyết tranh chấp ở Biển Đông","https://vnembassy-darussalam.mofa.gov.vn/web/guest/tin-chi-tiet/chi-tiet/nguoi-phat-ngon-bo-ngoai-giao-viet-nam-le-hai-binh-tra-loi-cau-hoi-cua-cac-phong-vien-tai-hop-bao-thuong-ky-lan-thu-9-ngay-0482016-254.html"]
  ]
};
