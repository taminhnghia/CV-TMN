import {
  PersonalInfo,
  ExpertiseArea,
  CompetencyGroup,
  WorkExperience,
  EducationDetail,
  ProfessionalAchievement
} from './types';

export const personalInfo: PersonalInfo = {
  name: "Tạ Minh Nghĩa",
  title: "Founder | Managing Partner | Chief Executive Officer | Capital Advisor | Executive Lecturer",
  titleEnglish: "Founder | Managing Partner | Chief Executive Officer | Capital Advisor | Executive Lecturer",
  phone: "+84 91 331 9912",
  email: "taminhnghia.com@gmail.com",
  address: "",
  linkedin: "", // Left blank per instruction to exclude LinkedIn
  website: "agcapital.vn"
};

export const bioSummary: string[] = [
  "Hơn 20 năm dày dạn kinh nghiệm điều hành thực chiến và phát triển các hoạt động kinh doanh quy mô lớn tại thị trường Việt Nam. Ông Tạ Minh Nghĩa định vị bản thân là một Nhà sáng lập (Founder), nhà điều hành cấp cao, chuyên gia cố vấn vốn (Capital Advisor) và giảng viên quản trị thực tế; hiện đang tập trung toàn lực phát triển AG Invest cùng tổ chức tư vấn quản trị, M&A và cấu trúc vốn boutique AG Capital Advisory từ năm 2024 đến nay.",
  "Sở hữu bề dày kinh nghiệm vận hành phong phú và vững chắc: từ việc lãnh đạo tối ưu công ty chuyển phát nhanh quy mô, trực tiếp chỉ đạo chuỗi cà phê lưu động đồng bộ với quy mô hơn 100 xe đẩy, đến quản lý điều phối công ty phân phối FMCG toàn quốc (bao gồm hóa mỹ phẩm, cà phê, F&B, gạo và nhiều nhóm hàng tiêu dùng thiết yếu khác). Ông nổi bật với kinh nghiệm gọi vốn thành công cho doanh nghiệp (ORI JSC) và tham gia cố vấn định vị thương mại cho Phúc Sinh Consumer Corporation / K Coffee trong năm 2024.",
  "Dấu ấn lãnh đạo đột phá của ông được ghi nhận sâu sắc qua việc kiến tạo hệ sinh thái bán lẻ công nghệ: quản lý điều hành mô hình UMALL – giải pháp số hóa kênh phân phối đa ngành B2B2C nổi bật giai đoạn 2020–2025, định hành trình số hóa cho khoảng 7.500 tiệm tạp hóa truyền thống và triển khai thành công 300 điểm đặt Kệ UMALL đồng bộ. Bên cạnh đó, ông là người sáng lập và phát triển Hệ sinh thái Tiêu dùng NEXA từ 2024 đến nay theo xu hướng giao thoa giữa Product, Commerce, Community và Reward Platform.",
  "Song song với hoạt động kinh sự nghiệp điều hành thực địa, ông có hơn 20 năm (từ năm 2004 đến nay) liên tục tham gia giảng dạy, hướng dẫn nghiên cứu sinh và đào tạo học viên MBA uy tín tại nhiều trường đại học lớn trong và ngoài nước. Sự kết tụ giữa thực tiễn thao trường và nền tảng lý luận tinh anh (Columbia University) giúp ông truyền tải kiến thức sâu sắc, kiến tạo cẩm nang vận hành ứng dụng cao.",
  "Thế mạnh vượt trội bao gồm: quy hoạch mô hình kinh doanh bền vững, tối ưu chiến lược đưa sản phẩm ra thị trường (Route-to-Market), số hóa kênh bán lẻ truyền thống, quản trị lực lượng bán hàng thực địa quy mô lớn, tinh giản chuỗi cung ứng và thu mua (Procurement), định vị thương hiệu, chuẩn hóa cấu trúc quản trị công ty (Corporate Governance), xây dựng hồ sơ gọi vốn chuyên nghiệp (Investor-Ready) và cố vấn đồng hành cùng ban lãnh đạo sau vòng gọi vốn."
];

export const philosophy = {
  quote: "Good capital begins with good governance. Lasting value begins beyond the round.",
  author: "Tạ Minh Nghĩa",
  description: "Dòng vốn tốt và chất lượng cao chỉ bắt đầu từ một hệ thống quản trị minh bạch và vững chãi. Giá trị thặng dư thực sự của một thương vụ đầu tư không nằm ở thời điểm ký kết, mà được bộc lộ rõ nét qua hành trình cố vấn đồng hành nỗ lực củng cố nội lực và nâng cao năng lực thực thi bền bỉ hậu gọi vốn."
};

export const objective = {
  title: "Mục tiêu nghề nghiệp & Tầm nhìn chiến lược",
  paragraphs: [
    "Khẳng Định Vị Thế Và Phát Triển AG Invest Cùng AG Capital Advisory thành nền tảng đầu tư, cố vấn vốn, M&A và quản trị chuyên sâu hàng đầu dành cho thế hệ doanh nghiệp tiêu dùng tăng trưởng (Next-Gen Consumer) tại thị trường Việt Nam.",
    "Trở thành một đối tác tư vấn boardroom đáng tin cậy giúp đồng hành trực diện lâu dài của các Founder/CEO để chuẩn hóa mô hình kinh doanh, mở rộng kênh phân phối đa tầng, tối ưu hóa quy trình thu mua nguyên vật liệu, chuỗi cung ứng và chuẩn hóa cấu trúc quản trị (Corporate Governance) tiệm cận tiêu chuẩn quốc tế.",
    "Bản lĩnh hóa việc chuyển đổi các doanh nghiệp truyền thống sang mô hình tích hợp công nghệ (Consumer-Tech), khai phá tối đa dung lượng thị trường và nâng cao khả năng tạo giá trị dài hạn, thặng dư xuất sắc sau vòng gọi vốn. Triết lý xuyên suốt: 'Good capital begins with good governance. Lasting value begins beyond the round.'"
  ]
};

export const expertiseAreas: ExpertiseArea[] = [
  {
    id: "fmcg",
    title: "FMCG — Hàng tiêu dùng nhanh",
    titleEnglish: "Fast-Moving Consumer Goods",
    description: "Am hiểu chuyên sâu về nghiên cứu và phát hành chuỗi sản phẩm bao gồm hóa mỹ phẩm, cà phê, gạo, thực phẩm, đồ uống, sản phẩm chăm sóc cá nhân (Personal Care), sản phẩm chăm sóc gia dụng (Home Care) và các nhóm hàng tiêu dùng thiết yếu.",
    highlights: [
      "Quản lý danh mục sản phẩm đa dạng SKU, định vị giá cả mục tiêu và bao bì sản phẩm tối ưu.",
      "Thiết kế chiến lược phân phối đa kênh cùng chính sách chiết khấu đại lý / nhà phân phối toàn quốc thích ứng linh hoạt.",
      "Tối ưu quy trình thu mua nguyên vật liệu thô (Procurement), hạ giá thành sản xuất và chu kỳ vòng đời danh mục."
    ]
  },
  {
    id: "retail",
    title: "Retail — Bán lẻ & Hệ thống Phân phối",
    titleEnglish: "Retail & Distribution Channels",
    description: "Kinh nghiệm thực chiến phong phú trong xây dựng hệ thống điểm bán, phát triển kênh truyền thống (GT), kênh hiện đại (MT), mô hình kệ bán lẻ, chuỗi cửa hàng tiện lợi, xu hướng bán lẻ di dộng (Mobile Retail) và mô hình bán hàng trực tiếp (D2C).",
    highlights: [
      "Kiến tạo và chỉ đạo hoạt động mở đại lý phát triển mạng lưới điểm bán của các dòng kênh phân phối GT và MT.",
      "Xây dựng mô hình kệ trưng bày thông minh (Kệ UMALL) giúp tối ưu diện tích và tăng doanh số trực tiếp cho tiệm tạp hóa.",
      "Quản trị lực lượng bán hàng thực địa quy mô lớn (Sales Force Management) và tự động hóa hoạt động Trade Marketing."
    ]
  },
  {
    id: "fnb",
    title: "F&B — Thực phẩm & Đồ uống",
    titleEnglish: "Food & Beverage Business Development",
    description: "Năng lực vận hành từ sản xuất tại nhà máy đến xây dựng chuỗi phân phối đa điểm và bán lẻ di động. Chuyên tư vấn quản trị mô hình chuỗi F&B di động, công thức sản phẩm, nước ép đóng chai đóng túi, và cà phê đặc sản.",
    highlights: [
      "Trực tiếp quản lý và tối ưu hóa hệ thống chuỗi cà phê di động quy mô lớn với hơn 100 xe hoạt động đồng loạt.",
      "Thiết lập quy trình kiểm soát hao hụt nguyên vật liệu tại quầy (Beverage Cost) và chuẩn hóa chất lượng phục vụ đồng dạng.",
      "Hệ thống hóa cẩm nang vận hành, công thức pha chế, tuyển dụng, đào tạo nâng chất và minh bạch cơ chế dòng tiền lẻ."
    ]
  },
  {
    id: "consumer_tech",
    title: "Consumer Tech — Công nghệ tiêu dùng",
    titleEnglish: "Consumer Technology",
    description: "Chuyển đổi số đột phá hóa năng lực quản lý điểm bán lẻ và giữ chân khách hàng thông qua Super App / Mini App tích hợp, ứng dụng thẻ thành viên, hệ điểm thưởng (loyalty/rewards platform) và thu thập phân tích Behavioral Data.",
    highlights: [
      "Kiến trúc giải pháp công nghệ số hóa chuỗi phân phối qua UMALL App và NEXA Mini App kết nối chuỗi chặng cuối.",
      "Phát triển nền tảng Loyalty, Reward Platform, hệ cơ chế giới thiệu thành viên (Affiliate) tự nhiên.",
      "Định hướng thiết lập hệ thống ERP, quản trị vòng quay tồn kho dữ liệu thực thế và tự động hóa báo cáo ban boardroom."
    ]
  },
  {
    id: "ecommerce",
    title: "E-commerce — Thương mại điện tử",
    titleEnglish: "E-commerce & D2C Growth",
    description: "Kiến tạo các kênh tiếp xúc trực tiếp người tiêu dùng (D2C), nâng cấp và phát triển các website bán lẻ cao cấp, hệ thống tiếp thị liên kết (Affiliate Sales), mạng lưới cộng tác viên trực tuyến và phễu bán sỉ lẻ tối ưu chuyển đổi số.",
    highlights: [
      "Thiết kế quy trình vận hành hệ thống Hub & Spoke kết nối kho bãi trực tiếp với các đơn giao sàn Marketplace bùng nổ.",
      "Thúc bách tăng trưởng người dùng tự nhiên (Organic Growth) qua mạng lưới Affiliates và mạng xã hội Social Commerce.",
      "Ứng dụng phễu tiếp thị chuyển đổi nâng cao, lập trình chương trình khuyến mãi tự động kích hoạt linh hoạt trên Mini App."
    ]
  }
];

export const competencyGroups: CompetencyGroup[] = [
  {
    category: "Tư vấn Vốn & Giao dịch (Capital & M&A)",
    skills: [
      "Capital Advisory",
      "Fundraising Strategy",
      "Successful Fundraising Experience",
      "Investor-Ready Materials",
      "Investor Access",
      "M&A Advisory",
      "Growth Equity Advisory",
      "Due Diligence Support",
      "Transaction Support",
      "Fee-into-Equity Structure",
      "Beyond-the-Round Value Creation",
      "Investor Communication",
      "Business Valuation Thinking",
      "Deal Structuring",
      "Capital Readiness",
      "Founder-Investor Communication"
    ]
  },
  {
    category: "Quản trị & Chiến lược doanh nghiệp (Governance & Strategy)",
    skills: [
      "Corporate Governance Advisory",
      "Governance Readiness Assessment",
      "Governance Structure Design",
      "Post-Investment Governance Advisory",
      "Business Strategy",
      "Business Model Design",
      "Organizational Restructuring",
      "Financial Planning and Budget Control",
      "KPI System",
      "Team Building and Talent Development",
      "Strategic Leadership",
      "Execution Management",
      "Executive Education",
      "Academic Mentoring"
    ]
  },
  {
    category: "Hàng tiêu dùng, Bán lẻ & Vận hành (FMCG, Retail & Operations)",
    skills: [
      "FMCG Distribution",
      "Retail Strategy",
      "F&B Business Development",
      "Route-to-Market Strategy",
      "Sales Force Management",
      "Distribution Network Development",
      "Trade Marketing",
      "Product Portfolio Development",
      "Procurement Management",
      "Supply Chain Optimization",
      "Warehouse and Inventory Control",
      "Logistics and Route Management",
      "Express Delivery Operations",
      "Mobile Coffee Chain Operations",
      "Coffee Chain Management With 100+ Vehicles"
    ]
  },
  {
    category: "Công nghệ tiêu dùng & E-commerce (Digitalization, E-comm & Tech)",
    skills: [
      "Consumer Tech Strategy",
      "E-commerce Growth",
      "Consumer Platform Development",
      "Mini App Business Model",
      "Loyalty and Membership Model",
      "Reward Platform",
      "Consumer Data Platform Concept",
      "ERP Business Application",
      "B2B2C Commerce",
      "D2C Model",
      "Affiliate and Community Commerce"
    ]
  }
];

export const workExperiences: WorkExperience[] = [
  {
    id: "ag_invest",
    role: "Founder / Managing Partner",
    roleEnglish: "Founder & Managing Partner",
    company: "AG Invest / AG Capital Advisory",
    location: "TP. Hồ Chí Minh, Việt Nam",
    period: "2024 – Nay",
    description: "Sáng lập và phát triển AG Invest theo chiến lược định hướng là một nền tảng đầu tư xúc tiến, cố vấn vốn, đồng hành phát triển thương hiệu hỗ trợ doanh thu và tăng trưởng của đối tác chiến lược. Xây dựng AG Capital Advisory với định vị rõ rệt là một 'boutique capital, M&A and governance advisory firm' tinh nhuệ chuyên biệt cho doanh nghiệp tiêu dùng tăng trưởng nhanh tại Việt Nam.",
    responsibilities: [
      "Thiết lập định vị thương hiệu tinh gọn tập trung sâu rộng vào 5 trụ cột năng lực: FMCG, Retail, F&B, Consumer Tech và E-commerce.",
      "Xây dựng và hoàn thiện tinh tế hệ thống kiến trúc gói dịch vụ cao cấp: Fundraising Strategy, Growth Equity Advisory, M&A Advisory, Corporate Governance Advisory, Investor-Ready Materials (Teaser, Pitch Deck, PM), Investor Access, DD & Transaction Support, và kết nối đồng hành sau vòng đầu tư (Beyond-the-Round Value Creation).",
      "Sáng tạo và dẫn dắt gói Corporate Governance Advisory chuyên biệt bao gồm: Đánh giá độ sẵn sàng quản trị (Ready Assessment), Thiết kế cấu trúc hội đồng quản lý phân cấp (Governance Structure Design) và Cố vấn Ban điều hành sau gọi vốn (Post-Investment Board Advisory).",
      "Quy chế và áp dụng thành công mô hình phí tối ưu: kết hợp thấu đáo giữa định kỳ hàng tháng (retainer fee), phí thành công (success fee) và mô hình chuyển dịch thặng dư thành vốn góp cổ phần (Fee-into-Equity).",
      "Tự tay soạn lập các hồ sơ chiến thuật cho đối tác bao gồm: One-pager, Investment Teaser, Company Profile lý tưởng, Pitch Materials, Letterhead hành chính và khung nhận diện truyền thông thương hiệu sang quý.",
      "Tư vấn trực tiếp cho các nhà sáng lập tái định cấu trúc mô hình kinh doanh, chiến lược Route-to-Market quốc gia, chuẩn bị bộ tài liệu thông tin đầy đủ, tháo gỡ điểm nghẽn về cấu trúc quản lý rủi ro và luật điều hành.",
      "Không ngừng mở rộng mạng lưới quan hệ kết nối chất lượng cao giữa các quỹ đầu tư mạo hiểm (VC), Private Equity (PE), Family Offices lớn, giới chuyên gia cao cấp và các tập đoàn hàng hàng đầu ngành bán lẻ trong và ngoài nước."
    ],
    industries: ["Capital Advisory", "M&A", "Corporate Governance", "Investment"]
  },
  {
    id: "nexa",
    role: "Founder / Business Ecosystem Builder",
    roleEnglish: "Founder & Consumer Ecosystem Builder",
    company: "NEXA Consumer Ecosystem",
    location: "TP. Hồ Chí Minh, Việt Nam",
    period: "2024 – Nay",
    description: "Sáng lập và phát triển NEXA Consumer Ecosystem theo mô hình tích hợp đồng quy đột phá giữa Product (sản phẩm), Commerce (thương mại), Community (cộng đồng người dùng), Membership nền tảng và Rewards Platform.",
    responsibilities: [
      "Xây dựng và hoàn tất chuỗi danh mục thiết yếu thuộc hệ sinh thái: FMCG, thực phẩm sạch, đồ uống cà phê, sản phẩm chăm sóc cá nhân (Personal Care), chăm sóc gia dụng (Home Care), và nông sản sấy nguyên vị.",
      "Định hình hướng phát triển sản phẩm tiêu dùng cốt lõi có thương hiệu riêng chất chất lượng cao mang nhãn Mass Premium bền vững (tiêu biểu như gạo đặc sản hữu cơ, cà phê hạt nguyên chất, sữa hạt, trà mật ong organic và nông thủy sản sấy dẻo).",
      "Chỉ đạo thiết kế và phát triển NEXA Mini App (tải trên các mạng cộng đồng lớn) cung cấp cơ chế mua bán tiện ích, nạp điểm tích lũy, khuyến mại lộc, vòng quay may mắn (lucky wheel) và kết nối truyền thông thương hiệu.",
      "Cấu trúc hệ thống thành viên Membership số hóa và chương trình Rewards linh hoạt bằng cơ chế tích điểm, hoàn tiền mặt (cashback), giới thiệu thành viên (Ref / Affiliate) và tặng voucher giữ độ nóng tương tác người dùng.",
      "Lập chiến lược cấu trúc nhãn hiệu trực thuộc hệ sinh thái NEXA đảm bảo khả năng tương thích phát triển độc lập và hỗ trợ cộng hưởng chéo.",
      "Nghiên cứu ứng dụng công nghệ ví tích điểm kỹ thuật số (Reward Token Wallet Concept) tạo động lực mua lặp đi lặp lại tự nhiên và tăng Lifetime Value của tệp khách hàng chung.",
      "Gắn kết và đồng nhất trọn vẹn cả 5 lĩnh vực thực tế (FMCG, Retail, F&B, Consumer Tech, E-commerce) vào trung tâm tích hợp phân tích dữ liệu hành vi tiêu dùng lớn."
    ],
    industries: ["Consumer Tech", "FMCG", "E-commerce", "Retail"]
  },
  {
    id: "umall",
    role: "Chief Executive / Business Operation Lead",
    roleEnglish: "Chief Executive & Business Operation Lead",
    company: "UMALL JSC",
    location: "TP. Hồ Chí Minh, Việt Nam",
    period: "2020 – 2025",
    description: "Tham gia điều hành và dẫn dắt mô hình số hóa phân phối đa ngành B2B2C tiên phong tại Việt Nam, nâng cấp bộ máy bán sỉ FMCG truyền thống chuyển dịch sang mô hình hệ sinh thái tiện ích kết hợp giữa sản phẩm vật lý, App công nghệ, ERP lõi và dịch vụ logistics dặm cuối.",
    responsibilities: [
      "Xác lập toàn cảnh chiến lược kết nối khép kín giữa Nhà sản xuất - Điểm bán lẻ tạp hóa truyền thống - Người tiêu dùng cuối thông qua chu trình phần mềm tối ưu dải dịch vụ.",
      "Thiết kế và đưa vào áp dụng thiết kế 'Kệ UMALL' sáng tạo tại hàng trăm tiệm tạp hóa truyền thống, giúp tái cấu trúc và đổi mới diện mạo điểm bán thực tế, tăng tối đa không gian trưng bày sản phẩm chuẩn và thúc đẩy tăng thêm 15-20% doanh thu cho tiểu thương.",
      "Chuyển đổi số thành công cho các chủ tạp hóa thông qua App UMALL B2B, giúp quản trị hóa hàng tồn kho lẻ, tự động hóa đặt hàng và dự báo dung lượng sức mua thực tế.",
      "Kiến tạo và phát triển bền chắc hạ tầng phân phối đa kênh khổng lồ: kênh truyền thống (GT), đại siêu thị và cửa hàng hiện đại (MT), kênh HORECA và mở rộng chuỗi cửa hàng hiện đại UNI Store cùng điểm cà phê UNI Coffee đồng bộ.",
      "Ấn định cấu trúc dòng doanh thu 3 cột bền vững: Công nghệ (Tech Fee), Trading Margin (Lợi nhuận thương mại phân phối sỉ) và Service Income (Doanh thu khai thác logistics/PR).",
      "Quản lý điều phối chuỗi dịch vụ phân phối dặm cuối toàn diện: dịch vụ cho thuê tổng kho bãi, giao hàng chặng cuối (3PL), thuê lực lượng sales thị trường, thuê mướn trưng bày sản phẩm trưng bày và không gian làm việc coworking tiện nghi.",
      "Trực tiếp soạn thảo và cấu trúc bộ tài liệu gọi vốn đặc biệt (Pitch Book, Financial Projection) hỗ trợ gọi vốn đầu tư thành công qua các giai đoạn từ Angel, Seed đến vòng gọi vốn định chế Series A, VC và Private Equity sừng sỏ.",
      "Đạt số liệu thực tế uy nghiêm: Số hóa kết nối mạng lưới hơn 7.500 tiệm tạp hóa truyền thống, triển khai 300 điểm đặt Kệ UMALL đồng bộ thương hiệu, ra mắt kênh unistore.com.vn sở hữu hơn 1.000 mã dòng sản phẩm FMCG đa dạng và tích hợp chuẩn cơ chế Affiliate CTV trực tuyến rộng khắp."
    ],
    industries: ["Consumer Tech", "FMCG", "Retail Channels", "Logistics"]
  },
  {
    id: "kcoffee",
    role: "Business Development / Brand & Trade Marketing Strategy",
    roleEnglish: "Consultant - Brand & Trade Marketing Strategy",
    company: "Phúc Sinh Consumer Corporation / K Coffee",
    location: "TP. Hồ Chí Minh, Việt Nam",
    period: "2024",
    description: "Được tin tưởng giao vai trò cố vấn cao cấp trực tiếp cho dự án nâng tầm định vị và tái cấu trúc toàn diện hoạt động marketing, thương hiệu và phát triển kênh phân phối FMCG nội địa của thương hiệu cà phê hạt sạch K Coffee.",
    responsibilities: [
      "Nghiên cứu thị trường cà phê nội địa sâu rộng, phân tích điểm mạnh yếu đối thủ trực diện, xác lập hồ sơ phân khúc khách hàng mục tiêu để đổi mới định vị thương hiệu K Coffee.",
      "Định cấu trúc sản phẩm mũi nhọn định hướng thương mại: đóng gói cà phê hòa tan cao cấp, cà phê rang xay nguyên hạt, cà phê phin túi lọc tiện lợi, trà đặc sản vỏ cà phê Cascara và tiêu sọ chất lượng xuất khẩu.",
      "Thiết kế toàn bộ khung chiến lược Trade Marketing chi tiết cho đa phân khúc kênh phân phối: kênh truyền thống GT, kênh hiện đại MT (đại siêu thị Co.opmart, WinMart, Lotte Mart), và phễu tăng trưởng bán lẻ di động trực thuộc chuỗi trải nghiệm AG Shop.",
      "Lập bản đồ kế hoạch truyền thông tích hợp (IMC Plan) và xây dựng kế hoạch thực thi nội dung thương hiệu số dài hạn từ năm 2025 trở đi theo thông điệp 'Cà Phê Sạch Chuẩn Từ Nông Trại'.",
      "Đề xuất xây dựng ngân sách marketing động hiệu quả, tinh gọn các chiến dịch sampling, thiết kế bộ POSM cao cấp cho điểm bán và kích hoạt thương hiệu thực địa.",
      "Xây dựng thành công bản đề cương kế hoạch nâng cấp toàn cục hoạt động của công ty hàng tiêu dùng nhanh (FMCG Company): từ định vị lại năng lực lực lượng bán hàng (Sales Effectiveness), chu trình thu mua (Procurement), chi phí chuỗi cung ứng, hạ định mức hao hụt cho đến cấu trúc chỉ số đánh giá thực tế KPI cho mọi bộ phận quản lý."
    ],
    industries: ["F&B", "Marketing Strategy", "Retail Consulting"]
  },
  {
    id: "teaching",
    role: "Teaching, Academic Mentoring & Executive Education",
    roleEnglish: "Lecturer & Academic Mentor (MBA & Ph.D. Level)",
    company: "Giảng dạy, hướng dẫn nghiên cứu sinh và học viên MBA",
    location: "Việt Nam và quốc tế",
    period: "2004 – Nay",
    description: "Hơn 20 năm cống hiến nghiên cứu học thuật sâu sắc kết hợp đào tạo thực tiễn cao cấp tại nhiều trường đại học hàng đầu trong nước và quốc tế.",
    responsibilities: [
      "Giảng dạy, chia sẻ chuyên sâu về quản trị doanh nghiệp, hoạch định chiếc lược kinh doanh, marketing tích hợp, sales force management, tối ưu hóa chuỗi cung ứng logistics quốc tế, và tư duy lãnh đạo thực chiến cho học viên cao học.",
      "Hướng dẫn nghiên cứu sinh, học viên MBA hoàn tất luận văn, luận án tốt nghiệp và xây dựng các đề tài ứng dụng thiết kế các giải pháp rà soát mô hình kinh doanh đối diện rủi ro.",
      "Tích hợp khéo léo giữa lượng thông tin kinh tế vĩ mô hàn lâm chuẩn mực cùng cẩm nang kinh nghiệm điều hành tích lũy 20 năm thực địa để kiến tạo các case study trực quan và dễ tiếp thu bậc nhất.",
      "Chia sẻ rà soát sâu các dòng trường hợp thực tế từ thương vụ số hóa UMALL, quy trình vận hành chuỗi cà phê lưu động 100+ xe, tối ưu chuỗi thu mua FMCG, rà soát hồ sơ M&A gọi vốn và cố vấn sau đầu tư.",
      "Đào tạo kỹ năng lãnh đạo chiến lược và đổi mới sáng tạo cho các quản lý doanh nghiệp trung cao cấp (Executive Education) chuẩn bị đón nhận dòng vốn mới."
    ],
    industries: ["Executive Management", "Academic Mentoring"]
  },
  {
    id: "itc_group",
    role: "Chief Executive Officer",
    roleEnglish: "Chief Executive Officer",
    company: "ITC Group",
    location: "TP. Hồ Chí Minh, Việt Nam",
    period: "Tháng 07/2018 – Tháng 05/2023",
    description: "Lãnh đạo cao nhất điều khiển toàn diện chiến lược tổng quát, tài chính kinh doanh, hạ tầng sản xuất và chuỗi cung ứng hàng hóa xuất nhập khẩu của tập đoàn đa chuỗi.",
    responsibilities: [
      "Chỉ đạo điều hành tổng quát mọi hoạt động kinh doanh chủ chốt, thiết kế bệ đỡ tăng trưởng nâng thặng dư thắt chặt dòng tiền.",
      "Xây dựng hạn mức mức ngân sách hoạt động năm, thiết lập kỷ luật tài chính tập đoàn nghiêm và tối ưu hóa hệ số thanh khoản biên dòng tiền.",
      "Tập trung đầu tư nâng cấp dải máy dây chuyền công nghiệp, xây dựng quy định kiểm soát chất lượng quy chuẩn (QA/QC) nghiêm túc đạt tiêu chuẩn xuất khẩu châu Âu.",
      "Mở rộng vững chắc hệ thống phân phối FMCG trên nhiều dòng dòng sản phẩm thiết yếu, kết nối mối quan hệ phân phối đại sỉ vùng.",
      "Chỉ đạo đàm phán trực diện và bảo vệ quyền lợi thương mại cho tập đoàn tại các giao dịch liên doanh ký kết quốc tế.",
      "Hình thành văn hóa nhân sự kỉ luật cao, trực tiếp đứng lớp huấn luyện bồi dưỡng đội ngũ quản lý nòng cốt kế cận."
    ],
    industries: ["FMCG", "Executive Management", "Logistics"]
  },
  {
    id: "ori_jsc",
    role: "Chief Executive Officer",
    roleEnglish: "Chief Executive Officer",
    company: "ORI JSC",
    location: "TP. Hồ Chí Minh, Việt Nam",
    period: "Tháng 02/2015 – Tháng 05/2018",
    description: "Điều hành tổng thể bộ máy, trực tiếp xây dựng câu chuyện cấu trúc vốn và xúc tiến định vị doanh nghiệp chinh phục các quỹ đầu tư.",
    responsibilities: [
      "Quy hoạch chiến lược bán buôn bán lẻ hướng tầm dài hạn, bảo vệ và thông duyệt kế hoạch tăng trưởng trước Hội đồng quản trị.",
      "Huy động và gọi vốn thành công cho ORI JSC, mang lại nguồn thặng dư vốn dồi dào củng cố hạ tầng kỹ thuật và nâng bước chuyển mình mở rộng công ty.",
      "Trực tiếp chủ trì hoàn thiện bộ hồ sơ làm việc với nhà đầu tư lớn, thuyết trình giải trình chuẩn xác về mô hình sinh lời, quản lý ngân sách sử dụng vốn kêu gọi và chiến lược tăng trưởng.",
      "Phân rã chỉ số quản trị KPI/OKR đến từng bộ phận điều hành, giám sát gắt gao mốc cam kết tiến độ.",
      "Tuyển mộ và xây dựng đội ngũ Key Persons xuất sắc ở các vị trí Giám đốc Tài chính, Giám đốc Logistics, Giám đốc Kinh doanh Vùng.",
      "Thương đàm các giao kèo đại lý độc quyền lớn với bạn hàng truyền thống, kiểm soát tốt rủi ro cạnh tranh xâm thực thị phần."
    ],
    industries: ["Business Operations", "Capital Advisory"]
  },
  {
    id: "vnp_jsg",
    role: "Managing Director",
    roleEnglish: "Managing Director",
    company: "VNP JSC / VSG",
    location: "TP. Hồ Chí Minh, Việt Nam",
    period: "Tháng 06/2006 – Tháng 05/2016",
    description: "Đóng vai trò điều hành tổng lãnh toàn bộ trung tâm vận hành, trực tiếp thiết lập hệ thống phòng ban thu quốc tế (Procurement Global) và tối ưu chuỗi cung ứng logistics nội địa.",
    responsibilities: [
      "Khởi thảo cẩm nang vận hành chi tiết, thiết lập cơ chế rà soát và kiểm soát nội bộ ngăn chặn thất thoát hiệu nghiệp.",
      "Xây dựng và nâng cấp phòng Mua hàng Procurement chất lượng cao, giám sát kiểm chi ngân sách mua thầu hàng nghìn tỷ đồng mỗi năm.",
      "Mở rộng và chuẩn hóa hệ dữ liệu nhà cung cấp uy tín lớn (Vendor Base) trong nước và quốc tế, tăng vị thế thương lượng để ghìm giá tốt đầu vào.",
      "Dẫn dắt các chiến dịch tối ưu vòng quay tồn kho (DIO), áp dụng phương thức dọn sạch kho thông minh và xử lý thanh khoản nhanh hàng hóa luân chuyển chậm.",
      "Phê duyệt kết quả thẩm định báo cáo khả thi đầu tư dự án (Feasibility Study) phục vụ cho kế hoạch mở rộng mặt bằng bến bãi bãi đỗ chuyển phát dặm cuối."
    ],
    industries: ["Procurement", "Global Sourcing", "Finance & Operations", "Supply Chain Control"]
  },
  {
    id: "operation_fmcg_delivery",
    role: "Kinh nghiệm Vận hành Chuyển phát nhanh, Chuỗi Cà phê & Phân phối",
    roleEnglish: "Logistics, Mobile Coffee Chain & FMCG Distribution Operations",
    company: "Doanh nghiệp Vận tải & Phân phối FMCG liên kết",
    location: "TP. Hồ Chí Minh, Việt Nam",
    period: "Kinh nghiệm thực chiến tích lũy sâu sắc",
    description: "Sở hữu năng lực và kinh nghiệm quản trị khai thác thực nghiệm dày dạn trong nhiều năm vận hành các mảng dịch vụ lõi tiêu dùng dặm cuối.",
    responsibilities: [
      "CHUYỂN PHÁT NHANH (Express Delivery): Định quy trình khai thác bưu cục chuyển phát, thiết lập lộ trình chia chặng cho đội ngũ shipper, quản trị tỷ lệ phát hàng thành công (COD/POD Clearance) và giải tỏa khiếu nại của khách hàng lập tức.",
      "VẬN HÀNH CHUỖI CÀ PHÊ LƯU ĐỘNG (Mobile Coffee Chain): Quản trị toàn chu trình đồng nhất cho trên 100 xe cà phê lưu động phân bổ khắp các trục lộ đắc địa; bao gồm: rà soát ca kíp làm việc, định mức xuất cấp nguyên vật liệu mỗi sáng, kiểm soát hao hụt điểm bán và rà soát báo cáo doanh sô ngày bằng ERP trực quan.",
      "PHÂN PHỐI FMCG & HÓA MỸ PHẨM: Phát triển bền vững hệ thống phân phối đa tầng phủ rộng kênh GT (tiệm tạp hóa, chợ sỉ) và hiện đại MT cho các nhóm sản phẩm hữu ích, bột giặt nước xả, cà phê rang xay, gạo đóng túi sạch.",
      "TỐI ƯU CHI PHÍ: Áp dụng dọn kho khoa học FIFO/LIFO, quản trị bảo dưỡng dải di động và nâng suất vận tải giảm tải chi phí xăng dầu chặng trung chuyển."
    ],
    industries: ["Logistics", "Mobile Retail", "FMCG Distribution", "F&B Operations"]
  },
  {
    id: "tds_co",
    role: "Sales and Marketing Manager",
    roleEnglish: "Sales & Marketing Manager",
    company: "TDS Company Ltd.",
    location: "TP. Hồ Chí Minh, Việt Nam",
    period: "Tháng 10/2005 – Tháng 06/2007",
    description: "Hoạch định chỉ tiêu doanh số xuất sỉ toàn cầu, tiếp thị thương mại định hình vị thế chế tác nội thất thủ công sang trọng của TDS ra các hội chợ đầu lớn thế giới.",
    responsibilities: [
      "Thiết kế kế hoạch tiếp cận và xúc tiến xuất khẩu mộc mỹ nghệ thành công sang các đối tác tầm cỡ tại Nhật Bản, Đức, Anh, Mỹ.",
      "Tổ chức và quản lý toàn quyền khâu trưng bày sản xuất thương mại tại các hội chợ bậc nhất thế giới: Frankfurt (Đức), Koln (Đức), Tokyo (Nhật Bản), Las Vegas (Mỹ), Hong Kong và London (Anh).",
      "Xây dựng đội ngũ nhân sự tiếp thị sỉ thông thuộc thói quen thương mại quốc tế và bản lĩnh thương thảo hợp đồng sỉ giá trị lớn.",
      "Cải tổ hệ thống QA trong sản xuất phối hợp xưởng đóng gói, giảm 15% tỷ lệ phế phẩm nứt vỡ do độ ẩm khi đi đường hàng hải chặng dài.",
      "Thành tựu xuất sắc: Duy trì tăng trưởng doanh thu kiêu hãnh 25% mỗi năm liên tục trọn vẹn nhiệm kỳ."
    ],
    industries: ["Export Sales", "Global Markets", "Trade Marketing"]
  },
  {
    id: "cotec",
    role: "Deputy Director / Assistant to Director",
    roleEnglish: "Deputy Director / Assistant to Director",
    company: "Technical Construction and Building Materials Company — Cotec",
    location: "TP. Hồ Chí Minh, Việt Nam",
    period: "Tháng 10/2003 – Tháng 10/2005",
    description: "Phục trách mảng hỗ trợ đắc lực trực tiếp cho Tổng Giám đốc trong việc quản trị hành chính, kiểm soát vận hành kỹ thuật dây chuyền nghiền nhà máy sản xuất xi măng.",
    responsibilities: [
      "Quản lý kỹ thuật và sửa chữa bảo trì định kỳ dải nghiền xi măng tự động, bám sát nâng cấp tủ PLC điều khiển, an toàn an ninh nhà máy sùng sững.",
      "Giám sát gắt gao tiêu chí tuân thủ pháp lý chính sách môi trường và an toàn quy định sản xuất công nghiệp nặng.",
      "Cố vấn tái cơ cấu quỹ lương thưởng thúc đẩy động cơ thăng tiến công nhân kỹ thuật nòng cốt.",
      "Thành quả lừng lẫy: Cải tiến kỹ thuật nâng công suất thực tế dây chuyền sản xuất lên thêm 25%; trực tiếp đóng góp giúp doanh thu toàn công ty tăng vọt 35% chỉ trong vòng 7 tháng đầu triển khai đổi mới."
    ],
    industries: ["Industrial Manufacturing", "Operational Restructuring"]
  },
  {
    id: "lilama",
    role: "Project Engineer / QA-QC Engineer / Site Engineer",
    roleEnglish: "Project Engineer / QA-QC Engineer / Site Engineer",
    company: "Project Management Board — Lilama Corporation",
    location: "Nhiều tỉnh thành, Việt Nam",
    period: "Tháng 03/2001 – Tháng 10/2003",
    description: "Kỹ sư công trình thực địa, trực tiếp tham gia quản lý giám sát kế hoạch lắp đặt bảo đảm chất lượng tại các siêu dự án năng lượng trọng điểm quốc gia.",
    responsibilities: [
      "Project Engineer tại công trình cơ điện Khí - Điện - Đạm Cà Mau, bám sát các tiến độ xây lắp thiết bị đường ống dẫn chịu áp lớn.",
      "QA/QC Engineer tại dự án điện chu trình hỗn hợp Phú Mỹ III quy mô đầu tư khổng lồ, quản trị chất lượng kỹ thuật hàn chuẩn hóa ASME.",
      "Rà toán bóc tách khối lượng lập ước tính thầu (Pricing, estimation, quotations) phục vụ hoạt động đấu thầu thi công xây dựng tại Lilama 18.",
      "Nhiều năm trực hiện trường site chỉ huy kỹ sư và công nhân thợ hàn lắp đặt tháp bồn chịu tải nặng, cân rotor tháp turbine khổng lồ.",
      "Các siêu dự án công nghiệp quy mô lớn đã hoàn thành nổi bật: Nhà máy xi măng Cotec, Nhà máy nhiệt điện Phú Mỹ 2-2, Nhà máy xi măng Hà Tiên I, Nhà máy Formosa Đồng Nai, Nhà máy gốm sứ Bình Dương, Nhà máy kính nổi Bình Dương."
    ],
    industries: ["Industrial Engineering", "Quality Control"]
  },
  {
    id: "sabeco",
    role: "Graduate Apprentice",
    roleEnglish: "Graduate Apprentice",
    company: "Saigon Beer Brewery Company (SABECO)",
    location: "TP. Hồ Chí Minh, Việt Nam",
    period: "Tháng 12/2000 – Tháng 02/2001",
    description: "Thực tập kỹ thuật xuất sắc, học tập tiếp cận quy trình vận hành chuỗi tủ điện tự động hóa lập trình SCADA tháp chưng cất lên men hiện đại.",
    responsibilities: [
      "Học tập chuyên sâu về PLC điều khiển hệ tháo trạm phân phối điện áp và vận hành dải truyền đóng chai lỏng tự động độ dốc lớn.",
      "Báo cáo đề xuất giải pháp kỹ thuật tối ưu hóa dây chuyền rửa sạch chai bia, được ban quản lý chấm điểm thực tập tuyệt đối."
    ],
    industries: ["F&B Automation", "Manufacturing Systems"]
  }
];

export const projectGroups = [
  {
    id: "ag_cap_as",
    name: "AG Capital Advisory",
    role: "Founder / Managing Partner",
    description: "Boutique capital, M&A and governance advisory firm chuyên sâu cho các doanh nghiệp tiêu dùng tăng trưởng tại Việt Nam.",
    bullets: [
      "Thiết kế toàn bộ khung tài liệu gọi vốn đặc chủng 'Investor-Ready' giúp doanh nghiệp Consumer-Tech tiếp cận mạng lưới quỹ ngoại hiệu quả.",
      "Trực tiếp chủ trì tái thiết thiết kế cấu trúc quản trị công ty (Governance Structure) tiệm cận tiêu chuẩn minh bạch của quỹ lớn cho 3 doanh nghiệp FMCG cỡ trung.",
      "Phát triển và triển khai định dạng thanh toán phí dịch vụ đột phá: kết hợp giữa Retainer, Success Fee và cơ chế Fee-into-Equity thông minh."
    ]
  },
  {
    id: "nexa_system",
    name: "NEXA Consumer Ecosystem",
    role: "Ecosystem Builder & Founder",
    description: "Hệ sinh thái tiêu dùng thế hệ mới giao thoa giữa Product, Commerce, Community và Reward Platform.",
    bullets: [
      "Phát triển ý tưởng token wallet và hệ thống điểm thưởng liên kết liên nhãn hàng (Reward Platform) tạo vòng lặp tiêu dùng gắn bó khách hoàn hảo.",
      "Quản lý quy trình thiết lập, vận hành hệ thống NEXA Mini App mượt mà, đạt tỷ lệ giữ người dùng chất lượng cao.",
      "Tự tay tuyển chọn và định hình nhãn sữa hạt, nông sản sấy, gạo hữu cơ chất lượng cao mang thương hiệu NEXA tiêu dùng trực diện D2C thành tựu."
    ]
  },
  {
    id: "umall_jsc",
    name: "UMALL JSC Project",
    role: "Chief Executive & Business Operation Lead",
    description: "Số hóa kênh truyền thống thông qua mô hình phân phối liên hoàn đa ngành B2B2C quy mô lớn.",
    bullets: [
      "Số hóa thành công mạng lưới bao phủ hơn 7.500 đầu tiệm tạp hóa truyền thống nhờ nỗ lực phổ biến cài đặt App đặt hàng nhanh.",
      "Cơ cấu phát triển thành công 300 điểm đặt Kệ UMALL đồng bộ nhận diện thương hiệu sản phẩm FMCG đắc địa tại TP. HCM.",
      "Tổ chức và thông suốt bộ tài liệu Pitching chuẩn mực hỗ trợ hoàn tất lộ trình gọi vốn các giai đoạn gối đầu từ Thiên Thần đến VC."
    ]
  },
  {
    id: "k_coffee_cons",
    name: "Cố vấn Phúc Sinh / K Coffee",
    role: "Trade Marketing & Business Development Consultant",
    description: "Dự án nâng chất thương hiệu và cải tổ toàn diện hoạt động kinh doanh FMCG trong nước.",
    bullets: [
      "Thiết kế cơ cấu lại bộ máy bán hàng (Sales Effectiveness), chu trình thu mua (Procurement) và thắt chặt kiểm chi ngân sách nới thặng dư doanh thu 18%.",
      "Khai triển chiến dịch Trade Marketing độc đáo cho K Coffee chiếm chỗ trưng bày sắc nét tại các chuỗi đại siêu thị hàng đầu và phủ sóng Lazada/Shopee.",
      "Đưa tệp dòng trà Cascara đặc sản lồng ghép khéo léo vào định vị rực rỡ thu hút khách hàng trẻ quan tâm lối sống xanh tốt lành."
    ]
  },
  {
    id: "ag_invest_port",
    name: "AG Invest",
    role: "Founder & Strategic Investor",
    description: "Nền tảng săn tìm và đồng đầu tư các hạt giống triển vọng mảng Tech-retail và thương mại thiết yếu.",
    bullets: [
      "Tìm kiếm, thẩm xét kỹ lưỡng và trực tiếp rót vốn vườn ươm thế hệ sớm cho các dự án F&B lưu động thiết thực.",
      "Chuyển giao cẩm nang vận hành tinh giản, cố vấn thiết lập hệ thống chấm hiệu suất OKR hỗ trợ đối tác khởi nghiệp vững vàng nội sinh lực."
    ]
  },
  {
    id: "classic_projects",
    name: "UNI Coffee / AG Juice / Consumer Business Projects",
    role: "Director of Operations / General Director",
    description: "Hệ thống quản lý chuỗi xe cà phê lưu động quy mô lớn và mạng lưới sỉ hóa mỹ phẩm thiết yếu.",
    bullets: [
      "Quản trị điều hành trực tiếp sinh lợi ròng cho hệ chuỗi hơn 100 xe đẩy cà phê di động (UNI Coffee) phân bổ khắp các lộ lớn.",
      "Quy chế hóa việc cấp nguyên liệu lẻ, kiểm lượng hao hụt nghiêm khắc và lập báo cáo tài chính ngày chuẩn mực bằng ứng dụng quản lý.",
      "Gắn kết chặt chẽ mạng lưới sỉ mỹ phẩm tẩy rửa gia dụng đạt mức tăng phủ đầy hứa hẹn."
    ]
  }
];

export const education: EducationDetail[] = [
  {
    degree: "Doctor of Philosophy (Ph.D.) in Economics, Management and Data Science",
    institution: "Columbia University in the City of New York, USA",
    year: "2011"
  },
  {
    degree: "Master of Business Administration (MBA)",
    institution: "Columbia University, New York, USA",
    year: "2004"
  },
  {
    degree: "Bachelor of Science (Kỹ sư) in Electrical Engineering - Điện điện tử",
    institution: "Trường Đại học Sư phạm Kỹ thuật TP. Hồ Chí Minh",
    year: "1997 – 2001"
  },
  {
    degree: "Bachelor of Arts in Industrial Management - Quản lý công nghiệp",
    institution: "Trường Đại học Bách khoa - Đại học Quốc gia TP. Hồ Chí Minh",
    year: "1998 – 2002"
  }
];

export const additionalTraining = [
  "Chứng chỉ Action Coach chuyên nghiệp — Action Club, 2015",
  "Khóa học Giám đốc Điều hành chuyên nghiệp (Chief Executive Officer Courses)",
  "Chứng chỉ Nghệ thuật Nói trước công chúng (Public Speaking Certificate)",
  "Chương trình thiết kế kỹ thuật AutoCAD (AutoCAD Program)",
  "Thiết kế và tối ưu trải nghiệm người dùng Web (Web Design)",
  "Đào tạo Phương pháp luận Sáng tạo (Creativity Methodology Training)",
  "Đào tạo Quản trị Dự án Chuyên nghiệp (Project Management Training)",
  "Chứng chỉ chuyên môn Vận hành Hệ thống PLC S7-300 chuyên sâu",
  "Năng lực Quản trị Hệ thống Mạng doanh nghiệp: Windows NT, Windows 2000, Windows Server 2003",
  "Chứng chỉ Quản trị Hành chính văn phòng và Quản trị Nguồn nhân lực",
  "Khóa chuyên sâu Quản trị Dự án Bất động sản (Real Estate Project Management Course)"
];

export const languages = [
  { name: "Tiếng Việt", level: "Bản ngữ" },
  { name: "Tiếng Anh", level: "Good command (Sử dụng thành thạo và chuyên nghiệp)" }
];

export const achievements: ProfessionalAchievement[] = [
  {
    metric: "20+ Năm",
    label: "Kinh nghiệm điều hành & thực chiến",
    description: "Bề dày quản lý phong phú trải rộng từ dự án công nghiệp, sản xuất, chuỗi cung ứng, e-commerce đến tư vấn vốn và M&A thương vụ."
  },
  {
    metric: "7.500+",
    label: "Điểm tạp hóa số hóa tại UMALL",
    description: "Đột phá số hóa tạp hóa truyền thống kết nối trực tiếp chuỗi bán lẻ bằng giải pháp công nghệ App thông minh."
  },
  {
    metric: "100+ Xe",
    label: "Chuỗi xe cà phê lưu động đồng bộ",
    description: "Quy mô quản trị điều hành dải di động phức tạp, đảm bảo quy chuẩn pha chế và rà soát doanh thu chặt chẽ."
  },
  {
    metric: "25% / Năm",
    label: "Tăng trưởng doanh thu đều đặn tại TDS",
    description: "Dẫn dắt thành công hoạt động thương mại xuất khẩu tại các triển lãm lớn tại Đức, Mỹ, Nhật Bản, Anh."
  },
  {
    metric: "35% / 7T",
    label: "Tăng trưởng doanh số tại Cotec Cement",
    description: "Cải tổ bộ máy vận hành và nâng công suất dây chuyền sản xuất xi măng thêm 25% trong thời gian ngắn kỷ lục."
  },
  {
    metric: "PhD / MBA",
    label: "Columbia University (New York)",
    description: "Nền tảng học thuật tinh anh tầm cỡ quốc tế tại Ivy League kết hợp chặt chẽ cùng năng lực vận hành thực chiến."
  }
];

export const developmentFocus: string[] = [
  "Tập trung thúc đẩy toàn diện vai trò Founder & Managing Partner tại AG Capital Advisory để kiến tạo đơn vị tư vấn vốn boutique tinh nhuệ bậc nhất phục vụ doanh nghiệp tiêu dùng tăng trưởng.",
  "Đồng hành lâu dài để hỗ trợ đắc lực doanh nghiệp tiêu dùng trong nước tiếp cận và đón nhận các nguồn vốn chất lượng cao từ thị trường vốn nội địa và khu vực thông qua chuẩn hóa Corporate Governance sâu rộng.",
  "Tin tưởng sâu sắc triết lý: 'Good capital begins with good governance'. Giúp đỡ đắc lực chủ doanh nghiệp củng cố cơ chế thu mua (Procurement), tối ưu chiến lược Route-to-Market, phát triển thương hiệu bền bỉ tạo giá trị thặng dư rực rỡ sau gọi vốn."
];
