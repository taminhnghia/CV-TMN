import { useState, useEffect } from 'react';
import { 
  FileText, 
  Sparkles, 
  Send, 
  Printer, 
  RefreshCw, 
  Check, 
  Users, 
  TrendingUp, 
  Building2,
  Copy,
  ChevronRight
} from 'lucide-react';
import { personalInfo } from '../data';

interface PitchBuilderProps {
  lang?: 'vi' | 'en';
}

export default function PitchBuilder({ lang = 'vi' }: PitchBuilderProps) {
  const [targetType, setTargetType] = useState<string>("vc");
  const [recipientName, setRecipientName] = useState<string>("");
  const [companyName, setCompanyName] = useState<string>("");
  
  // Toggle highlights to append to the letter
  const [includeStoresMet, setIncludeStoresMet] = useState<boolean>(true);
  const [includeCartsMet, setIncludeCartsMet] = useState<boolean>(true);
  const [includeAcademicMet, setIncludeAcademicMet] = useState<boolean>(true);

  // Editable body text
  const [coverLetterBody, setCoverLetterBody] = useState<string>("");

  const templates: Record<string, { subject: string, description: string, body: string }> = lang === 'en' ? {
    vc: {
      subject: "Co-investment and Operational Boardroom Advisory for Consumer-Tech",
      description: "Proposed strategic introduction letter for Venture Capital & Private Equity funds seeking hand-on post-investment value creation.",
      body: "I am writing this to introduce myself as the Founder & Managing Partner of AG Capital Advisory. I have closely followed your fund's prominent expansion in the FMCG, retail and consumer technology sector across Vietnam. Backed by 20+ years of hand-on experience managing retail supply chains, digitizing traditional trade (GT/MT), and accelerating route-to-market networks, I would welcome the opportunity to discuss operational initiatives that could scale the long-term value of your current and future portfolio companies."
    },
    client: {
      subject: "Structuring Operational Competencies and Optimizing Domestic Supply Chains",
      description: "Introductory letter for Consumer Brand Founders & FMCG executives looking to audit raw procurement or streamline channels.",
      body: "With intense inflationary pressure squeezing gross margins, last-mile distribution efficiencies, and salesman productivity across traditional channels, AG Capital Advisory offers customized boardroom strategies to revamp raw procurement, optimize SKU portfolios, and digitize traditional boutiques. Our targets aim to decrease procurement wastes by 15% - 20% while accelerating inventory turnover cycles."
    },
    retail: {
      subject: "Expanding Collaborative Alliances in Mobile Retail & Micro-Fulfillment Avenues",
      description: "Direct introduction letter for retailers looking to deploy smart displays, micro-warehouses, or transient mobile avenues.",
      body: "Leveraging our execution in deploying mobile franchises (100+ units) and digitizing last-mile retail channels (bridging manufacturers directly to neighborhood groceries), we propose strategic partnerships centering smart shelf exhibits and proprietary micro-retailing Apps. This framework elevates customer metrics, unlocks raw microspaces, and diversifies commercial channels."
    }
  } : {
    vc: {
      subject: "Đồng đầu tư và Cố vấn Vận hành danh mục Consumer-Tech",
      description: "Thư ngỏ gửi các Quỹ Venture Capital / Private Equity tìm kiếm đối tác đồng hành chuyên sâu hậu rót vốn.",
      body: "Tôi viết thư này với tư cách là Founder & Managing Partner tại AG Capital Advisory. Tôi được biết Quỹ đang đẩy mạnh giải ngân vào nhóm ngành hàng tiêu dùng (Consumer Goods) kết hợp công nghệ tại Việt Nam. Với hơn 20 năm thực chiến điều khiển các mô hình phân phối, phục vụ chuỗi cung ứng và số hóa kênh bán lẻ truyền thống (GT/MT), tôi rất hy vọng có cơ hội thảo luận về khả năng thúc đẩy giá trị thặng dư dài hạn cho các dự án tiềm năng trong danh mục đầu tư của Quỹ."
    },
    client: {
      subject: "Đề xuất Giải pháp Cải tổ và Tối ưu Chuỗi cung ứng FMCG nội địa",
      description: "Thư ngỏ gửi các Doanh nghiệp Tiêu dùng, sếp FMCG cần tái cấu trúc phòng ban và tối ưu giá vốn bán lẻ.",
      body: "Nhận thấy thị trường tiêu dùng thiết yếu nội địa đang chịu sức ép lớn về chi phí phân phối dặm cuối và hiệu quả lực lượng sales thị trường, AG Capital Advisory trân trọng gửi tới Ban Điều Hành phương án tái cấu trúc toàn diện cơ chế mua hàng (Procurement), chuẩn hóa dải sản phẩm thương hiệu và nâng cấp số hóa điểm bán. Mục tiêu giúp tối ưu ít nhất 15% - 20% định mức hao hụt ròng và tăng chu kỳ quay vòng hàng lưu kho."
    },
    retail: {
      subject: "Hợp tác Phát triển Hệ sinh thái Tiêu dùng & Mobile Retail dặm cuối",
      description: "Thư ngỏ gửi đối tác mong muốn mở rộng điểm bán kệ trưng bày thông minh hoặc chuỗi ẩm thực di động.",
      body: "Với thế mạnh vận hành trực tiếp các chuỗi điểm bán quy mô đồng bộ và hệ sinh thái số hóa kênh phân phối dặm cuối (kết nối trực tiếp nhà sản xuất tới tiểu thương tạp hóa), chúng tôi đề xuất chiến lược triển khai lắp đặt hệ thống kệ thông minh (Kệ trưng bày tích hợp Mini App) nhằm tăng trưởng trải nghiệm người dùng lặp lại, tối ưu không gian siêu nhỏ và đa dạng hóa dòng doanh thu."
    }
  };

  useEffect(() => {
    setRecipientName(lang === 'en' ? "Board of Directors" : "Ban Điều Hành Quỹ Đầu Tư");
    setCompanyName(lang === 'en' ? "Global Venture Partners" : "BinaVC Opportunities Fund");
  }, [lang]);

  // Update letter template when targetType or names change
  useEffect(() => {
    const selected = templates[targetType];
    if (selected && recipientName && companyName) {
      let text = `${lang === 'en' ? "Attn:" : "Kính gửi:"} ${recipientName} — ${companyName}\n\n`;
      text += `${selected.body}\n\n`;
      text += `${lang === 'en' ? "Below are some of my distinct leadership credentials that could drive results for your business:" : "Dưới đây là một số chỉ số năng lực điều hành thực lĩnh tiêu biểu tôi mong muốn đóng góp cho tổ chức:"}\n`;
      
      setCoverLetterBody(text);
    }
  }, [targetType, recipientName, companyName]);

  const resetTemplate = () => {
    const selected = templates[targetType];
    if (selected) {
      let text = `${lang === 'en' ? "Attn:" : "Kính gửi:"} ${recipientName} — ${companyName}\n\n`;
      text += `${selected.body}\n\n`;
      text += `${lang === 'en' ? "Below are some of my distinct leadership credentials that could drive results for your business:" : "Dưới đây là một số chỉ số năng lực điều hành thực lĩnh tiêu biểu tôi mong muốn đóng góp cho tổ chức:"}\n`;
      setCoverLetterBody(text);
    }
  };

  const [copySuccess, setCopySuccess] = useState<boolean>(false);
  const handleCopyText = async () => {
    const fullText = buildFullPreviewText();
    try {
      await navigator.clipboard.writeText(fullText);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    } catch (err) {
      console.error("Failed to copy", err);
    }
  };

  const buildFullPreviewText = () => {
    let result = coverLetterBody + "\n";
    if (includeStoresMet) {
      result += `- ${lang === 'en' ? "Digitized 7,500+ traditional trade grocers and deployed 300 UMALL smart display modules." : "Số hóa hơn 7.500 tiệm tạp hóa truyền thống và lắp đặt 300 Kệ UMALL đồng bộ."}\n`;
    }
    if (includeCartsMet) {
      result += `- ${lang === 'en' ? "Orchestrated mobile retail strategic supply paths with 100+ coffee carriages." : "Điều phối chiến lược & kiểm soát vận hành thực tế chuỗi cà phê lưu động hơn 100 xe."}\n`;
    }
    if (includeAcademicMet) {
      result += `- ${lang === 'en' ? "Columbia University strategy MBA and Doctorate in Economics with data science orientation." : "Đào tạo Tiến sĩ Kinh tế & Thạc sĩ Quản trị Kinh doanh (MBA) tại Columbia University (Ivy League, New York)."}\n`;
    }
    result += `\n${
      lang === 'en' 
        ? "I look forward to your valuable response to set up a brief boardroom connection.\n\nRespectfully,\nTa Minh Nghia\nFounder, AG Capital Advisory" 
        : "Rất mong nhận được phản hồi từ Anh/Chị để thiết lập cuộc hẹn boardroom trực tuyến thảo luận cụ thể.\n\nTrân trọng,\nTạ Minh Nghĩa\nFounder, AG Capital Advisory"
    }\nPhone: ${personalInfo.phone}`;
    return result;
  };

  const triggerPrintCvUnion = () => {
    window.print();
  };

  return (
    <div className="space-y-12 font-sans text-[#1a1a1a]">
      {/* Introduction Card */}
      <section className="bg-white border-2 border-neutral-900 p-8 rounded-none shadow-[4px_4px_0px_0px_#9a7d44] space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-neutral-100 border border-neutral-300 text-[#1a1a1a] text-xs font-mono font-bold tracking-widest uppercase">
          BOARD-READY DOCUMENT GENERATOR
        </div>
        <h2 className="text-2xl md:text-3xl font-serif font-black text-neutral-900 leading-tight uppercase mr-auto pb-1">
          {lang === 'vi' ? "Trình Tạo Thư Ngỏ & Hồ Sơ Phái Cử Ban Quản Trị" : "Executive Proposal & Cover Letter Generator"}
        </h2>
        <p className="text-neutral-600 text-xs md:text-sm leading-relaxed font-sans text-justify font-medium">
          {lang === 'vi' 
            ? "Công cụ thiết kế dành riêng cho ông Tạ Minh Nghĩa để soạn lập nhanh các thư từ ngỏ đối ngoại, giới thiệu ngắn về AG Capital Advisory trước khi đính kèm CV đầy đủ bên dưới. Khi in hoặc chuyển xuất sang PDF, bản Thư ngỏ này sẽ được tự động dàn trang đứng trước bản CV, tạo thành một bộ hồ sơ Thỏa thuận (Proposal) vô cùng chỉn chu gửi đối tác."
            : "Custom application module for Mr. Ta Minh Nghia to execute dynamic introductory letters for external outreach. Upon exporting or printing to PDF, this introductory memo dynamically renders at the very front of the physical CV document, formulating a comprehensive, highly corporate portfolio packet."}
        </p>
      </section>

      {/* Builder Core Grid */}
      <section className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Input Parameters Config Panel */}
        <div className="lg:col-span-5 bg-white border-2 border-neutral-900 p-6 rounded-none shadow-[4px_4px_0px_0px_#1a1a1a] space-y-5">
          <h3 className="text-xs font-mono font-bold text-neutral-400 uppercase tracking-widest border-b-2 border-neutral-900 pb-2 flex items-center gap-2">
            <RefreshCw size={14} className="text-[#9a7d44] animate-spin" style={{ animationDuration: '6s' }} /> 
            {lang === 'vi' ? "Thông Tin Khách Nhận Thư" : "Recipient Information Config"}
          </h3>

          {/* Recipient Type Choice Tabs */}
          <div className="space-y-1.5">
            <span className="block text-xs font-mono font-bold text-neutral-400 uppercase tracking-wider">
              {lang === 'vi' ? "Tệp Đối Tác Mục Tiêu" : "Target Recipient Profile"}
            </span>
            <div className="grid grid-cols-3 gap-1 bg-neutral-100 p-1 rounded-none border border-neutral-300">
              <button
                onClick={() => setTargetType("vc")}
                className={`py-2.5 text-[10px] md:text-xs font-bold rounded-none transition-all uppercase tracking-wider cursor-pointer ${
                  targetType === "vc" ? "bg-neutral-900 text-white shadow-[2px_2px_0px_0px_#9a7d44]" : "text-neutral-500 hover:text-neutral-800 font-sans"
                }`}
              >
                VC/PE
              </button>
              <button
                onClick={() => setTargetType("client")}
                className={`py-2.5 text-[10px] md:text-xs font-bold rounded-none transition-all uppercase tracking-wider cursor-pointer ${
                  targetType === "client" ? "bg-neutral-900 text-white shadow-[2px_2px_0px_0px_#9a7d44]" : "text-neutral-500 hover:text-neutral-800 font-sans"
                }`}
              >
                {lang === 'vi' ? "Doanh Nghiệp" : "Enterprise"}
              </button>
              <button
                onClick={() => setTargetType("retail")}
                className={`py-2.5 text-[10px] md:text-xs font-bold rounded-none transition-all uppercase tracking-wider cursor-pointer ${
                  targetType === "retail" ? "bg-neutral-900 text-white shadow-[2px_2px_0px_0px_#9a7d44]" : "text-neutral-500 hover:text-neutral-800 font-sans"
                }`}
              >
                {lang === 'vi' ? "Bán Lẻ" : "Retail/GT"}
              </button>
            </div>
            <p className="text-[10px] text-neutral-500 font-sans italic pt-1.5 leading-normal">
              {templates[targetType]?.description}
            </p>
          </div>

          {/* Text Input Fields */}
          <div className="space-y-4">
            <div className="space-y-1">
              <label className="block text-xs font-mono font-bold text-neutral-400 uppercase tracking-wider">
                {lang === 'vi' ? "Chức Danh Người Nhận" : "Recipient Authority Title"}
              </label>
              <input 
                type="text" 
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                className="w-full text-xs px-3 py-2.5 bg-neutral-50 rounded-none border-2 border-neutral-900 focus:outline-none focus:ring-1 focus:ring-[#9a7d44] font-sans font-medium"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-mono font-bold text-neutral-400 uppercase tracking-wider">
                {lang === 'vi' ? "Tên Đơn Vị / Tổ Chức Nhận" : "Target Institution Name"}
              </label>
              <input 
                type="text" 
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="w-full text-xs px-3 py-2.5 bg-neutral-50 rounded-none border-2 border-neutral-900 focus:outline-none focus:ring-1 focus:ring-[#9a7d44] font-sans font-medium"
              />
            </div>
          </div>

          {/* Quick Stats Appending Checklist */}
          <div className="space-y-2 pt-2 border-t-2 border-neutral-900">
            <span className="block text-xs font-mono font-bold text-neutral-400 uppercase mb-2 tracking-wider">
              {lang === 'vi' ? "Chỉ Số Năng Lực Muốn Chèn Vào Thư" : "Core Success Indicators to Append"}
            </span>
            <div className="space-y-2">
              <label className="flex items-center gap-2.5 p-3 rounded-none bg-neutral-50 hover:bg-neutral-100 border-2 border-neutral-900 text-xs text-neutral-700 cursor-pointer transition-colors font-sans w-full">
                <input 
                  type="checkbox" 
                  checked={includeStoresMet} 
                  onChange={(e) => setIncludeStoresMet(e.target.checked)}
                  className="rounded-none border-neutral-400 text-[#9a7d44] focus:ring-0 shrink-0 cursor-pointer accent-[#9a7d44]"
                />
                <div>
                  <span className="font-extrabold text-neutral-900 block leading-tight">
                    {lang === 'vi' ? "7.500+ Điểm Bán Tạp Hóa (UMALL)" : "7,500+ Digital Grocery Outlets"}
                  </span>
                  <span className="text-[10px] text-neutral-400 block mt-0.5 leading-normal font-medium">
                    {lang === 'vi' ? "Thể hiện kỹ năng số hóa kênh truyền thống dặm cuối" : "Showcase traditional trade digitizing capabilities"}
                  </span>
                </div>
              </label>

              <label className="flex items-center gap-2.5 p-3 rounded-none bg-neutral-50 hover:bg-neutral-100 border-2 border-neutral-900 text-xs text-neutral-700 cursor-pointer transition-colors font-sans w-full">
                <input 
                  type="checkbox" 
                  checked={includeCartsMet} 
                  onChange={(e) => setIncludeCartsMet(e.target.checked)}
                  className="rounded-none border-neutral-400 text-[#9a7d44] focus:ring-0 shrink-0 cursor-pointer accent-[#9a7d44]"
                />
                <div>
                  <span className="font-extrabold text-neutral-900 block leading-tight">
                    {lang === 'vi' ? "100+ Xe Cà Phê Lưu Động Đồng Bộ" : "100+ Managed Mobile Coffee Units"}
                  </span>
                  <span className="text-[10px] text-neutral-400 block mt-0.5 leading-normal font-medium">
                    {lang === 'vi' ? "Thể hiện kỹ năng tối ưu quản lý trưng bày dải di động phức tạp" : "Showcase mobile retail supply path coordination"}
                  </span>
                </div>
              </label>

              <label className="flex items-center gap-2.5 p-3 rounded-none bg-neutral-50 hover:bg-neutral-100 border-2 border-neutral-900 text-xs text-neutral-700 cursor-pointer transition-colors font-sans w-full">
                <input 
                  type="checkbox" 
                  checked={includeAcademicMet} 
                  onChange={(e) => setIncludeAcademicMet(e.target.checked)}
                  className="rounded-none border-neutral-400 text-[#9a7d44] focus:ring-0 shrink-0 cursor-pointer accent-[#9a7d44]"
                />
                <div>
                  <span className="font-extrabold text-neutral-900 block leading-tight font-sans">
                    {lang === 'vi' ? "Tiến Sĩ Kinh Tế Columbia University" : "Columbia Doctorate Degree"}
                  </span>
                  <span className="text-[10px] text-neutral-400 block mt-0.5 leading-normal font-medium">
                    {lang === 'vi' ? "Khẳng định học thuật Ivy League đỉnh cao (New York)" : "Highlight academic rigors at Ivy League New York"}
                  </span>
                </div>
              </label>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
               onClick={resetTemplate}
              className="py-2.5 rounded-none border-2 border-neutral-900 text-[#1a1a1a] bg-white hover:bg-[#fafaf9] text-xs font-mono font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all cursor-pointer"
            >
              {lang === 'vi' ? "Reset Thư" : "Reset Draft"}
            </button>
            <button
              onClick={handleCopyText}
              className="py-2.5 rounded-none bg-neutral-950 text-white hover:bg-neutral-900 text-xs font-mono font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-[2px_2px_0px_0px_#9a7d44]"
            >
              {copySuccess ? <Check size={14} className="text-green-400 animate-bounce" /> : <Copy size={14} />}
              {copySuccess ? (lang === 'vi' ? "Đã Sao Chép!" : "Copied!") : (lang === 'vi' ? "Sao Chép" : "Copy text")}
            </button>
          </div>
        </div>

        {/* Paper Preview Sheet Panel */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-[#fdfdfc] border-2 border-neutral-900 rounded-none p-8 md:p-10 relative overflow-hidden shadow-[4px_4px_0px_0px_#9a7d44]">
            {/* Elegant Background Letterhead Watermark */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-neutral-900/[0.01] pointer-events-none"></div>
            
            {/* Executive Letterhead Header */}
            <div className="border-b-2 border-neutral-900 pb-5 mb-6 flex justify-between items-start">
              <div>
                <h4 className="font-serif font-black tracking-tight text-neutral-900 text-xl uppercase leading-none">
                  {lang === 'vi' ? "Tạ Minh Nghĩa" : "Ta Minh Nghia"}
                </h4>
                <span className="text-[9px] font-mono font-black text-[#9a7d44] tracking-widest uppercase mt-2.5 block">
                  FOUNDER &bull; MANAGING PARTNER &bull; EXECUTIVE CAPITAL ADVISOR
                </span>
              </div>
              <div className="text-right text-[8px] font-mono text-neutral-400 leading-normal font-bold">
                <span>PHU NHUAN DISTRICT, HO CHI MINH CITY</span><br />
                <span>taminhnghia.com@gmail.com | +84 91 331 9912</span>
              </div>
            </div>

            {/* Editable Content Area - Interactive styled as letter */}
            <div className="space-y-4 text-xs md:text-sm text-neutral-800 leading-relaxed font-sans text-justify">
              <div className="space-y-1.5 text-neutral-400 font-mono text-[9px] font-bold uppercase tracking-wider mb-2">
                <span>{lang === 'vi' ? "CHỦ ĐỀ" : "SUBJECT"}: {templates[targetType]?.subject?.toUpperCase()}</span>
              </div>

              <textarea 
                value={coverLetterBody}
                onChange={(e) => setCoverLetterBody(e.target.value)}
                className="w-full text-xs md:text-sm text-neutral-850 border-none p-0 focus:ring-0 bg-transparent resize-none leading-relaxed text-justify font-sans focus:outline-none min-h-[160px] cursor-text font-medium"
                rows={8}
                placeholder={lang === 'vi' ? "Nội dung thư ngỏ..." : "Introductory letter content..."}
              />

              {/* Dynamic Metric Inlays */}
              <div className="my-4 p-4 bg-neutral-50 border-2 border-neutral-900 rounded-none space-y-2.5 animate-fadeIn no-print shadow-[2px_2px_0px_0px_#1a1a1a]">
                {includeStoresMet && (
                  <div className="flex gap-2.5 items-start text-xs text-neutral-750 font-sans leading-relaxed">
                    <Check size={14} className="text-[#9a7d44] mt-0.5 shrink-0" />
                    <span>
                      {lang === 'vi' 
                        ? <><strong>Mạng lưới B2B2C tạp hóa:</strong> Số hóa hơn 7.500 tiệm tạp hóa truyền thống, lắp đặt 300 Kệ UMALL đồng bộ.</>
                        : <><strong>B2B2C Retail Network:</strong> Digitized 7,500+ neighborhood groceries and deployed 300 UMALL smart displays.</>}
                    </span>
                  </div>
                )}

                {includeCartsMet && (
                  <div className="flex gap-2.5 items-start text-xs text-neutral-750 font-sans leading-relaxed">
                    <Check size={14} className="text-[#9a7d44] mt-0.5 shrink-0" />
                    <span>
                      {lang === 'vi' 
                        ? <><strong>Quy mô Mobile Retail:</strong> Quản trị dải lưu động quy mô lớn với hơn 100 xe cà phê hoạt động đồng bộ.</>
                        : <><strong>Mobile Retail Footprint:</strong> Orchestrated 100+ mobile coffee units operating seamlessly.</>}
                    </span>
                  </div>
                )}

                {includeAcademicMet && (
                  <div className="flex gap-2.5 items-start text-xs text-neutral-750 font-sans leading-relaxed">
                    <Check size={14} className="text-[#9a7d44] mt-0.5 shrink-0" />
                    <span>
                      {lang === 'vi' 
                        ? <><strong>Trình độ Học thuật:</strong> Thạc sĩ Quản trị Kinh doanh (MBA) & Tiến sĩ (Ph.D) tại Columbia University (New York).</>
                        : <><strong>Ivy Scholarship:</strong> Strategy MBA & Doctorate degree holder from Columbia University in New York.</>}
                    </span>
                  </div>
                )}
              </div>

              {/* PDF representation of appended list (static, because in printed letters it must format as clean list items) */}
              <ul className="hidden print:block list-disc pl-5 my-4 space-y-1.5 text-xs text-neutral-900 font-sans text-justify">
                {includeStoresMet && (
                  <li>
                    {lang === 'vi' 
                      ? "Số hóa hơn 7.500 tiệm tạp hóa truyền thống, lắp đặt 300 Kệ UMALL đồng bộ." 
                      : "Digitized 7,500+ traditional trade small grocery stores across South Vietnam."}
                  </li>
                )}
                {includeCartsMet && (
                  <li>
                    {lang === 'vi' 
                      ? "Quản trị dải bán lẻ di động lớn cùng hơn 100 xe cà phê lưu động." 
                      : "Operated large-scale retail avenues with 100+ unified mobile carriages."}
                  </li>
                )}
                {includeAcademicMet && (
                  <li>
                    {lang === 'vi' 
                      ? "Tiến sĩ Kinh tế & Thạc sĩ Quản trị Kinh doanh (MBA) tại Columbia University (New York, Mỹ)." 
                      : "Ph.D. in Economics & Columbia MBA strategy graduate (New York, USA)."}
                  </li>
                )}
              </ul>

              <div className="space-y-1 pt-4 font-sans font-medium leading-relaxed">
                <p>
                  {lang === 'vi' 
                    ? "Rất mong nhận được phản hồi từ Anh/Chị để thống nhất lịch hẹn trao đổi trực tiếp."
                    : "I highly look forward to your valuable response to schedule an explanatory conversation."}
                </p>
                <p className="mt-4">
                  {lang === 'vi' 
                    ? "Kính chúc Anh/Chị dồi dào sức khỏe và gặt hái nhiều thắng lợi mới."
                    : "Wishing you robust health and continued leadership feats."}
                </p>
              </div>

              <div className="pt-6 flex justify-between items-end border-t border-neutral-150">
                <div className="text-[9px] font-mono text-neutral-400 font-bold">
                  <span>AG CAPITAL ADVISORY PROTOCOL SYSTEM &bull; v1.0</span>
                </div>
                <div className="text-right space-y-1 font-sans">
                  <p className="text-neutral-500 italic text-xs font-serif">
                    {lang === 'vi' ? "Ký tên" : "Respectfully yours"}
                  </p>
                  <p className="font-serif font-black text-neutral-900 leading-none uppercase tracking-wide">
                    {lang === 'vi' ? "Tạ Minh Nghĩa" : "Ta Minh Nghia"}
                  </p>
                  <span className="text-[9px] text-[#9a7d44] font-mono font-black block mt-1 uppercase">
                    Managing Partner, AG Invest
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center font-sans">
            <button
              onClick={triggerPrintCvUnion}
              className="px-6 py-3 rounded-none bg-neutral-950 text-[#9a7d44] hover:bg-neutral-900 border-2 border-neutral-950 text-xs font-serif font-black tracking-widest uppercase transition-all shadow-[3px_3px_0px_0px_#9a7d44] flex items-center justify-center gap-2 mx-auto cursor-pointer"
            >
              <Printer size={15} /> 
              {lang === 'vi' ? "In Thư Ngỏ kèm CV Đầy Đủ (PDF)" : "Print Cover Memo with Entire CV (PDF)"}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
