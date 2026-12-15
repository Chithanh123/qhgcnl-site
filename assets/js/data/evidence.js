// Hàng hóa theo năm dương lịch, triệu USD theo giá hiện hành. Mỗi dòng gồm năm, xuất và nhập của bên báo cáo.
window.PAIR_FACTS = {
  "us-cn": {
    "name": "Trung Quốc",
    "note": "Thuế quan có thể làm thay đổi dòng hàng. Năm 2024, Mỹ còn nhập 440,32 tỷ USD hàng hóa từ Trung Quốc.",
    "rows": [
      [2000, 16185.2, 100018.2],
      [2007, 62936.9, 321442.9],
      [2025, 105977.8, 308651.9]
    ],
    "ref": ["U.S. Census Bureau · Thương mại hàng hóa giữa Mỹ và Trung Quốc (triệu USD)", "https://www.census.gov/foreign-trade/balance/c5700.html"],
    "reporter": "Mỹ",
    "extra": {
      "year": "2018–2019",
      "value": "9,4 tỷ USD",
      "label": "Tổn thất xuất khẩu đậu tương Mỹ ước tính theo năm",
      "note": "USDA ước tính thiệt hại với toàn bộ nông sản Mỹ là 13,2 tỷ USD mỗi năm do thuế đáp trả từ giữa năm 2018 đến hết năm 2019. Đây là ước tính cho tất cả đối tác áp thuế, gồm cả Trung Quốc.",
      "ref": ["USDA · Thiệt hại do thuế đáp trả từ giữa 2018 đến hết 2019", "https://ers.usda.gov/sites/default/files/_laserfiche/publications/102980/ERR-304.pdf?v=13480#page=3"]
    }
  },
  "us-eu": {
    "name": "EU",
    "note": "Mỹ mua từ EU nhiều hàng hóa hơn chiều ngược lại. Dịch vụ được thống kê riêng.",
    "rows": [
      [2000, 168181.1, 226900.8],
      [2007, 244165.9, 354409.3],
      [2025, 412548.3, 632896.5]
    ],
    "ref": ["U.S. Census Bureau · Thương mại hàng hóa giữa Mỹ và EU (triệu USD)", "https://www.census.gov/foreign-trade/balance/c0003.html"],
    "goods": {
      "year": 2025,
      "total": "354,4",
      "reverse": "554,0",
      "shares": [
        ["Thuốc và dược phẩm", 17],
        ["Dầu mỏ, sản phẩm dầu và vật liệu liên quan", 11.2],
        ["Máy móc, thiết bị phát điện", 9.4],
        ["Khí tự nhiên và khí chế tạo", 7.9],
        ["Thiết bị vận tải khác", 6.6]
      ],
      "ref": ["Eurostat · Thương mại hàng hóa với Hoa Kỳ năm 2025, công bố ngày 26/2/2026", "https://ec.europa.eu/eurostat/en/web/products-eurostat-news/w/ddn-20260226-1"]
    },
    "reporter": "Mỹ"
  },
  "us-jp": {
    "name": "Nhật Bản",
    "note": "Quan hệ đồng minh vẫn đi cùng chênh lệch cán cân hàng hóa.",
    "rows": [
      [2000, 64924.4, 146479.4],
      [2007, 61159.6, 145463.3],
      [2025, 81393.9, 145842]
    ],
    "ref": ["U.S. Census Bureau · Thương mại hàng hóa giữa Mỹ và Nhật Bản (triệu USD)", "https://www.census.gov/foreign-trade/balance/c5880.html"],
    "reporter": "Mỹ"
  },
  "us-ru": {
    "name": "Nga",
    "note": "Năm 2021, trước khi xung đột Nga – Ukraine leo thang, Mỹ nhập 29,64 tỷ USD hàng hóa từ Nga.",
    "rows": [
      [2000, 2092.5, 7658.5],
      [2007, 7283.3, 19314.2],
      [2025, 582.7, 3776.8]
    ],
    "ref": ["U.S. Census Bureau · Thương mại hàng hóa giữa Mỹ và Nga (triệu USD)", "https://www.census.gov/foreign-trade/balance/c4621.html"],
    "reporter": "Mỹ"
  },
  "us-in": {
    "name": "Ấn Độ",
    "note": "Hai nước có lợi ích thương mại đáng kể dù Ấn Độ vẫn theo đuổi tự chủ chiến lược.",
    "rows": [
      [2000, 3667.3, 10686.6],
      [2007, 14968.8, 24073.3],
      [2025, 45354.3, 103776.3]
    ],
    "ref": ["U.S. Census Bureau · Thương mại hàng hóa giữa Mỹ và Ấn Độ (triệu USD)", "https://www.census.gov/foreign-trade/balance/c5330.html"],
    "reporter": "Mỹ"
  },
  "cn-ru": {
    "year": "2024",
    "value": "244,8 tỷ USD",
    "label": "Thương mại hai chiều",
    "note": "Trung Quốc là đối tác thương mại lớn nhất của Nga trong 15 năm liên tiếp. Vị trí này giúp giải thích tầm quan trọng của thị trường Trung Quốc đối với Nga.",
    "ref": ["Tân Hoa xã qua Cổng thông tin Chính phủ Trung Quốc · 2/9/2025", "https://english.www.gov.cn/news/202509/02/content_WS68b6f65ec6d0868f4e8f5464.html"],
    "rows": [
      [2000, 2233.350097, 5769.89236],
      [2007, 28529.895037, 19688.578673],
      [2025, 103457.523832, 124005.929237]
    ],
    "rowRefs": [
      ["UN Comtrade · Trung Quốc báo cáo năm 2000, đối tác mã 643 · X xuất, M nhập (USD, JSON)", "https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2000&reporterCode=156&partnerCode=643&cmdCode=TOTAL&flowCode=X%2CM"],
      ["UN Comtrade · Trung Quốc báo cáo năm 2007, đối tác mã 643 · X xuất, M nhập (USD, JSON)", "https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2007&reporterCode=156&partnerCode=643&cmdCode=TOTAL&flowCode=X%2CM"],
      ["UN Comtrade · Trung Quốc báo cáo năm 2025, đối tác mã 643 · X xuất, M nhập (USD, JSON)", "https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2025&reporterCode=156&partnerCode=643&cmdCode=TOTAL&flowCode=X%2CM"]
    ],
    "reporter": "Trung Quốc",
    "name": "Nga"
  },
  "cn-eu": {
    "year": "2025",
    "value": "559,4 tỷ EUR",
    "label": "EU nhập hàng hóa từ Trung Quốc",
    "note": "EU xuất sang Trung Quốc 199,6 tỷ EUR, trong đó máy móc chiếm 45,3 tỷ EUR. EU nhập siêu 359,8 tỷ EUR. Riêng thiết bị điện, thiết bị nghe nhìn cùng các bộ phận liên quan chiếm 164,9 tỷ EUR, tương đương 29,5% giá trị hàng EU nhập từ Trung Quốc. Máy móc cơ khí chiếm 106,5 tỷ EUR (19%).",
    "ref": ["Eurostat · Cơ cấu thương mại hàng hóa EU – Trung Quốc năm 2025", "https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20260410-2"],
    "rows": [
      [2000, 23779.286441, 68662.875063],
      [2007, 98581.460553, 320892.616507],
      [2025, 220225.167167861, 630007.55488502]
    ],
    "rowRefs": [
      ["UN Comtrade · EU báo cáo năm 2000, đối tác mã 156 · X xuất, M nhập (USD, JSON)", "https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2000&reporterCode=97&partnerCode=156%2C356%2C699%2C392%2C643&cmdCode=TOTAL&flowCode=X%2CM"],
      ["UN Comtrade · EU báo cáo năm 2007, đối tác mã 156 · X xuất, M nhập (USD, JSON)", "https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2007&reporterCode=97&partnerCode=156%2C356%2C699%2C392%2C643&cmdCode=TOTAL&flowCode=X%2CM"],
      ["UN Comtrade · EU báo cáo năm 2025, đối tác mã 156 · X xuất, M nhập (USD, JSON)", "https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2025&reporterCode=97&partnerCode=156%2C356%2C699%2C392%2C643&cmdCode=TOTAL&flowCode=X%2CM"]
    ],
    "reporter": "EU",
    "name": "Trung Quốc"
  },
  "cn-jp": {
    "year": "2024",
    "value": "25,30 nghìn tỷ yên",
    "label": "Nhật Bản nhập hàng hóa từ Trung Quốc",
    "note": "Trung Quốc chiếm khoảng 23% giá trị hàng nhập khẩu của Nhật. Ở chiều ngược lại, Nhật xuất sang Trung Quốc 18,86 nghìn tỷ yên. Hai nền kinh tế vẫn gắn bó dù có tranh chấp trên biển.",
    "ref": ["Bộ Ngoại giao Nhật Bản · Thống kê thương mại, mục 2-1", "https://www.mofa.go.jp/mofaj/files/000240495.pdf#page=11"],
    "rows": [
      [2000, 30382.095707, 55106.750252],
      [2007, 109270.655883, 127922.365758],
      [2025, 125574.561904825, 178244.99240458]
    ],
    "rowRefs": [
      ["UN Comtrade · Nhật Bản báo cáo năm 2000, đối tác mã 156 · X xuất, M nhập (USD, JSON)", "https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2000&reporterCode=392&partnerCode=156%2C643&cmdCode=TOTAL&flowCode=X%2CM"],
      ["UN Comtrade · Nhật Bản báo cáo năm 2007, đối tác mã 156 · X xuất, M nhập (USD, JSON)", "https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2007&reporterCode=392&partnerCode=156%2C643&cmdCode=TOTAL&flowCode=X%2CM"],
      ["UN Comtrade · Nhật Bản báo cáo năm 2025, đối tác mã 156 · X xuất, M nhập (USD, JSON)", "https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2025&reporterCode=392&partnerCode=156%2C643&cmdCode=TOTAL&flowCode=X%2CM"]
    ],
    "reporter": "Nhật Bản",
    "name": "Trung Quốc"
  },
  "cn-in": {
    "year": "Tài khóa 2024–2025",
    "value": "113,46 tỷ USD",
    "label": "Ấn Độ nhập hàng hóa từ Trung Quốc",
    "note": "Ấn Độ xuất sang Trung Quốc 14,25 tỷ USD hàng hóa. Chênh lệch 99,21 tỷ USD cho thấy bất đồng biên giới đi cùng quan hệ thương mại rất bất cân xứng.",
    "ref": ["Bộ Ngoại giao Ấn Độ · Thương mại hàng hóa với BRICS, phụ lục I", "https://www.mea.gov.in/Images/CPV/3655-LS-13-03-2026.pdf#page=1"],
    "rows": [
      [2000, 734.887748, 1477.58001],
      [2007, 9491.978178, 24575.771746],
      [2025, 18085.971449001998, 149494.920196202]
    ],
    "rowRefs": [
      ["UN Comtrade · Ấn Độ báo cáo năm 2000, đối tác mã 156 · X xuất, M nhập (USD, JSON)", "https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2000&reporterCode=699&partnerCode=156%2C643%2C392&cmdCode=TOTAL&flowCode=X%2CM"],
      ["UN Comtrade · Ấn Độ báo cáo năm 2007, đối tác mã 156 · X xuất, M nhập (USD, JSON)", "https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2007&reporterCode=699&partnerCode=156%2C643%2C392&cmdCode=TOTAL&flowCode=X%2CM"],
      ["UN Comtrade · Ấn Độ báo cáo năm 2025, đối tác mã 156 · X xuất, M nhập (USD, JSON)", "https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2025&reporterCode=699&partnerCode=156%2C643%2C392&cmdCode=TOTAL&flowCode=X%2CM"]
    ],
    "reporter": "Ấn Độ",
    "name": "Trung Quốc"
  },
  "ru-eu": {
    "year": "2021–2025",
    "value": "45% xuống 12%",
    "label": "Tỷ trọng của Nga trong tổng lượng khí đốt EU nhập khẩu",
    "note": "Lượng khí đốt EU nhập từ Nga giảm từ 152 xuống 36 tỷ m³. Việc tìm nguồn thay thế đã làm thay đổi một trong những ràng buộc kinh tế lớn giữa hai bên.",
    "ref": ["Ủy ban châu Âu · An ninh nguồn cung khí đốt, mục Phasing out Russian gas imports", "https://energy.ec.europa.eu/topics/energy-security/security-gas-supply_en"],
    "rows": [
      [2000, 20905.610304, 58676.070355],
      [2007, 122421.535285, 201510.232288],
      [2025, 33924.014403409, 30743.82924541]
    ],
    "rowRefs": [
      ["UN Comtrade · EU báo cáo năm 2000, đối tác mã 643 · X xuất, M nhập (USD, JSON)", "https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2000&reporterCode=97&partnerCode=156%2C356%2C699%2C392%2C643&cmdCode=TOTAL&flowCode=X%2CM"],
      ["UN Comtrade · EU báo cáo năm 2007, đối tác mã 643 · X xuất, M nhập (USD, JSON)", "https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2007&reporterCode=97&partnerCode=156%2C356%2C699%2C392%2C643&cmdCode=TOTAL&flowCode=X%2CM"],
      ["UN Comtrade · EU báo cáo năm 2025, đối tác mã 643 · X xuất, M nhập (USD, JSON)", "https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2025&reporterCode=97&partnerCode=156%2C356%2C699%2C392%2C643&cmdCode=TOTAL&flowCode=X%2CM"]
    ],
    "reporter": "EU",
    "name": "Nga"
  },
  "ru-jp": {
    "year": "2024",
    "value": "8,6%",
    "label": "Tỷ trọng Nga trong lượng khí tự nhiên hóa lỏng Nhật Bản nhập khẩu",
    "note": "Nhật Bản nhập tổng cộng khoảng 65,89 triệu tấn khí tự nhiên hóa lỏng từ các nhà cung cấp. Dù tham gia trừng phạt Nga, Nhật vẫn mua một phần khí đốt từ nước này.",
    "ref": ["Cơ quan Tài nguyên và Năng lượng Nhật Bản · Năng lượng Nhật Bản 2025, tr. 4", "https://www.enecho.meti.go.jp/about/pamphlet/pdf/energy_in_japan2025.pdf#page=4"],
    "rows": [
      [2000, 569.742903, 4579.964339],
      [2007, 10769.76059, 10562.819369],
      [2025, 2457.134458174, 5529.568938611]
    ],
    "rowRefs": [
      ["UN Comtrade · Nhật Bản báo cáo năm 2000, đối tác mã 643 · X xuất, M nhập (USD, JSON)", "https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2000&reporterCode=392&partnerCode=156%2C643&cmdCode=TOTAL&flowCode=X%2CM"],
      ["UN Comtrade · Nhật Bản báo cáo năm 2007, đối tác mã 643 · X xuất, M nhập (USD, JSON)", "https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2007&reporterCode=392&partnerCode=156%2C643&cmdCode=TOTAL&flowCode=X%2CM"],
      ["UN Comtrade · Nhật Bản báo cáo năm 2025, đối tác mã 643 · X xuất, M nhập (USD, JSON)", "https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2025&reporterCode=392&partnerCode=156%2C643&cmdCode=TOTAL&flowCode=X%2CM"]
    ],
    "reporter": "Nhật Bản",
    "name": "Nga"
  },
  "ru-in": {
    "year": "Tài khóa 2024–2025",
    "value": "63,84 tỷ USD",
    "label": "Ấn Độ nhập hàng hóa từ Nga",
    "note": "Ấn Độ xuất sang Nga 4,88 tỷ USD hàng hóa. Giá trị hàng nhập từ Nga cao gấp khoảng 13 lần giá trị hàng bán sang Nga. Con số bao gồm mọi nhóm hàng, kể cả dầu.",
    "ref": ["Bộ Ngoại giao Ấn Độ · Thương mại hàng hóa với BRICS, phụ lục I", "https://www.mea.gov.in/Images/CPV/3655-LS-13-03-2026.pdf#page=1"],
    "rows": [
      [2000, 855.66113, 543.380387],
      [2007, 924.103253, 2684.488334],
      [2025, 4494.754093005, 62865.355053399006]
    ],
    "rowRefs": [
      ["UN Comtrade · Ấn Độ báo cáo năm 2000, đối tác mã 643 · X xuất, M nhập (USD, JSON)", "https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2000&reporterCode=699&partnerCode=156%2C643%2C392&cmdCode=TOTAL&flowCode=X%2CM"],
      ["UN Comtrade · Ấn Độ báo cáo năm 2007, đối tác mã 643 · X xuất, M nhập (USD, JSON)", "https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2007&reporterCode=699&partnerCode=156%2C643%2C392&cmdCode=TOTAL&flowCode=X%2CM"],
      ["UN Comtrade · Ấn Độ báo cáo năm 2025, đối tác mã 643 · X xuất, M nhập (USD, JSON)", "https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2025&reporterCode=699&partnerCode=156%2C643%2C392&cmdCode=TOTAL&flowCode=X%2CM"]
    ],
    "reporter": "Ấn Độ",
    "name": "Nga"
  },
  "jp-in": {
    "year": "27/3/2025",
    "value": "191,736 tỷ yên",
    "label": "Hạn mức Nhật Bản cho Ấn Độ vay để thực hiện 6 dự án",
    "note": "Riêng phần mở rộng hệ thống vận tải đô thị Delhi có hạn mức 79,726 tỷ yên. Các con số thể hiện cam kết cho vay. Số tiền giải ngân phụ thuộc tiến độ thực hiện.",
    "ref": ["Đại sứ quán Nhật Bản tại Ấn Độ · Công hàm về sáu dự án, 28/3/2025", "https://www.in.emb-japan.go.jp/itpr_ja/11_000001_01301.html"],
    "rows": [
      [2000, 1827.671111, 2218.822374],
      [2007, 3263.388699, 5832.826481],
      [2025, 6120.2563704429995, 22176.903023638002]
    ],
    "rowRefs": [
      ["UN Comtrade · Ấn Độ báo cáo năm 2000, đối tác mã 392 · X xuất, M nhập (USD, JSON)", "https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2000&reporterCode=699&partnerCode=156%2C643%2C392&cmdCode=TOTAL&flowCode=X%2CM"],
      ["UN Comtrade · Ấn Độ báo cáo năm 2007, đối tác mã 392 · X xuất, M nhập (USD, JSON)", "https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2007&reporterCode=699&partnerCode=156%2C643%2C392&cmdCode=TOTAL&flowCode=X%2CM"],
      ["UN Comtrade · Ấn Độ báo cáo năm 2025, đối tác mã 392 · X xuất, M nhập (USD, JSON)", "https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2025&reporterCode=699&partnerCode=156%2C643%2C392&cmdCode=TOTAL&flowCode=X%2CM"]
    ],
    "reporter": "Ấn Độ",
    "name": "Nhật Bản"
  },
  "eu-jp": {
    "year": "2025",
    "value": "65,7 tỷ EUR",
    "label": "EU xuất khẩu hàng hóa sang Nhật Bản",
    "note": "Hàng công nghiệp chiếm 93,5% giá trị thương mại hàng hóa hai chiều. EU xuất siêu 2,4 tỷ EUR về hàng hóa, dù giá trị xuất khẩu giảm 2,5% so với 2024.",
    "ref": ["Ủy ban châu Âu · Thương mại EU – Nhật Bản", "https://policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/japan_en"],
    "rows": [
      [2000, 41823.037215, 84726.052187],
      [2007, 60039.380958, 108757.259073],
      [2025, 72770.382624929, 71372.361172595]
    ],
    "rowRefs": [
      ["UN Comtrade · EU báo cáo năm 2000, đối tác mã 392 · X xuất, M nhập (USD, JSON)", "https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2000&reporterCode=97&partnerCode=156%2C356%2C699%2C392%2C643&cmdCode=TOTAL&flowCode=X%2CM"],
      ["UN Comtrade · EU báo cáo năm 2007, đối tác mã 392 · X xuất, M nhập (USD, JSON)", "https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2007&reporterCode=97&partnerCode=156%2C356%2C699%2C392%2C643&cmdCode=TOTAL&flowCode=X%2CM"],
      ["UN Comtrade · EU báo cáo năm 2025, đối tác mã 392 · X xuất, M nhập (USD, JSON)", "https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2025&reporterCode=97&partnerCode=156%2C356%2C699%2C392%2C643&cmdCode=TOTAL&flowCode=X%2CM"]
    ],
    "reporter": "EU",
    "name": "Nhật Bản"
  },
  "eu-in": {
    "year": "2025",
    "value": "118 tỷ EUR",
    "label": "Tổng thương mại hàng hóa hai chiều",
    "note": "EU bán cho Ấn Độ máy móc, thiết bị vận tải, dụng cụ quang học, y tế và hóa chất. Dịch vụ được thống kê riêng, với kim ngạch hai chiều 67 tỷ EUR năm 2024.",
    "ref": ["Ủy ban châu Âu · Thương mại EU – Ấn Độ", "https://policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/india_en"],
    "rows": [
      [2000, 12573.084408, 11818.706961],
      [2007, 40053.766332, 36590.620728],
      [2025, 54579.616691815005, 78472.14631084599]
    ],
    "rowRefs": [
      ["UN Comtrade · EU báo cáo năm 2000, đối tác mã 699 · X xuất, M nhập (USD, JSON)", "https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2000&reporterCode=97&partnerCode=156%2C356%2C699%2C392%2C643&cmdCode=TOTAL&flowCode=X%2CM"],
      ["UN Comtrade · EU báo cáo năm 2007, đối tác mã 699 · X xuất, M nhập (USD, JSON)", "https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2007&reporterCode=97&partnerCode=156%2C356%2C699%2C392%2C643&cmdCode=TOTAL&flowCode=X%2CM"],
      ["UN Comtrade · EU báo cáo năm 2025, đối tác mã 699 · X xuất, M nhập (USD, JSON)", "https://comtradeapi.un.org/public/v1/preview/C/A/HS?period=2025&reporterCode=97&partnerCode=156%2C356%2C699%2C392%2C643&cmdCode=TOTAL&flowCode=X%2CM"]
    ],
    "reporter": "EU",
    "name": "Ấn Độ"
  }
};

window.DOCUMENTS = {
  "vnUkraine": [
    ["Bộ Ngoại giao Việt Nam · Phát biểu của Người Phát ngôn ngày 6/10/2022, Báo Điện tử Chính phủ", "https://baochinhphu.vn/viet-nam-keu-goi-giai-quyet-xung-dot-bang-bien-phap-hoa-binh-dua-tren-luat-phap-quoc-te-102221006163525802.htm"]
  ],
  "congress": [
    ["Báo cáo chính trị tại Đại hội XIV · Nhận định về tình hình thế giới", "https://daihoidangtoanquoc.vn/bao-cao-chinh-tri-cua-ban-chap-hanh-trung-uong-dang-khoa-xiii-tai-dai-hoi-dai-bieu-toan-quoc-lan-thu-xiv-cua-dang-post3298.html"]
  ],
  "ukraine": [
    ["Đại hội đồng Liên Hợp Quốc · Nghị quyết 68/262, đoạn 1, 5 và 6 (2014)", "https://digitallibrary.un.org/record/767883/files/A_RES_68_262-EN.pdf?ln=en#page=2"]
  ],
  "alliance": [
    ["NATO · Hiệp ước Bắc Đại Tây Dương, Điều 5 (1949)", "https://www.nato.int/cps/en/natohq/official_texts_17120.htm"],
    ["Bộ Ngoại giao Nhật Bản · Hiệp ước an ninh Mỹ – Nhật, Điều V (1960)", "https://www.mofa.go.jp/region/n-america/us/q%26a/ref/1.html"],
    ["Hiệp ước Trung Quốc – Nga · Điều 9 về tham vấn (2001)", "https://www.fmprc.gov.cn/eng/zy/gb/202405/t20240531_11367098.html"],
    ["Bộ Ngoại giao Mỹ · Phân biệt Bộ Tứ với liên minh quân sự (2021)", "https://2021-2025.state.gov/secretary-antony-j-blinken-with-zakka-jacob-of-cnn-news18/"]
  ]
};

window.ATLAS_REFS = {
  "euus95": [
    "Hội đồng EU · Chương trình nghị sự mới xuyên Đại Tây Dương, Madrid, 3/12/1995",
    "https://www.consilium.europa.eu/en/documents/treaties-agreements/agreement/?docLanguage=en&id=1995122"
  ],
  "boj": [
    "WTO · Tranh chấp về máy bay dân dụng cỡ lớn, hồ sơ DS317",
    "https://www.wto.org/english/tratop_e/dispu_e/cases_e/ds317_e.htm"
  ],
  "euTrade": [
    "Ủy ban châu Âu · Tuyên bố chung với Mỹ ngày 21/8/2025, mục 2",
    "https://policy.trade.ec.europa.eu/news/joint-statement-united-states-european-union-framework-agreement-reciprocal-fair-and-balanced-trade-2025-08-21_en"
  ],
  "euru": [
    "Cơ quan Đối ngoại EU · Bốn không gian chung với Nga năm 2003 và lộ trình năm 2005",
    "https://www.eeas.europa.eu/node/49746_en?page_lang=und"
  ],
  "euPca": [
    "Hội đồng EU · Hiệp định Đối tác và Hợp tác với Nga, ký năm 1994, có hiệu lực năm 1997",
    "https://www.consilium.europa.eu/en/documents/treaties-agreements/agreement/?docLanguage=en&id=1994022"
  ],
  "eurus22": [
    "Hội đồng EU · Các biện pháp hạn chế đối với Nga từ năm 2014 và sau tháng 2/2022",
    "https://www.consilium.europa.eu/en/policies/sanctions-against-russia/"
  ],
  "euj": [
    "Bộ Ngoại giao Nhật Bản · Tuyên bố La Hay năm 1991 và Kế hoạch hành động EU – Nhật Bản năm 2001",
    "https://www.mofa.go.jp/mofaj/area/eu/kodo_k_e.html"
  ],
  "euepa": [
    "Cơ quan Đối ngoại EU · Hiệp định Đối tác kinh tế với Nhật Bản năm 2019",
    "https://www.eeas.europa.eu/delegations/japan/eu-japan-economic-partnership-agreement-epa_en"
  ],
  "japEU": [
    "Hội đồng EU · Hiệp định Đối tác chiến lược với Nhật Bản có hiệu lực ngày 1/1/2025",
    "https://www.consilium.europa.eu/en/press/press-releases/2025/01/01/eu-japan-strategic-partnership-framework-agreement-enters-into-force/"
  ],
  "ein": [
    "Cơ quan Đối ngoại EU · Hiệp định với Ấn Độ năm 1994, đối tác chiến lược năm 2004 và kế hoạch năm 2005",
    "https://www.eeas.europa.eu/sites/default/files/eu_india_factsheet.pdf#page=1"
  ],
  "chneuro": [
    "Cơ quan Đối ngoại EU · Các mốc quan hệ với Trung Quốc từ hội nghị cấp cao đầu tiên năm 1998",
    "https://www.eeas.europa.eu/node/46892_en"
  ],
  "eu": [
    "Eurostat · Cơ cấu thương mại hàng hóa EU – Trung Quốc năm 2025",
    "https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20260410-2"
  ],
  "euchange": [
    "Eurostat · Ước tính dân số EU ngày 1/1/2025, công bố tháng 7/2025",
    "https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20250711-1"
  ],
  "euTreaty": [
    "Hội đồng EU · Hiệp ước Lisbon và vai trò của Đại diện cấp cao từ tháng 12/2009",
    "https://www.consilium.europa.eu/en/council-eu/high-representative-foreign-affairs-security-policy/"
  ],
  "euStrateg": [
    "Hội đồng EU · La bàn chiến lược về an ninh và quốc phòng tháng 3/2022",
    "https://www.consilium.europa.eu/en/press/press-releases/2022/03/21/a-strategic-compass-for-a-stronger-eu-security-and-defence-in-the-next-decade/"
  ],
  "euGlobal": [
    "Cơ quan Đối ngoại EU · Chiến lược toàn cầu về đối ngoại và an ninh tháng 6/2016",
    "https://www.eeas.europa.eu/eeas/shaping-common-security-and-defence-policy_en"
  ],
  "uj1": [
    "Bộ Ngoại giao Nhật Bản · Tuyên bố an ninh Mỹ – Nhật năm 1996",
    "https://www.mofa.go.jp/region/n-america/us/security/security.html"
  ],
  "uj97": [
    "Nhật Bản và Mỹ · Hướng dẫn hợp tác quốc phòng ngày 23/9/1997",
    "https://www.mofa.go.jp/region/n-america/us/security/defense.html"
  ],
  "uj2": [
    "Nhật Bản và Mỹ · Lộ trình năm 2006 và thỏa thuận tháng 10/2005",
    "https://www.mofa.go.jp/region/n-america/us/security/scc/doc0605.html"
  ],
  "japanUS": [
    "Bộ Ngoại giao Nhật Bản · Đối thoại về răn đe mở rộng tháng 12/2024",
    "https://www.mofa.go.jp/press/release/pressite_000001_00820.html"
  ],
  "inj98": [
    "Chính phủ Nhật Bản · Tạm dừng cho vay đối với dự án mới ở Ấn Độ, 14/5/1998",
    "https://www.mofa.go.jp/announce/announce/1998/5/0312-09.html"
  ],
  "inj": [
    "Bộ Ngoại giao Nhật Bản · Các mốc quan hệ với Ấn Độ từ năm 2000",
    "https://www.mofa.go.jp/region/asia-paci/india/data.html"
  ],
  "jpvision": [
    "Nhật Bản và Ấn Độ · Tầm nhìn chung cho thập kỷ tới, 2025",
    "https://www.mofa.go.jp/files/100897542.pdf#page=1"
  ],
  "ruj1": [
    "Bộ Ngoại giao Nhật Bản · Tuyên bố Tokyo, Irkutsk và Kế hoạch hành động năm 2003",
    "https://www.mofa.go.jp/region/europe/russia/territory/overview.html"
  ],
  "ruj2": [
    "Bộ Ngoại giao Nhật Bản · Sách xanh ngoại giao năm 2025, quan hệ với Nga",
    "https://www.mofa.go.jp/policy/other/bluebook/2025/en_html/chapter2/c020602.html"
  ],
  "cnja": [
    "Nhật Bản và Trung Quốc · Tuyên bố chung năm 1998",
    "https://www.mofa.go.jp/region/asia-paci/china/visit98/joint.html"
  ],
  "gat": [
    "Văn phòng Thủ tướng Ấn Độ · Thông báo về sự việc tại Galwan tháng 6/2020",
    "https://www.pib.gov.in/Pressreleaseshare.aspx?PRID=1632856&lang=2&reg=3"
  ],
  "gal": [
    "Bộ Quốc phòng Ấn Độ · Tổng kết năm 2024, thỏa thuận tuần tra tháng 10",
    "https://www.pib.gov.in/Pressreleasepage.Aspx?Lang=2&PRID=2088180&Reg=3"
  ],
  "inr0": [
    "Ấn Độ và Nga · Tuyên bố chung ngày 5/12/2008, tr. 1 và 3",
    "https://www.mea.gov.in/Portal/LegalTreatiesDoc/RU08B0367.pdf#page=1"
  ],
  "ruinsummit": [
    "Chính phủ Ấn Độ · Đối tác chiến lược với Nga năm 2000 và nâng cấp năm 2010",
    "https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=156315&lang=1&reg=6"
  ],
  "usa98": [
    "Công báo Liên bang Mỹ · Quyết định áp dụng biện pháp hạn chế đối với Ấn Độ, 13/5/1998",
    "https://www.govinfo.gov/content/pkg/FR-1998-05-20/pdf/98-13601.pdf#page=1"
  ],
  "inusa": [
    "Nhà Trắng · Tuyên bố chung Mỹ – Ấn Độ tại New Delhi ngày 21/3/2000",
    "https://clintonwhitehouse4.archives.gov/textonly/WH/New/SouthAsia/fact_sheets/india4.html"
  ],
  "usainn": [
    "Bộ Ngoại giao Mỹ · Sáng kiến hợp tác hạt nhân dân sự Mỹ – Ấn Độ, 2005–2008",
    "https://2001-2009.state.gov/p/sca/rls/fs/2008/109567.htm"
  ],
  "c_ru": [
    "Bộ Ngoại giao Trung Quốc · Quan hệ đối tác phối hợp chiến lược với Nga năm 1996",
    "https://www.fmprc.gov.cn/eng/zy/wjls/3604_665547/202405/t20240531_11367562.html"
  ],
  "sco": [
    "SCO · Từ Nhóm Thượng Hải đến thành lập SCO và mở rộng thành viên",
    "https://eng.sectsco.org/20170109/192193.html"
  ],
  "bric": [
    "BRICS · Các hội nghị cấp cao từ năm 2009",
    "https://brics.br/en/about-the-brics/brics-previous-summits"
  ],
  "rnat": [
    "NATO · Diễn biến quan hệ với Nga từ năm 1991",
    "https://nato.int/en/what-we-do/partnerships-and-cooperation/relations-with-russia"
  ],
  "ukrus": [
    "Bộ Tài chính Mỹ · Các biện pháp đối với Nga ngày 24/2/2022",
    "https://home.treasury.gov/news/press-releases/jy0608"
  ],
  "Suun": [
    "Tổng Thư ký Liên Hợp Quốc · New START hết hiệu lực ngày 5/2/2026",
    "https://www.un.org/sg/en/content/sg/statements/2026-02-05/statement-the-secretary-general-the-occasion-of-the-expiration-of-the-treaty-measures-for-the-further-reduction-and-limitation-of-strategic-offensive-arms-%28new-start%29"
  ],
  "koso": [
    "NATO · Kosovo và lực lượng KFOR, tháng 3–6/1999",
    "https://www.nato.int/en/what-we-do/operations-and-missions/kosovo-air-campaign-march-june-1999"
  ],
  "aos": [
    "Hội đồng Bảo an · Biểu quyết về Gaza ngày 8/12/2023, phiên 9499",
    "https://www.un.org/unispal/en/document/sc-9499th-meeting-vr-8dec23"
  ],
  "hormuz": [
    "EIA · Lưu lượng dầu qua eo biển Hormuz năm 2024",
    "https://www.eia.gov/todayinenergy/detail.php?id=65504"
  ],
  "tw": [
    "Thư viện Chính phủ Mỹ · Nghiên cứu về khủng hoảng eo biển Đài Loan 1995–1996",
    "https://www.govinfo.gov/content/pkg/GOVPUB-D5-PURL-gpo193511/pdf/GOVPUB-D5-PURL-gpo193511.pdf#page=11"
  ],
  "tw2": [
    "Bộ Ngoại giao Mỹ · Quan hệ không chính thức với Đài Loan",
    "https://2021-2025.state.gov/u-s-relations-with-taiwan"
  ],
  "tw3": [
    "Chính phủ Trung Quốc · Công bố Sách trắng về vấn đề Đài Loan năm 2022",
    "https://english.www.gov.cn/archive/whitepaper/202208/10/content_WS62f34f46c6d02e533532f0ac.html"
  ],
  "p98": [
    "USTR · Thỏa thuận Mỹ – Trung Quốc tháng 11/1999 về tiếp cận thị trường",
    "https://ustr.gov/archive/Document_Library/Press_Releases/2001/September/Zoellick_Statement_Regarding_China%27s_WTO_Accession_Commitments.html"
  ],
  "tri1": [
    "Hội đồng Bảo an · Kết quả biểu quyết Nghị quyết 1244 về Kosovo, 10/6/1999",
    "https://digitallibrary.un.org/record/285560"
  ],
  "tri2": [
    "Hội đồng Bảo an · Kết quả biểu quyết Nghị quyết 2231 về Iran, 20/7/2015",
    "https://digitallibrary.un.org/record/798383"
  ],
  "tri3": [
    "Hội đồng Bảo an · Biên bản phiên 8979 về Ukraine, 25/2/2022, trang 6",
    "https://digitallibrary.un.org/record/3963720/files/S_PV.8979-EN.pdf#page=6"
  ],
  "tri4": [
    "Hội đồng Bảo an · Kết quả biểu quyết Nghị quyết 1172 về các vụ thử hạt nhân tại Nam Á, 6/6/1998",
    "https://digitallibrary.un.org/record/285167"
  ],
  "aiib": [
    "AIIB · Báo cáo thường niên 2025, bảng 8",
    "https://aiib.org/en/news-events/annual-report/2025/_common/pdf/2025-AIIB-Annual-Report.pdf#page=16"
  ],
  "sip": [
    "SIPRI · Chi tiêu quân sự thế giới năm 2025, bảng 1",
    "https://www.sipri.org/sites/default/files/2026-04/2604_milex_2025.pdf#page=2"
  ],
  "eu97": [
    "UN Comtrade · Thành phần EU và cách tính ngoại thương của EU",
    "https://uncomtrade.org/docs/eu-in-un-comtrade/"
  ],
  "eu03": [
    "Hội đồng EU · Quan hệ với Trung Quốc từ 2003",
    "https://www.consilium.europa.eu/uedocs/cms_data/docs/pressdata/en/foraff/127836.pdf#page=2"
  ],
  "comtrade": [
    "UN Comtrade · Tra cứu theo nước, đối tác và năm",
    "https://comtradeplus.un.org/"
  ],
  "mktcn": [
    "Cục Thống kê quốc gia Trung Quốc · Ngoại thương năm 2025",
    "https://www.stats.gov.cn/english/PressRelease/202602/t20260228_1962661.html"
  ],
  "usgoods": [
    "BEA · Xuất khẩu hàng hóa và dịch vụ của Mỹ, công bố tháng 2/2026",
    "https://www.bea.gov/sites/default/files/2026-02/trad1225.pdf#page=4"
  ],
  "usagr": [
    "USDA · Thiệt hại do thuế đáp trả từ giữa 2018 đến hết 2019",
    "https://ers.usda.gov/sites/default/files/_laserfiche/publications/102980/ERR-304.pdf?v=13480#page=3"
  ],
  "bri": [
    "Chính phủ Trung Quốc · Sáng kiến Vành đai và Con đường",
    "https://english.www.gov.cn/news/top_news/2018/08/28/content_281476279035556.htm"
  ],
  "jap": [
    "Bộ Ngoại giao Nhật Bản · Ấn Độ Dương – Thái Bình Dương tự do và rộng mở",
    "https://www.mofa.go.jp/policy/page25e_000278.html"
  ],
  "india": [
    "Bộ Ngoại giao Ấn Độ · Từ Hướng Đông tới Hành động hướng Đông",
    "https://www.mea.gov.in/Images/CPV/LU-157-EN-02-02-2024.pdf#page=1"
  ],
  "sgkor": [
    "Bộ Ngoại giao Nhật Bản · Đàm phán sáu bên",
    "https://www.mofa.go.jp/region/asia-paci/n_korea/6party/"
  ],
  "fin08": [
    "IMF · Khủng hoảng tài chính và sự lan truyền giữa các nền kinh tế",
    "https://www.imf.org/en/news/articles/2015/09/28/04/53/sores093013a"
  ],
  "obama": [
    "Nhà Trắng · Điều chỉnh quan hệ Mỹ – Nga thời Tổng thống Obama",
    "https://obamawhitehouse.archives.gov/the-press-office/us-russia-relations-reset-fact-sheet"
  ],
  "iraq": [
    "Hội đồng Bảo an · Hồ sơ thảo luận về Iraq năm 2003",
    "https://main.un.org/securitycouncil/sites/default/files/en/sc/repertoire/2000-2003/Chapter%208/Middle%20East/00-03_8_31A%20The%20situation%20between%20Iraq%20and%20Kuwait.pdf#page=36"
  ],
  "vnc": [
    "Báo Điện tử Chính phủ · Thương mại Việt Nam – Trung Quốc năm 2025",
    "https://www2.en.baochinhphu.vn/tong-bi-thu-chu-tich-nuoc-to-lam-se-tham-du-tuan-le-cap-cao-apec-va-lam-viec-song-phuong-tai-trung-quoc-102261113065341792.htm"
  ],
  "rucn": [
    "Bộ Ngoại giao Trung Quốc · Tuyên bố chung Trung Quốc – Nga, 16/5/2024",
    "https://www.fmprc.gov.cn/eng/gjhdq_665435/3265_665445/3220_664352/3222_664356/202405/t20240517_11306326.html"
  ],
  "cn20": [
    "Chính phủ Trung Quốc · Tuần hoàn kép năm 2020",
    "https://english.www.gov.cn/news/topnews/202009/02/content_WS5f4efa48c6d0f7257693b6e7.html"
  ],
  "ama": [
    "Hội đồng EU · Maastricht và chính sách đối ngoại và an ninh chung",
    "https://www.consilium.europa.eu/en/history/?taxonomyId=6b7901c5-1094-4713-add8-3364400eee98"
  ],
  "ir17": [
    "Hội đồng Bảo an · Hồ sơ biểu quyết Nghị quyết 1718",
    "https://main.un.org/securitycouncil/sites/default/files/en/sc/repertoire/2004-2007/Chapter%208/Thematic/04-07_8_Non-proliferation.pdf#page=10"
  ],
  "tri22": [
    "Liên Hợp Quốc · Phiếu của từng nước tại Đại hội đồng ngày 2/3/2022",
    "https://digitallibrary.un.org/record/3959039?ln=en"
  ],
  "yelt": [
    "Bộ Ngoại giao Mỹ · Quan hệ Clinton – Yeltsin",
    "https://history.state.gov/milestones/1993-2000/clinton-yeltsin"
  ],
  "jp22": [
    "Nhật Bản · Chiến lược an ninh quốc gia năm 2022",
    "https://www.mofa.go.jp/press/release/press4e_003192.html"
  ],
  "ukra": [
    "Hội đồng EU · Hỗ trợ tài chính cho Ukraine",
    "https://www.consilium.europa.eu/en/policies/ukraine-solidarity-financial-support/"
  ],
  "bel": [
    "Nhà Trắng · Họp báo về sự kiện tại Đại sứ quán Trung Quốc ở Belgrade",
    "https://clintonwhitehouse4.archives.gov/textonly/WH/new/html/19990621.html"
  ],
  "startii": [
    "Bộ Ngoại giao Mỹ · Tình trạng pháp lý của START II",
    "https://2009-2017.state.gov/t/isn/18016.htm"
  ],
  "ujtr": [
    "Nhà Trắng · Khuôn khổ thương mại Mỹ – Nhật Bản năm 1993",
    "https://clintonwhitehouse4.archives.gov/WH/EOP/CEA/html/trade-update.html"
  ],
  "crcep": [
    "Bộ Ngoại giao Nhật Bản · Các nước thực thi RCEP từ 1/1/2022",
    "https://www.mofa.go.jp/press/release/press4e_003051.html"
  ],
  "incepa": [
    "Bộ Ngoại giao Nhật Bản · Hiệp định Đối tác kinh tế toàn diện với Ấn Độ",
    "https://www.mofa.go.jp/policy/treaty/submit/session177/agree-18.html"
  ],
  "eutrade": [
    "Ủy ban châu Âu · Điều tra trợ cấp xe điện nhập từ Trung Quốc",
    "https://policy.trade.ec.europa.eu/news/commission-issues-guidance-document-submission-price-undertaking-offers-battery-electric-vehicles-2026-01-12_en?prefLang=sk"
  ],
  "usj25": [
    "Nhật Bản và Mỹ · Tuyên bố chung ngày 7/2/2025",
    "https://www.mofa.go.jp/files/100791691.pdf#page=1"
  ],
  "ein22": [
    "Ủy ban châu Âu · Các vòng đàm phán EU – Ấn Độ",
    "https://ec.europa.eu/commission/presscorner/api/files/document/print/en/ip_26_184/IP_26_184_EN.pdf#page=2"
  ],
  "gaza13": [
    "Hội đồng Bảo an · Biên bản biểu quyết về Gaza, 8/12/2023",
    "https://digitallibrary.un.org/nanna/record/4029885/files/S_PV.9499-EN.pdf?registerDownload=1&version=1&withMetadata=0&withWatermark=0#page=4"
  ]
};

window.POLICIES = {
  "1": [
    [
      "1991–2000",
      "Duy trì ưu thế và mở rộng các khuôn khổ hợp tác",
      "Sau khi Liên Xô tan rã, Mỹ có ưu thế tổng hợp lớn. Dưới thời Bill Clinton, Washington vừa thúc đẩy quan hệ với Nga, vừa duy trì mạng lưới đồng minh. Năm 1999, NATO kết nạp ba nước Trung Âu và Mỹ đạt thỏa thuận với Trung Quốc về tiếp cận thị trường trong đàm phán gia nhập WTO. Khác biệt về Kosovo cho thấy giới hạn của đồng thuận với Nga.",
      ["U.gdp", "yelt", "U.nato1999", "p98", "rnat"]
    ],
    [
      "2001–2008",
      "An ninh trở thành ưu tiên sau ngày 11/9",
      "Chính quyền George W. Bush dành nhiều nguồn lực cho chống khủng bố, Afghanistan và Iraq. NATO lần đầu viện dẫn Điều 5. Mỹ cũng tham gia đàm phán sáu bên và thúc đẩy hợp tác hạt nhân dân sự với Ấn Độ. Các cam kết dài hạn khiến Washington phải cân nhắc chi phí trong lúc kinh tế Trung Quốc tăng nhanh.",
      ["U.nato", "U.af", "iraq", "Q.10.4", "usainn", "U.gdp"]
    ],
    [
      "2008–2016",
      "Ứng phó khủng hoảng và tái cân bằng sang châu Á",
      "Sau khủng hoảng tài chính, Mỹ phối hợp trong G20. Chính quyền Obama điều chỉnh quan hệ với Nga, ký New START năm 2010, đồng thời gắn chính sách châu Á với đồng minh, các cơ chế khu vực và TPP. Việc ký TPP năm 2016 cho thấy tầm quan trọng của quy tắc thương mại trong chiến lược khu vực.",
      ["fin08", "U.london", "obama", "U.asia", "U.tp"]
    ],
    [
      "2017–2026",
      "Cạnh tranh công nghệ và điều chỉnh cam kết",
      "Chính quyền Trump rút khỏi TPP năm 2017 và áp thuế theo Điều 301 năm 2018. Dưới thời Biden, Mỹ kiểm soát xuất khẩu một số công nghệ bán dẫn năm 2022, đồng thời hợp tác với Trung Quốc về khí hậu. Từ 2025, chính quyền Trump tiếp tục dùng đàm phán thuế quan với EU và Trung Quốc. Lợi ích dài hạn và công cụ từng chính quyền lựa chọn có thể khác nhau.",
      ["U.stv", "U.ga2017", "U.tar", "U.bis", "U.climate", "euTrade", "Q.8.7", "C.12"]
    ]
  ],
  "2": [
    [
      "1991–2000",
      "Giữ môi trường ổn định để phát triển",
      "Bắc Kinh tìm cách mở rộng thị trường và giảm căng thẳng biên giới. Các thỏa thuận với Ấn Độ năm 1993 và 1996, quan hệ đối tác với Nga năm 1996 và thỏa thuận tiếp cận thị trường với Mỹ năm 1999 phục vụ những mục tiêu khác nhau. Khủng hoảng eo biển Đài Loan cho thấy giới hạn của sự xích lại gần Mỹ.",
      ["C.16", "c_ru", "p98", "tw"]
    ],
    [
      "2001–2008",
      "Hội nhập vào kinh tế thế giới và mở rộng đối thoại khu vực",
      "Gia nhập WTO ngày 11/12/2001 tạo điều kiện tiếp cận thị trường và đòi hỏi thực hiện các cam kết. Trung Quốc cùng năm nước khác lập SCO năm 2001 rồi chủ trì đàm phán sáu bên từ 2003. Vai trò tổ chức đối thoại bổ sung cho ảnh hưởng kinh tế.",
      ["C.0", "sco", "sgkor", "Q.10.4"]
    ],
    [
      "2008–2016",
      "Từ tiếp nhận quy tắc đến tham gia xây dựng thể chế",
      "Năm 2010, GDP danh nghĩa của Trung Quốc đạt 6,19 nghìn tỷ USD, vượt Nhật Bản ở mức 5,81 nghìn tỷ. Năm 2013, Chủ tịch Tập Cận Bình đề xuất sáng kiến Vành đai và Con đường. AIIB hoạt động từ năm 2016 và cùng Ngân hàng Thế giới tài trợ dự án. Thể chế mới có thể bổ sung cho những thể chế sẵn có.",
      ["C.1", "bri", "C.2", "Q.10.12"]
    ],
    [
      "2017–2026",
      "Bảo đảm nguồn cung và duy trì kết nối quốc tế",
      "Trước cạnh tranh thương mại và công nghệ, Bắc Kinh đề cao tuần hoàn kép từ năm 2020, lấy thị trường trong nước làm chỗ dựa chính. Hợp tác với Nga và BRICS được mở rộng. Kiểm soát xuất khẩu một số đất hiếm năm 2025 diễn ra song song với tiếp xúc cấp cao với Mỹ, từ Busan tới Thâm Quyến.",
      ["cn20", "U.bis", "rucn", "Q.10.13", "C.10", "Q.8.7", "C.12"]
    ]
  ],
  "3": [
    [
      "1991–2000",
      "Định vị lại quan hệ sau khi Liên Xô tan rã",
      "Dưới thời Boris Yeltsin, Nga phải phục hồi kinh tế và xây dựng quan hệ mới với phương Tây. Nga ký Văn kiện sáng lập với NATO năm 1997, phát triển quan hệ với Trung Quốc và duy trì hợp tác với Ấn Độ. Kosovo năm 1999 bộc lộ khác biệt với Mỹ về sử dụng vũ lực.",
      ["yelt", "rnat", "c_ru", "inr0", "koso"]
    ],
    [
      "2001–2008",
      "Mở rộng lựa chọn ở châu Âu và châu Á",
      "Nga vừa lập Hội đồng NATO – Nga năm 2002 và thương lượng bốn không gian chung với EU, vừa ký hiệp ước với Trung Quốc và tham gia sáng lập SCO năm 2001. Xung đột tại Gruzia tháng 8/2008 khiến hợp tác với phương Tây bị gián đoạn.",
      ["rnat", "euru", "C.13", "sco", "Q.4.1"]
    ],
    [
      "2008–2016",
      "Hợp tác có chọn lọc và bất đồng về an ninh châu Âu",
      "Nga tổ chức hội nghị cấp cao BRIC năm 2009 và ký New START với Mỹ năm 2010. Từ năm 2014, vấn đề Crimea khiến quan hệ với EU và Mỹ căng thẳng. Năm 2015, Nga vẫn cùng các thành viên Hội đồng Bảo an thông qua Nghị quyết 2231 về vấn đề hạt nhân Iran.",
      ["bric", "obama", "D.ukraine.0", "eurus22", "tri2"]
    ],
    [
      "2017–2026",
      "Điều chỉnh quan hệ kinh tế và đối tác",
      "Khi xung đột Nga – Ukraine leo thang năm 2022, Mỹ và EU mở rộng các biện pháp hạn chế. Xuất khẩu khí đốt sang EU giảm. Nga tăng cường phối hợp với Trung Quốc, duy trì trao đổi với Ấn Độ và thúc đẩy hợp tác trong BRICS. New START hết hiệu lực tháng 2/2026, thu hẹp khuôn khổ đối thoại chiến lược với Mỹ.",
      ["ukrus", "eurus22", "F.ru-eu", "rucn", "F.ru-in", "Q.10.13", "Suun"]
    ]
  ],
  "4": [
    [
      "1991–2000",
      "Dựa vào liên minh và mở rộng đối tác kinh tế",
      "Nhật Bản tái khẳng định liên minh với Mỹ qua tuyên bố năm 1996 và hướng dẫn năm 1997. Cùng lúc, Tokyo mở rộng tham vấn với châu Âu và Trung Quốc. Trường hợp Nhật Bản điều chỉnh viện trợ cho Ấn Độ năm 1998 cho thấy chính sách phát triển còn gắn với mục tiêu an ninh.",
      ["uj1", "uj97", "euj", "cnja", "inj98"]
    ],
    [
      "2001–2008",
      "Điều chỉnh liên minh và tăng đối thoại khu vực",
      "Tokyo đàm phán với Washington về phân công trách nhiệm trong liên minh, tham gia đàm phán sáu bên và nâng cấp đối tác với Ấn Độ năm 2006. Tuyên bố chung với Trung Quốc năm 2008 thể hiện lợi ích ổn định quan hệ với một đối tác kinh tế lớn.",
      ["uj2", "Q.10.4", "inj", "C.15"]
    ],
    [
      "2008–2016",
      "Kết nối hai đại dương",
      "Quan hệ với Ấn Độ được nâng cấp năm 2014. Năm 2016, Thủ tướng Abe Shinzo trình bày ý tưởng về một Ấn Độ Dương – Thái Bình Dương tự do và rộng mở. Kết nối hạ tầng, thương mại và quy tắc trên biển trở thành những hướng hợp tác bổ trợ cho liên minh với Mỹ.",
      ["inj", "jap", "D.alliance.1"]
    ],
    [
      "2017–2026",
      "Kết hợp năng lực trong nước, liên minh và đối tác",
      "Chiến lược an ninh quốc gia năm 2022 nhấn mạnh yêu cầu tăng cường năng lực của Nhật Bản. Tokyo tiếp tục tham vấn với Mỹ, tham gia Quad và triển khai các hiệp định với EU. Giao thương lớn với Trung Quốc làm tăng lợi ích của kiểm soát bất đồng trên biển.",
      ["jp22", "japanUS", "D.alliance.3", "euepa", "japEU", "F.cn-jp", "Q.8.3", "Q.8.4"]
    ]
  ],
  "5": [
    [
      "1991–2000",
      "Hướng Đông trong bối cảnh mở cửa kinh tế",
      "Ấn Độ khởi xướng chính sách Hướng Đông năm 1992, duy trì quan hệ với Nga và đàm phán biên giới với Trung Quốc. Các vụ thử hạt nhân năm 1998 khiến Mỹ và Nhật Bản áp dụng biện pháp hạn chế. Chuyến thăm của Tổng thống Clinton năm 2000 mở thêm kênh đối thoại.",
      ["india", "inr0", "C.16", "usa98", "inj98", "inusa"]
    ],
    [
      "2001–2008",
      "Đa dạng hóa quan hệ và bảo đảm nhu cầu phát triển",
      "New Delhi xây dựng đối tác chiến lược với EU, Nhật Bản và thương lượng hợp tác hạt nhân dân sự với Mỹ. Năm 2008, Ấn Độ cũng tiếp tục hợp tác với Nga tại Kudankulam. Một nhu cầu phát triển có thể được đáp ứng qua nhiều quan hệ song phương.",
      ["ein", "inj", "usainn", "inr0"]
    ],
    [
      "2008–2016",
      "Từ Hướng Đông đến Hành động hướng Đông",
      "Ấn Độ tham gia hội nghị cấp cao BRIC từ 2009 và nâng cấp quan hệ với Nga năm 2010. Năm 2014, chính quyền Modi chuyển sang Hành động hướng Đông, thúc đẩy kết nối với Đông Nam Á và nâng tầm quan hệ với Nhật Bản.",
      ["bric", "ruinsummit", "india", "inj"]
    ],
    [
      "2017–2026",
      "Tự chủ chiến lược thông qua nhiều quan hệ đối tác",
      "Ấn Độ gia nhập SCO năm 2017, nâng cấp quan hệ với Mỹ năm 2020 và hợp tác trong Quad. New Delhi tiếp tục giao thương với Nga, Trung Quốc và kết thúc đàm phán thương mại tự do với EU vào tháng 1/2026. Sau Galwan, hai bên vẫn phải đàm phán quản lý biên giới.",
      ["sco", "U.india", "D.alliance.3", "F.ru-in", "F.cn-in", "F.eu-in", "gat", "gal"]
    ]
  ],
  "6": [
    [
      "1991–2000",
      "Xây dựng chính sách đối ngoại và an ninh chung",
      "Hiệp ước Maastricht có hiệu lực năm 1993, đặt nền móng cho chính sách đối ngoại và an ninh chung của EU. Liên minh phát triển quan hệ với Mỹ, ký hiệp định hợp tác với Nga và mở đối thoại cấp cao với Trung Quốc. Quyền hạn về thương mại và an ninh khác nhau.",
      ["ama", "euus95", "euPca", "chneuro"]
    ],
    [
      "2001–2008",
      "Mở rộng đối tác thông qua thị trường và quy tắc",
      "EU xác lập đối tác chiến lược với Trung Quốc và Ấn Độ, xây dựng bốn không gian chung với Nga. Tranh chấp máy bay dân dụng với Mỹ được đưa ra WTO. Sức thương lượng của EU thể hiện rõ ở những lĩnh vực có chính sách chung về thương mại.",
      ["eu03", "ein", "euru", "boj"]
    ],
    [
      "2008–2016",
      "Củng cố năng lực đối ngoại chung",
      "Hiệp ước Lisbon có hiệu lực năm 2009, điều chỉnh bộ máy đối ngoại. EU áp dụng các biện pháp hạn chế với Nga từ năm 2014. Chiến lược toàn cầu năm 2016 đặt vấn đề tự chủ và khả năng hành động trong một môi trường an ninh phức tạp hơn.",
      ["euTreaty", "eurus22", "euGlobal"]
    ],
    [
      "2017–2026",
      "An ninh kinh tế và giảm rủi ro",
      "La bàn chiến lược tháng 3/2022 đề ra định hướng an ninh và quốc phòng. EU hỗ trợ Ukraine, đa dạng hóa nguồn khí đốt, chủ trương giảm rủi ro trong quan hệ với Trung Quốc và đàm phán thương mại với Mỹ, Ấn Độ. Cần phân biệt thẩm quyền EU với nghĩa vụ của các nước thành viên NATO.",
      ["euStrateg", "ukra", "F.ru-eu", "C.14", "euTrade", "F.eu-in", "D.alliance.0"]
    ]
  ]
};

window.TRIANGLE = [
  [
    0,
    "6/6/1998",
    "Đồng thuận về không phổ biến vũ khí hạt nhân",
    "Mỹ, Nga và Trung Quốc cùng 12 thành viên khác thông qua Nghị quyết 1172 sau các vụ thử hạt nhân của Ấn Độ và Pakistan. Ba nước có lợi ích chung trên vấn đề này dù quan hệ của mỗi nước với Nam Á khác nhau.",
    [
      "tri4"
    ]
  ],
  [
    0,
    "10/6/1999",
    "Hai phiếu thuận và một phiếu trắng về Kosovo",
    "Nghị quyết 1244 được thông qua với 14 phiếu thuận, trong đó có Mỹ và Nga. Trung Quốc bỏ phiếu trắng. Nga có thể phản đối chiến dịch của NATO nhưng vẫn phối hợp trong khuôn khổ Liên Hợp Quốc sau xung đột.",
    ["tri1", "rnat", "koso"]
  ],
  [
    1,
    "2001–2002",
    "Cùng xây dựng các cơ chế khác nhau",
    "Nga và Trung Quốc ký hiệp ước láng giềng và cùng sáng lập SCO năm 2001. Năm 2002, Nga tham gia Hội đồng NATO – Nga cùng Mỹ và các đồng minh. Quan hệ gần gũi hơn với một bên vẫn có thể đi cùng hợp tác với bên kia.",
    ["C.13", "sco", "rnat"]
  ],
  [
    1,
    "19/9/2005",
    "Cùng đàm phán về bán đảo Triều Tiên",
    "Ba nước, Nhật Bản và hai miền Triều Tiên thống nhất Tuyên bố chung ở Bắc Kinh. Trung Quốc đảm nhận vai trò chủ nhà. Kết quả còn tùy vào việc thực hiện cam kết của các bên trực tiếp liên quan.",
    ["Q.10.4", "sgkor"]
  ],
  [
    1,
    "14/10/2006",
    "Từ đối thoại tới biện pháp hạn chế",
    "Cả ba cùng bỏ phiếu thuận khi Hội đồng Bảo an nhất trí thông qua Nghị quyết 1718 về Triều Tiên theo Điều 41. Các nước có thể chuyển công cụ khi hoàn cảnh thay đổi mà vẫn giữ một mục tiêu chung.",
    ["ir17", "Q.10.5"]
  ],
  [
    2,
    "2/4/2009",
    "Ứng phó khủng hoảng trong G20",
    "Mỹ, Nga và Trung Quốc cùng các thành viên khác nhất trí phối hợp phục hồi kinh tế và tăng nguồn lực cho các định chế tài chính quốc tế. Chi phí chung của khủng hoảng tạo động lực hợp tác.",
    ["U.london", "fin08"]
  ],
  [
    2,
    "20/7/2015",
    "Đồng thuận về vấn đề hạt nhân Iran",
    "Dù quan hệ Mỹ – Nga xấu đi sau năm 2014, cả ba vẫn cùng ủng hộ Nghị quyết 2231 về thỏa thuận hạt nhân Iran. Nghị quyết nhận đủ 15 phiếu thuận.",
    ["tri2", "D.ukraine.0"]
  ],
  [
    2,
    "25/2/2022",
    "Ba lập trường tại Hội đồng Bảo an",
    "Dự thảo S/2022/155 về Ukraine nhận 11 phiếu thuận, 1 phiếu chống và 3 phiếu trắng. Mỹ bỏ phiếu thuận, Nga phủ quyết, Trung Quốc bỏ phiếu trắng. Phiếu trắng của một thành viên thường trực không có hiệu lực phủ quyết.",
    ["tri3", "U.ger", "U.un"]
  ],
  [
    2,
    "2/3/2022",
    "Chuyển diễn đàn sang Đại hội đồng",
    "Nghị quyết ES-11/1 nhận 141 phiếu thuận, 5 phiếu chống và 35 phiếu trắng. Mỹ bỏ phiếu thuận, Nga bỏ phiếu chống, Trung Quốc bỏ phiếu trắng. Tại đây không có quyền phủ quyết. Nghị quyết thể hiện lập trường chính trị rộng rãi, khác với một quyết định cưỡng chế của Hội đồng Bảo an.",
    ["tri22", "U.gar", "U.un"]
  ],
  [
    2,
    "2023–2026",
    "Ba quan hệ vận động khác nhịp",
    "Mỹ và Trung Quốc đối thoại ở Woodside năm 2023, Busan năm 2025 và Thâm Quyến năm 2026. Nga và Trung Quốc ra tuyên bố chung tháng 5/2024. Trong khi đó, New START giữa Mỹ và Nga hết hiệu lực ngày 5/2/2026. Không thể suy ra quan hệ của hai cặp còn lại chỉ từ một cặp.",
    ["Q.8.6", "Q.8.7", "C.12", "rucn", "Suun"]
  ]
];
