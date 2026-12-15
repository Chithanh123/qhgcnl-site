/* Nguồn dùng chung với chuyên đề Trung Quốc được tham chiếu theo chỉ mục. */
(() => {
 const refs = {
   nes: ["USTR · Quyết định thuế tháng 6/2018","https://ustr.gov/about-us/policy-offices/press-office/press-releases/2018/june/ustr-issues-tariffs-chinese-products"],
   nato1999: ["NATO · Các đợt mở rộng thành viên","https://nato.int/en/what-we-do/partnerships-and-cooperation/enlargement-and-article-10"],
   vnm: ["New Zealand · Sáu thành viên đầu tiên thực thi CPTPP","https://www.mfat.govt.nz/en/trade/free-trade-agreements/free-trade-agreements-in-force/cptpp/common-questions"],
   jp: ["Bộ Ngoại giao Nhật Bản · Thay đổi chính sách an ninh","https://www.mofa.go.jp/policy/other/bluebook/2015/html/chapter3/c030101.html"],
   ger: ["Hội đồng Bảo an · Dự thảo S/2022/155 và danh sách nước đồng bảo trợ, 25/2/2022","https://digitallibrary.un.org/record/3958806/files/S_2022_155-EN.pdf#page=1"],
   gdp: window.CHINA.sources[1],
   sipri: window.CHINA.sources[3],
   wtoCN: window.CHINA.sources[0],
   agri: window.CHINA.sources[7],
   bis: window.CHINA.sources[8],
   climate: window.CHINA.sources[9],
   trade: window.CHINA.sources[6],
   aiib: window.CHINA.sources[2],
   un: ["Liên Hợp Quốc · Điều 27 Hiến chương, quy tắc biểu quyết tại Hội đồng Bảo an","https://legal.un.org/repertory/art27.shtml"],
   fed: ["Fed · Vai trò quốc tế của đồng USD, 2025","https://www.federalreserve.gov/econres/notes/feds-notes/the-international-role-of-the-u-s-dollar-2025-edition-20250718.html"],
   nato: ["NATO · Phòng thủ tập thể và Điều 5","https://www.nato.int/en/what-we-do/introduction-to-nato/collective-defence-and-article-5"],
   af: ["SIGAR · Những kinh nghiệm sau 20 năm tái thiết Afghanistan, báo cáo 21-46-LL","https://www.govinfo.gov/content/pkg/GOVPUB-S-PURL-gpo159506/pdf/GOVPUB-S-PURL-gpo159506.pdf#page=4"],
   nist: ["NIST · Vai trò của doanh nghiệp trong xây dựng tiêu chuẩn, 2024","https://www.nist.gov/news-events/news/2024/07/nist-participates-white-house-summit-standards-critical-and-emerging"],
   ow: ["Womack · Quan hệ bất đối xứng","https://www.cambridge.org/core/books/abs/asymmetry-and-international-relationships/basic-structure-of-asymmetric-relationships/D037FE4336CD545EE79D9D8F71D391B7"],
   fo: ["William T. R. Fox · The Super-Powers (1944, thông tin thư mục)","https://books.google.com/books/about/The_Super_Powers_The_United_States_Brita.html?id=jyaAAQAACAAJ"],
   bnd: ["Barnett và Duvall · Bốn dạng quyền lực","https://www.cambridge.org/core/journals/international-organization/article/power-in-international-politics/F5F3C74D30A12A5C4CC9B4EFEA152967"],
   asia: ["Nhà Trắng · Chính sách tái cân bằng tại châu Á","https://obamawhitehouse.archives.gov/sites/default/files/docs/asia_pacific_rebalance_factsheet_20130412.pdf#page=1"],
   dollar: ["IMF · COFER quý IV/2025, công bố 27/3/2026","https://data.imf.org/news/imf%20data%20brief%20march%2027"],
   pew: ["Pew Research Center · Hình ảnh nước Mỹ, 2024","https://www.pewresearch.org/wp-content/uploads/sites/20/2024/06/gap_2024.06.11_us-image-2024_report.pdf#page=8"],
   edu: ["IIE · Open Doors 2024","https://www.iie.org/news/us-hosts-more-than-1-1-million-intl-students-at-higher-education-institutions-all-time-high/"],
   no: ["Liên Hợp Quốc · Thông báo về việc Mỹ rút khỏi Thỏa thuận Paris có hiệu lực ngày 27/1/2026","https://treaties.un.org/doc/Publication/CN/2025/CN.71.2025-Eng.pdf"],
   tp: ["USTR · Ký TPP năm 2016","https://ustr.gov/about-us/policy-offices/press-office/press-releases/2016/February/TPP-Ministers-Statement"],
   stv: ["Nhà Trắng · Rút khỏi TPP năm 2017","https://trumpwhitehouse.archives.gov/presidential-actions/presidential-memorandum-regarding-withdrawal-united-states-trans-pacific-partnership-negotiations-agreement/"],
   tar: ["USTR · Đợt thuế có hiệu lực ngày 6/7/2018","https://ustr.gov/about-us/policy-offices/press-office/press-releases/2018/july/ustr-releases-product-exclusion"],
   nexus: ["Farrell và Newman · Quyền lực trong mạng lưới","https://mitpress.mit.edu/new-research-published-in-international-security-illuminates-how-economic-interdependence-is-weaponized-in-the-globalized-economy/"],
   fee: ["Fearon · Mặc cả và chiến tranh","https://www.cambridge.org/core/journals/international-organization/article/abs/rationalist-explanations-for-war/E3B716A4034C11ECF8CE8732BC2F80DD"],
   india: ["Nhà Trắng · Tuyên bố chung về Đối tác chiến lược toàn diện toàn cầu Mỹ – Ấn Độ, 25/2/2020","https://trumpwhitehouse.archives.gov/briefings-statements/joint-statement-vision-principles-united-states-india-comprehensive-global-strategic-partnership/"],
   ukr: ["HĐBA · Biên bản phiên họp 25/2/2022","https://digitallibrary.un.org/record/3963720/files/S_PV.8979-EN.pdf#page=6"],
   gar: ["Trung tâm Thông tin Liên Hợp Quốc · Kết quả bỏ phiếu tại Đại hội đồng về Ukraine ngày 2/3/2022","https://unric.org/en/general-assembly-deplores-russias-attack-on-ukraine/"],
   london: ["G20 · Tuyên bố London, 2/4/2009","https://www.imf.org/external/np/sec/pr/2009/pdf/g20_040209.pdf#page=1"],
   wto: ["WTO · Báo cáo về Cơ quan Phúc thẩm, 2019","https://www.wto.org/english/res_e/booksp_e/anrep_e/anrep20_chap2_e.pdf#page=8"],
   dataUs: ["UNData · Hồ sơ Hoa Kỳ","https://data.un.org/legacy/en/iso/us.html"],
   energy: ["EIA · Sản xuất năng lượng tại Mỹ năm 2024","https://www.eia.gov/TODAYINENERGY/detail.php?id=65445"],
   ga2017: ["Nhà Trắng · Chiến lược an ninh quốc gia năm 2017","https://trumpwhitehouse.archives.gov/wp-content/uploads/2017/12/NSS-Final-12-18-2017-0905.pdf"],
   swi: ["SWIFT · Chức năng truyền thông điệp tài chính","https://www.swift.com/ru/node/310155"],
   afg: ["SIGAR · Vì sao chính quyền Afghanistan sụp đổ, báo cáo 23-05-IP","https://www.govinfo.gov/content/pkg/GOVPUB-S-PURL-gpo220710/pdf/GOVPUB-S-PURL-gpo220710.pdf#page=12"]
 };
 window.USA = {
   refs, sources: Object.values(refs), gdp: window.CHINA.gdp,
  "title": "Sức mạnh và quyền lực Mỹ",
  "intro": "Vì sao Mỹ có thể khiến ngân hàng nước ngoài thay đổi cách kinh doanh, nhưng lại gặp khó khăn khi xây dựng một chính quyền bền vững ở Afghanistan?",
  "base": "Năm 2024, Mỹ có khoảng 345 triệu dân. Năm 2025, sản lượng dầu thô đạt bình quân 13,6 triệu thùng mỗi ngày. Thị trường lớn, hai bờ biển giáp Đại Tây Dương và Thái Bình Dương cùng nguồn cung năng lượng dồi dào giúp Mỹ có nhiều lựa chọn đối ngoại. Tại Bretton Woods năm 1944, Mỹ cùng các nước khác đặt nền móng cho IMF và Ngân hàng Thế giới. Để đánh giá quyền lực của Mỹ ngày nay, cần chỉ ra chủ thể nào thay đổi quyết định, vì sao và trong điều kiện nào.",
  "channels": [
    [
      "Chính trị",
      "Một lá phiếu có thể chặn điều gì?",
      "Mỹ là một trong năm thành viên thường trực Hội đồng Bảo an Liên Hợp Quốc. Với dự thảo về vấn đề thực chất, một phiếu chống của Mỹ có thể ngăn thông qua ngay cả khi dự thảo đã đủ chín phiếu thuận. Khả năng này ảnh hưởng đến cách các bên thương lượng và sửa văn bản trước khi bỏ phiếu. Ngày 8/12/2023, dù có 13 phiếu thuận, dự thảo về ngừng bắn nhân đạo tại Gaza bị Mỹ phủ quyết.",
      "Muốn thông qua dự thảo của mình, Washington vẫn cần đủ phiếu thuận và tránh phủ quyết của bốn thành viên thường trực còn lại. Quy tắc phủ quyết không áp dụng với thủ tục.",
      ["un", "ukr"]
    ],
    [
      "Kinh tế",
      "Đồng USD cho Mỹ lợi thế gì?",
      "GDP Mỹ đạt 30,77 nghìn tỷ USD năm 2025. Thị trường tài chính sâu và khả năng mua bán tài sản bằng USD với khối lượng lớn giúp đồng tiền này giữ vai trò trung tâm. Theo bản tin IMF ngày 27/3/2026, USD chiếm 56,77% dự trữ ngoại hối toàn cầu quý IV/2025. Khi tiếp cận hệ thống tài chính Mỹ là điều quan trọng, các ngân hàng có động cơ tuân thủ hạn chế của Washington. Theo công bố tháng 2/2026 của Mỹ, năm 2025 nước này xuất khẩu 2.197,5 tỷ USD hàng hóa và 1.234,9 tỷ USD dịch vụ ra thế giới.",
      "Tỷ trọng dự trữ khác tỷ trọng thanh toán. SWIFT truyền thông điệp tài chính giữa các tổ chức. Việc chuyển tiền và quyết toán diễn ra qua các ngân hàng và hệ thống thanh toán. Khả năng gây sức ép phụ thuộc vào thẩm quyền pháp lý và lựa chọn thay thế.",
      ["gdp", "dollar", "fed", "swi"]
    ],
    [
      "An ninh",
      "Từ ngân sách đến cam kết đồng minh",
      "SIPRI ước tính Mỹ chi 954 tỷ USD cho quân sự năm 2025, khoảng 33% tổng chi toàn cầu. Trong NATO, năng lực của Mỹ kết hợp với cơ chế tham vấn và cam kết phòng thủ tập thể giúp các đồng minh tin tưởng hơn vào khả năng phối hợp khi gặp khủng hoảng.",
      "Mỗi đồng minh tự xác định hành động cần thiết theo Điều 5. Afghanistan cho thấy khả năng huy động nguồn lực lớn và khả năng duy trì một trật tự chính trị được địa phương chấp nhận là hai vấn đề khác nhau.",
      ["sipri", "nato", "af"]
    ],
    [
      "Giá trị",
      "Khi nào một mô hình có sức hút?",
      "Mỹ đứng đầu Chỉ số sức mạnh mềm toàn cầu năm 2025 của Brand Finance. Nếu chỉ xét sức hút của mô hình dân chủ, bức tranh có phần khác. Khảo sát năm 2024 của Pew tại 34 nước ghi nhận trung vị 21% coi nền dân chủ Mỹ khi ấy là tấm gương tốt, còn 40% đánh giá Mỹ từng là tấm gương tốt nhưng nay đã khác.",
      "Đây là trung vị các tỷ lệ quốc gia trong khảo sát về dân chủ. Không thể dùng nó làm tỷ lệ dân số toàn cầu ủng hộ Mỹ hoặc thước đo toàn bộ sức mạnh mềm.",
      [
        "pew"
      ]
    ],
    [
      "Công nghệ",
      "Tạo tiêu chuẩn khác gì kiểm soát xuất khẩu?",
      "Nhà nghiên cứu, doanh nghiệp và NIST tham gia xây dựng tiêu chuẩn giúp các sản phẩm tương thích. Khi nhiều đối tác tự nguyện áp dụng, một tiêu chuẩn có thể định hình thị trường. Trong khi đó, quy định của Bộ Thương mại Mỹ tháng 10/2022 buộc một số giao dịch bán dẫn liên quan đến Trung Quốc phải đáp ứng điều kiện cấp phép. Hà Lan cũng điều chỉnh việc xuất khẩu một số thiết bị sản xuất bán dẫn. Quyết định của nước thứ ba ảnh hưởng đến khả năng tìm nguồn thay thế.",
      "Quyền lực của một tiêu chuẩn dựa vào mức độ chấp nhận. Hiệu lực của kiểm soát xuất khẩu phụ thuộc vào phạm vi pháp lý, năng lực thay thế và phối hợp với các nhà cung cấp khác.",
      ["nist", "bis", "nexus"]
    ],
    [
      "Văn hóa",
      "Sức hút của trường đại học và điện ảnh",
      "Phim ảnh, âm nhạc và giáo dục giúp công chúng nước ngoài tiếp xúc lâu dài với đời sống Mỹ. Open Doors ghi nhận hơn 1,1 triệu sinh viên quốc tế tại Mỹ trong năm học 2023–2024. Những mối quan hệ nghề nghiệp sau thời gian du học có thể mở đường cho hợp tác nghiên cứu.",
      "Số người xem phim hay đi du học đo mức độ tiếp xúc. Muốn kết luận về ảnh hưởng chính trị phải có bằng chứng về thay đổi thái độ hoặc hành vi của đối tác.",
      ["edu", "pew"]
    ]
  ],
  "stages": [
    ["1991–2000","Ưu thế sau khi Liên Xô tan rã","Mỹ có khoảng cách lớn về năng lực tổng hợp với từng đối thủ riêng lẻ. Washington tận dụng ưu thế đó để thúc đẩy mở cửa thương mại, duy trì liên minh và mở rộng NATO. Hãy phân biệt vị trí đơn cực của hệ thống với mức độ đồng thuận dành cho từng chính sách Mỹ. Năm 1999, Washington đạt thỏa thuận với Bắc Kinh về tiếp cận thị trường và đàm phán gia nhập WTO, trong khi chiến dịch tại Kosovo vấp phải phản ứng từ Nga. Ngày 5/12/1994, Ukraine, Nga, Mỹ và Anh ký Giác thư Budapest về các bảo đảm an ninh gắn với việc Ukraine gia nhập Hiệp ước Không phổ biến vũ khí hạt nhân với tư cách quốc gia không có vũ khí hạt nhân."],
    ["2001–2008","Chống khủng bố và hội nhập kinh tế","Sau ngày 11/9/2001, Mỹ dành nhiều nguồn lực cho Afghanistan rồi Iraq. Cùng thời gian đó, Trung Quốc gia nhập WTO và mở rộng sản xuất, thương mại. Chi phí can dự của Mỹ tăng trong khi năng lực kinh tế tương đối của Trung Quốc cải thiện. Khủng hoảng tài chính năm 2008 làm lộ rõ sự tuỳ thuộc lẫn nhau giữa các nền kinh tế."],
    ["Từ 2008","Ưu thế còn lớn, cạnh tranh tăng","Khủng hoảng tài chính và chiến tranh Nga – Gruzia đánh dấu bước chuyển năm 2008. Khi phần dư sức mạnh thu hẹp, Mỹ phải lựa chọn ưu tiên và tính nhiều hơn đến phản ứng của các đối tác. Chính quyền Obama tái cân bằng sang châu Á. Mỹ ký TPP năm 2016 rồi rút năm 2017. Chiến lược an ninh quốc gia 2017 nhấn mạnh cạnh tranh nước lớn. Thuế quan năm 2018 và kiểm soát xuất khẩu năm 2022 đi cùng những nỗ lực hợp tác có chọn lọc như Tuyên bố Sunnylands về khí hậu năm 2023. Cuộc gặp Woodside năm 2023 và Busan năm 2025 cho thấy nhu cầu kiểm soát bất đồng vẫn còn. Tuyên bố chung Mỹ – Trung Quốc về khí hậu năm 2014 và việc cùng nộp văn kiện tham gia Thỏa thuận Paris năm 2016 cho thấy khả năng phối hợp trong một lĩnh vực cụ thể."]
  ],
  "cases": [
    {"title":"Mỹ còn là siêu cường khi khoảng cách GDP thu hẹp?","text":"Từ năm 2000 đến 2025, GDP danh nghĩa của Mỹ tăng từ 10,25 lên 30,77 nghìn tỷ USD. Tỷ lệ GDP Mỹ so với Trung Quốc lại giảm từ gần 8,4 lần xuống 1,58 lần. Mỹ vẫn kết hợp được sức mạnh tài chính, công nghệ và mạng lưới liên minh để duy trì ảnh hưởng toàn cầu dù lợi thế kinh tế tương đối thu hẹp. Khi bàn về bá quyền, cần xem nước đó có thể định hình và duy trì một trật tự đến đâu, với mức chấp nhận nào của các nước khác.","question":"Vì sao GDP lớn nhất chưa đủ để khẳng định vị thế bá quyền?","answer":"Đồng USD cho thấy một trật tự tài chính có thể tự củng cố khi nhiều chủ thể cùng hưởng lợi từ tính thanh khoản. Nhưng ngay cả Mỹ cũng cần lá phiếu của đối tác ở Hội đồng Bảo an. Khi so sánh, phải nói rõ dùng GDP danh nghĩa theo tỷ giá thị trường hay GDP theo sức mua tương đương."},
    {"title":"Vì sao Mỹ gặp giới hạn ở Afghanistan?","text":"Năm 2001, chính quyền Taliban ở Afghanistan sụp đổ sau khi Mỹ và các đối tác tiến hành hoạt động quân sự tại nước này. Tháng 8/2021, khi Mỹ đang rút quân, chính quyền tại Kabul sụp đổ và Taliban trở lại nắm quyền.","question":"Sự kiện này có bác bỏ vị thế siêu cường của Mỹ?","answer":"Kết quả phụ thuộc vào mục tiêu. Thay đổi chính quyền trong thời gian ngắn khác với xây dựng thể chế tự vận hành lâu dài. SIGAR chỉ ra các vấn đề về tính bền vững, hiểu biết bối cảnh địa phương và khả năng tự chủ của thể chế Afghanistan. Một thất bại chính sách chưa đủ để kết luận về toàn bộ vị thế Mỹ."},
    {"title":"Mở rộng ảnh hưởng khiến Mỹ bị động hơn ở điểm nào?","text":"Mạng lưới đồng minh, thương mại và thể chế giúp Mỹ gây ảnh hưởng ở nhiều nơi. Mỗi quan hệ cũng tạo lợi ích cần bảo vệ và cam kết phải cân nhắc khi đối tác đổi chính sách. Đây là nghịch lý bá quyền.","question":"Làm sao phân biệt bị động với phụ thuộc?","answer":"Xác định biến cố nào buộc Washington phản ứng, sau đó xét chi phí nếu thay đổi quan hệ. Ví dụ, thuế đáp trả của Trung Quốc khiến Mỹ phải tính lại chính sách với nông dân. Khó tìm thị trường khác cho đậu tương cho thấy mức độ phụ thuộc. USDA ước tính thuế đáp trả từ các đối tác thương mại trong giai đoạn từ giữa năm 2018 đến hết năm 2019 khiến xuất khẩu đậu tương Mỹ thiệt hại khoảng 9,4 tỷ USD mỗi năm."},
    {"title":"Mỹ có thể duy trì cam kết qua các đời tổng thống?","text":"Mỹ ký TPP năm 2016 rồi rút năm 2017. Lần rút thứ hai của Mỹ khỏi Thỏa thuận Paris có hiệu lực ngày 27/1/2026.","question":"Đối tác rút ra điều gì khi đàm phán với Washington?","answer":"Thay đổi liên minh cầm quyền và ưu tiên trong nước có thể đảo chiều chính sách. Các đối tác có lý do để xem xét độ bền của cam kết và chuẩn bị phương án khác. Sau khi Mỹ rút khỏi TPP, 11 nước còn lại ký CPTPP ngày 8/3/2018. Hiệp định có hiệu lực với sáu nước đầu tiên ngày 30/12/2018 và với Việt Nam ngày 14/1/2019."},
    {"title":"Mỹ mạnh hơn mà vẫn phải điều chỉnh trước Trung Quốc?","text":"Ngày 2/4/2018, Trung Quốc áp thuế bổ sung với 128 dòng hàng để đáp lại biện pháp của Mỹ theo Điều 232 về thép và nhôm. Trong tiến trình riêng theo Điều 301, Mỹ công bố quyết định tháng 6 và từ ngày 6/7 áp thêm thuế 25% lên 818 dòng hàng trị giá khoảng 34 tỷ USD. Đợt tiếp theo ngày 23/8 áp dụng với khoảng 16 tỷ USD hàng hóa. Đây là giá trị hàng thuộc diện áp thuế.","question":"Ai là bên bị động?","answer":"Phải xác định thời điểm và lĩnh vực. Mỹ lựa chọn thời điểm của đợt thuế này. Bắc Kinh phản ứng nhưng có quyền chọn mặt hàng và đã áp thêm thuế 25% lên đậu tương Mỹ. Sau đó Washington phải tính thiệt hại của nông dân trong nước. Vai trò chủ động có thể đổi theo từng vòng."},
    {"title":"Mỹ – Trung Quốc và quản trị khí hậu","text":"Ngày 12/11/2014 tại Bắc Kinh, Mỹ và Trung Quốc công bố Tuyên bố chung về biến đổi khí hậu. Mỹ đặt mục tiêu giảm phát thải khí nhà kính toàn nền kinh tế từ 26% đến 28% vào năm 2025 so với 2005. Trung Quốc đặt mục tiêu đạt đỉnh phát thải CO₂ vào khoảng năm 2030, phấn đấu sớm hơn, và đưa tỷ trọng năng lượng phi hóa thạch trong tiêu thụ năng lượng sơ cấp lên khoảng 20% vào năm 2030.","question":"Hai nước góp phần thế nào vào kết quả của Hội nghị Paris?","answer":"Đây là các mục tiêu công bố khi đó. Bằng cách cùng nêu phần việc của mình, hai bên giúp các nước khác dự liệu mức đóng góp của hai nền kinh tế lớn, giảm tâm lý chờ nhau hành động và tạo thuận lợi cho đàm phán tại Paris năm 2015. Đó là một biểu hiện của vai trò đồng quản trị vấn đề toàn cầu. Ngày 3/9/2016, hai nước cùng nộp văn kiện tham gia Thỏa thuận Paris. Đây là bước cụ thể để thỏa thuận sớm đạt ngưỡng có hiệu lực, với ít nhất 55 bên chiếm ít nhất 55% tổng phát thải khí nhà kính toàn cầu. Việc Mỹ rút khỏi Thỏa thuận Paris có hiệu lực ngày 27/1/2026. Sự thay đổi này cho thấy giới hạn của phối hợp quốc tế khi ưu tiên trong nước thay đổi."},
    {"title":"Cam kết tại Budapest năm 1994","text":"Ngày 5/12/1994, Ukraine, Nga, Mỹ và Anh ký Giác thư Budapest về các bảo đảm an ninh gắn với việc Ukraine gia nhập Hiệp ước Không phổ biến vũ khí hạt nhân với tư cách quốc gia không có vũ khí hạt nhân.","question":"Giác thư quy định gì khi phát sinh vấn đề về các cam kết?","answer":"Nga, Mỹ và Anh tái khẳng định tôn trọng độc lập, chủ quyền và biên giới hiện có của Ukraine. Điểm 6 quy định tham vấn khi xuất hiện tình huống đặt ra vấn đề về các cam kết. Giác thư không đặt ra nghĩa vụ phòng thủ tập thể như Điều 5 Hiệp ước Bắc Đại Tây Dương. Ngày 5/3/2014 tại Paris, đại diện Mỹ, Anh và Ukraine họp tham vấn về Giác thư Budapest. Theo thông cáo của ba bên, Nga được mời nhưng không tham dự."}
  ],
  "media": [
    ["img", "white-house.jpg", "Nhà Trắng · Chính sách thay đổi thế nào khi chính quyền thay đổi?"],
    ["vid", "nine11_dw", "Bước ngoặt an ninh sau ngày 11/9/2001"],
    ["vid", "crisis2008", "Từ khủng hoảng ở Mỹ đến phản ứng của G20"],
    ["img", "india-us-modi-obama.jpg", "Quan hệ Mỹ – Ấn Độ dưới thời Barack Obama và Narendra Modi"],
    ["vid", "usip_ip", "Mỹ và khu vực Ấn Độ Dương – Thái Bình Dương"],
    ["vid", "cop28", "Hợp tác khí hậu trong bối cảnh cạnh tranh"]
  ],
  "baseRefs": [
    "Q.1.4",
    "Q.1.5",
    "Q.1.6",
    "U.dataUs",
    "Q.1.2",
    "woods"
  ],
  "stats": [
    ["30,77", "nghìn tỷ USD", "GDP danh nghĩa · 2025"],
    ["954", "tỷ USD", "Chi quân sự · 2025"],
    ["56,77%", "Tỷ trọng USD", "Dự trữ ngoại hối · Quý IV/2025"],
    ["21%", "Hình mẫu dân chủ", "Trung vị 34 nước · 2024"]
  ],
  "statRefs": ["U.gdp", "sip", "U.dollar", "U.pew"],
  "statNote": "Chỉ báo cuối phản ánh đánh giá về nền dân chủ Mỹ trong khảo sát của Pew. Mỗi nước được tính là một quan sát.",
  "channelRefs": [
    ["U.un","U.ukr","aos","council23"],
    ["U.gdp","U.dollar","U.fed","U.swi","usgoods"],
    ["U.sipri","U.nato","U.af","D.alliance.0","U.afg"],
    ["U.pew","Q.1.7","soft"],
    ["U.nist","U.bis","U.nexus","Q.5.5"],
    ["U.edu","U.pew","U.edu"]
  ],
  "stageRefs": [
    ["U.nato1999","p98","koso","rnat","U.gdp","bud"],
    ["U.nato","U.wtoCN","U.af","iraq","U.gdp","fin08"],
    ["Q.4.1","fin08","U.asia","U.tp","U.stv","U.ga2017","U.tar","U.bis","U.climate","Q.8.6","Q.8.7","cl14","clcn","cl16"]
  ],
  "caseRefs": [
    ["U.gdp","U.fed","U.nato","U.un","Q.4.8"],
    ["U.af","U.afg"],
    ["usagr","U.agri","U.nato"],
    ["U.tp","U.stv","U.no","U.vnm","cptpp","cptppVN","withdraw"],
    ["U.trade","U.nes","U.tar","Q.7.6","Q.7.7","Q.7.8","Q.7.10","Q.7.11","Q.7.13"],
    ["cl14","clcn","cl16","Q.10.2","withdraw"],
    ["bud","bud2","D.alliance.0"]
  ],
  "appRefs": [
    ["Q.1.4","Q.1.5","woods","soft"],
    ["euTrade","D.alliance.0","gdpr","gdprScope","dualNato","regional","U.un","council23"],
    ["Q.3.9","Q.3.10","cptpp","cptppVN","U.stv"],
    ["Q.4.8","sipDetail","F.ru-eu"],
    ["Q.5.5","chips","gvc","U.nes"],
    ["Q.6.4","phase1","bud","bud2","cl14","quadAu"],
    ["Q.7.11","usagr","soy","mfp","soybeanStudy"],
    ["Q.8.6","Q.8.7","busUS","busCN","airbus","boeing","aircraft","Q.9.6"],
    ["p98","D.alliance.1","D.alliance.3","cl14","clcn","cl16","aus3","quadAu"],
    ["Q.10.6","g20lon","bud","cl14","imfQuota","tri3","tri22","ga18"]
  ]
};
})();
