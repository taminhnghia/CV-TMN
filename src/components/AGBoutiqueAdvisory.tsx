import { useState } from 'react';
import { 
  ShieldCheck, 
  Sparkles, 
  Coins, 
  Percent, 
  Briefcase, 
  DollarSign, 
  Settings2, 
  FileText, 
  Building, 
  CheckCircle, 
  ArrowRight, 
  Calculator,
  ChevronRight,
  Info,
  Users,
  Award,
  AlertTriangle,
  Check,
  MapPin,
  MessageSquare,
  Calendar,
  Lock,
  Scale,
  List,
  BookOpen
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AGBoutiqueAdvisoryProps {
  lang?: 'vi' | 'en';
}

export default function AGBoutiqueAdvisory({ lang = 'vi' }: AGBoutiqueAdvisoryProps) {
  // Navigation tabs matching the 18 chapters grouped into 5 strategic pillars
  const [activeTab, setActiveTab] = useState<number>(0);
  
  // Local document language toggle (user can compare EN/VI easily in boardroom view)
  const [docLang, setDocLang] = useState<'vi' | 'en'>(lang);

  // Custom progressive success fee calculator state
  const [dealSizeInput, setDealSizeInput] = useState<number>(120); // default 120 Billion VND
  const [calcStage, setCalcStage] = useState<'Pre-Seed' | 'Seed' | 'Series A' | 'Series B' | 'Series C-D' | 'M&A'>('Series A');
  const [customAdvisoryDays, setCustomAdvisoryDays] = useState<number>(6); // month retainer duration
  const [hasGovOption, setHasGovOption] = useState<boolean>(false);
  const [showInvoiceMemo, setShowInvoiceMemo] = useState<boolean>(true);

  // Progressive tiered calculator logic based on Chapter 8 of Knowledge Document v3.0
  const calculateProgressiveFee = (dealSize: number) => {
    let remaining = dealSize;
    let totalFee = 0;
    const breakdown: { tier: string; rate: number; portion: number; fee: number }[] = [];

    // Tier 1: Up to 5 Billion (7.0%)
    const t1Portion = Math.min(remaining, 5);
    const t1Fee = t1Portion * 0.07;
    if (t1Portion > 0) {
      breakdown.push({ 
        tier: docLang === 'vi' ? 'Bậc 1: Đến 5 tỷ' : 'Tier 1: Up to 5B', 
        rate: 7.0, 
        portion: t1Portion, 
        fee: t1Fee 
      });
      totalFee += t1Fee;
      remaining -= t1Portion;
    }

    // Tier 2: 5 - 20 Billion (5.0%)
    if (remaining > 0) {
      const t2Portion = Math.min(remaining, 15);
      const t2Fee = t2Portion * 0.05;
      breakdown.push({ 
        tier: docLang === 'vi' ? 'Bậc 2: Từ 5 đến 20 tỷ (phần 15 tỷ)' : 'Tier 2: 5B to 20B (15B portion)', 
        rate: 5.0, 
        portion: t2Portion, 
        fee: t2Fee 
      });
      totalFee += t2Fee;
      remaining -= t2Portion;
    }

    // Tier 3: 20 - 100 Billion (3.0%)
    if (remaining > 0) {
      const t3Portion = Math.min(remaining, 80);
      const t3Fee = t3Portion * 0.03;
      breakdown.push({ 
        tier: docLang === 'vi' ? 'Bậc 3: Từ 20 đến 100 tỷ (phần 80 tỷ)' : 'Tier 3: 20B to 100B (80B portion)', 
        rate: 3.0, 
        portion: t3Portion, 
        fee: t3Fee 
      });
      totalFee += t3Fee;
      remaining -= t3Portion;
    }

    // Tier 4: 100 - 300 Billion (1.5%)
    if (remaining > 0) {
      const t4Portion = Math.min(remaining, 200);
      const t4Fee = t4Portion * 0.015;
      breakdown.push({ 
        tier: docLang === 'vi' ? 'Bậc 4: Từ 100 đến 300 tỷ (phần 200 tỷ)' : 'Tier 4: 100B to 300B (200B portion)', 
        rate: 1.5, 
        portion: t4Portion, 
        fee: t4Fee 
      });
      totalFee += t4Fee;
      remaining -= t4Portion;
    }

    // Tier 5: Over 300 Billion (1.0%)
    if (remaining > 0) {
      const t5Portion = remaining;
      const t5Fee = t5Portion * 0.01;
      breakdown.push({ 
        tier: docLang === 'vi' ? 'Bậc 5: Trên 300 tỷ' : 'Tier 5: Beyond 300B', 
        rate: 1.0, 
        portion: t5Portion, 
        fee: t5Fee 
      });
      totalFee += t5Fee;
    }

    const effectiveRate = dealSize > 0 ? (totalFee / dealSize) * 100 : 0;
    return { totalFee, effectiveRate, breakdown };
  };

  // Get estimated retainer fee and duration based on deal size input
  const getRetainerByDealSize = (dealSize: number) => {
    if (dealSize < 5) {
      return { fee: 30000000, duration: "4 - 6", label: "Pre-Seed" };
    } else if (dealSize < 20) {
      return { fee: 50000000, duration: "5 - 6", label: "Seed" };
    } else if (dealSize < 100) {
      return { fee: 100000000, duration: "6 - 9", label: "Series A-B" };
    } else if (dealSize < 300) {
      return { fee: 150000000, duration: "9 - 12", label: "Series B-C" };
    } else {
      return { fee: 250000000, duration: "12 - 18", label: "Series C-D / M&A" }; // Median for 200-300M range
    }
  };

  const currentRetValues = getRetainerByDealSize(dealSizeInput);
  const resultFees = calculateProgressiveFee(dealSizeInput);

  // Group chapters into 5 thematic pillars
  const pillars = [
    {
      id: 0,
      titleVi: "I. KIẾN TRÚC & DNA THƯƠNG HIỆU",
      titleEn: "I. BRAND ARCHITECTURE & DNA",
      chapters: ["CH 1. Hệ sinh thái & Brand", "CH 2. Tầm nhìn & Business DNA", "CH 3. 5 Giá trị cốt lõi"]
    },
    {
      id: 1,
      titleVi: "II. KHÁCH HÀNG & 8 DỊCH VỤ CỐT LÕI",
      titleEn: "II. TARGETS & 8 SERVICES",
      chapters: ["CH 4. Ngành trọng tâm & Deal size", "CH 5. 8 Nhóm dịch vụ v3.0", "CH 6. Tư vấn Quản trị chuyên sâu (Governance)"]
    },
    {
      id: 2,
      titleVi: "III. DEAL LỚN & VẬN HÀNH SOP",
      titleEn: "III. BIG DEALS & OPERATIONAL SOP",
      chapters: ["CH 7. M&A & Growth Equity", "CH 8. Quy trình vận hành 10 bước", "CH 9. Đội ngũ & Vai trò ISO 9001"]
    },
    {
      id: 3,
      titleVi: "IV. MÔ HÌNH PHÍ & TÍNH TOÁN PRO",
      titleEn: "IV. TRUSTED FEES & PRO CALCULATOR",
      chapters: ["CH 10. Thang phí 3 lớp chính thức", "CH 11. Bảng tính phí lũy tiến thực tế", "CH 12. Lộ trình chiến lược 3 năm"]
    },
    {
      id: 4,
      titleVi: "V. TIÊU CHUẨN & TUÂN THỦ PHÁP LÝ",
      titleEn: "V. STANDARDS & REGULATORY COMPLIANCE",
      chapters: ["CH 13. Hệ thống tài liệu phân vùng", "CH 14. Brand Voice (Nên & Tránh)", "CH 15. Aesthetic & Quy chuẩn viết", "CH 16. Quy tắc pháp lý rà soát", "CH 17. Từ điển viết tắt", "CH 18. Cấu trúc Company Profile"]
    }
  ];

  return (
    <div className="space-y-10 selection:bg-[#9a7d44]/20 selection:text-neutral-900">
      
      {/* Top Elite Boardroom Header Panel */}
      <section className="bg-neutral-950 text-white border-2 border-neutral-950 rounded-none p-6 md:p-10 relative overflow-hidden shadow-[4px_4px_0px_0px_#9a7d44]">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#9a7d44] opacity-5 filter blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-neutral-900 opacity-20 filter blur-3xl pointer-events-none"></div>

        <div className="relative z-10 space-y-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-neutral-900 border border-neutral-850 text-[10px] font-mono tracking-widest text-[#9a7d44] font-bold uppercase rounded-none">
                <Lock size={11} className="text-amber-500" />
                {docLang === 'vi' ? "TÀI LIỆU NĂNG LỰC NỘI BỘ V3.0 • BẢO MẬT" : "INTERNAL KNOWLEDGE DOSSIER V3.0 • SECURE"}
              </span>
              <h2 className="text-3xl md:text-4xl font-serif font-black tracking-tight text-white uppercase leading-none mt-2">
                AG CAPITAL ADVISORY
              </h2>
              <span className="block text-xs font-serif italic text-neutral-400 font-bold">
                {docLang === 'vi' ? "Vượt qua một vòng gọi vốn — Cố vấn cấu trúc vốn & Quản trị hội đồng" : "Beyond the round — Boutique capital, M&A and executive governance advisor"}
              </span>
            </div>

            {/* In-dossier Language Toggle */}
            <div className="flex rounded-none border border-neutral-800 bg-neutral-900 p-0.5 text-xs font-bold shadow-xs">
              <button 
                onClick={() => setDocLang('vi')}
                className={`px-3 py-1.5 transition-all rounded-none cursor-pointer uppercase font-mono text-[10px] ${
                  docLang === 'vi' 
                    ? "bg-amber-500 text-neutral-950 font-black" 
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                TIẾNG VIỆT
              </button>
              <button 
                onClick={() => setDocLang('en')}
                className={`px-3 py-1.5 transition-all rounded-none cursor-pointer uppercase font-mono text-[10px] ${
                  docLang === 'en' 
                    ? "bg-amber-500 text-neutral-950 font-black" 
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                ENGLISH
              </button>
            </div>
          </div>

          <p className="text-neutral-300 text-xs md:text-sm leading-relaxed font-sans text-justify max-w-4xl pt-2 border-t border-neutral-900">
            {docLang === 'vi' 
              ? "Đây là hệ thống cơ sở dữ liệu tri thức toàn diện chuẩn hóa v3.0 của AG Capital Advisory (quản lý bởi AG Invest). Bản ghi đóng vai trò nguồn huấn luyện cho Custom GPT, nhân sự hội đồng và hoạch định SOP nội bộ, phản ánh đầy đủ lộ trình mở rộng quy mô hợp tác từ Pre-Seed lên đến Series D tầm nhìn 2026–2028."
              : "This outlines the comprehensive, standardized v3.0 knowledge assets of AG Capital Advisory (managed by AG Invest). Deployed to act as the primary structural compass for custom boardroom LLMs, executive team alignments, and standard operating procedures (SOP), mapping full coverage from Pre-Seed to Series D target ranges."}
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 pt-4 text-xs font-mono">
            <div className="p-3 bg-neutral-900 border border-neutral-850 space-y-1">
              <span className="text-neutral-500 block uppercase font-bold text-[9px]">{docLang === 'vi' ? "ĐÍNH KÈM" : "ENDORSEMENT"}</span>
              <span className="text-amber-500 font-bold block">{docLang === 'vi' ? "Quản lý bởi AG Invest" : "Managed by AG Invest"}</span>
            </div>
            <div className="p-3 bg-neutral-900 border border-neutral-850 space-y-1">
              <span className="text-neutral-500 block uppercase font-bold text-[9px]">{docLang === 'vi' ? "ĐỊA BÀN HOẠT ĐỘNG" : "OFFICE PRECINCT"}</span>
              <span className="text-white font-bold block">285 CMT8, Quận 10, HCMC</span>
            </div>
            <div className="p-3 bg-neutral-900 border border-neutral-850 space-y-1">
              <span className="text-neutral-500 block uppercase font-bold text-[9px]">{docLang === 'vi' ? "TIÊU TIỂU KHAI THÁC" : "COVERAGE RATIOS"}</span>
              <span className="text-white font-bold block">2 - 500+ Tỷ VND / deal</span>
            </div>
            <div className="p-3 bg-neutral-900 border border-neutral-850 space-y-1">
              <span className="text-neutral-500 block uppercase font-bold text-[9px]">{docLang === 'vi' ? "ĐÀO TẠO ISO STANDARDS" : "SOP METRIC"}</span>
              <span className="text-amber-500 font-bold block">SOP-AG-CAP-01</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Chapter Selector Grid and Content Pane */}
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column - Pillar & Topic Navigator */}
        <aside className="lg:col-span-4 space-y-4 lg:sticky lg:top-[160px]">
          <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-400 px-1 flex items-center gap-2">
            <List size={14} className="text-amber-600" />
            {docLang === 'vi' ? "MỤC LỤC TÀI LIỆU NĂNG LỰC" : "DOSSIER CHAPTER INDEX"}
          </h3>

          <div className="space-y-2 max-h-[500px] lg:max-h-[650px] overflow-y-auto pr-2 no-scrollbar">
            {pillars.map((p, idx) => (
              <button
                key={p.id}
                onClick={() => setActiveTab(idx)}
                className={`w-full text-left p-4 rounded-none border-2 transition-all cursor-pointer block ${
                  activeTab === idx 
                    ? 'bg-neutral-900 border-neutral-900 text-white shadow-[3px_3px_0px_0px_#9a7d44]' 
                    : 'bg-white border-neutral-200 text-neutral-800 hover:border-neutral-950 hover:bg-neutral-50'
                }`}
              >
                <div className="space-y-1">
                  <span className="block text-[10px] font-mono tracking-wider font-extrabold uppercase opacity-80">
                    {docLang === 'vi' ? p.titleVi : p.titleEn}
                  </span>
                  <div className="flex justify-between items-center">
                    <span className="block text-xs font-serif font-black tracking-wide uppercase">
                      {idx === 0 && (docLang === 'vi' ? "THƯƠNG HIỆU & DNA VỚI 5 CỐT LÕI" : "BRAND BRAND & CORE DNA")}
                      {idx === 1 && (docLang === 'vi' ? "NGÀNH TRỌNG TÂM & 8 DỊCH VỤ" : "REVENUE SCALES & 8 SERVICES")}
                      {idx === 2 && (docLang === 'vi' ? "M&A, VỐN PE & LỚP VẬN HÀNH" : "M&A METRICS & STAFF MATRIX")}
                      {idx === 3 && (docLang === 'vi' ? "PHÍ 3 LỚP & ROADMAP 3 NĂM" : "3-TIER PRICING & CALC MECHANICS")}
                      {idx === 4 && (docLang === 'vi' ? "TIÊU CHUẨN, TUÂN THỦ & PROFILE" : "SYSTEM STANDARDS & PITCH DECK")}
                    </span>
                    <ChevronRight size={14} className={activeTab === idx ? 'text-amber-500' : 'text-neutral-400'} />
                  </div>
                </div>

                <div className="mt-2.5 pt-2 border-t border-dotted border-neutral-700/30 flex flex-wrap gap-1">
                  {p.chapters.map((ch, cIdx) => (
                    <span key={cIdx} className="text-[8px] font-mono bg-neutral-100 dark:bg-neutral-850 px-1.5 py-0.5 rounded-none text-neutral-600 dark:text-neutral-400 border border-neutral-200/50">
                      {ch.split(". ")[0]}
                    </span>
                  ))}
                </div>
              </button>
            ))}
          </div>

          <div className="p-4 bg-amber-50/50 border border-amber-200 text-amber-950 font-sans text-xs space-y-1.5">
            <div className="flex gap-1.5 items-center font-bold">
              <BookOpen size={13} className="text-amber-700" />
              <span>{docLang === 'vi' ? "Pháp nhân sở hữu" : "Owner Entity"}</span>
            </div>
            <p className="text-[10px] text-amber-900 leading-relaxed text-justify">
              {docLang === 'vi'
                ? "Theo kiến trúc thương hiệu mẹ AG Invest, trong truyền thông chính thức tuyệt đối KHÔNG dùng 'Công ty Cổ phần Đầu tư AG' hoặc 'AG Investment Corporation' trừ khi bắt buộc pháp lý."
                : "Under maternal guidelines from AG Invest, never utilize unauthorized terms like 'AG Investment Corporation' in outward materials unless legally mandated."}
            </p>
          </div>
        </aside>

        {/* Right Column - Chapter Content Reader Area */}
        <main className="lg:col-span-8 bg-white border-2 border-neutral-900 shadow-[4px_4px_0px_0px_#1a1a1a] p-6 md:p-8 min-h-[500px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.25 }}
              className="space-y-8 font-sans"
            >
              
              {/* ======================= PILLAR 1 CONTENT ======================= */}
              {activeTab === 0 && (
                <div className="space-y-8 text-neutral-800 leading-relaxed">
                  {/* Chapter 1 */}
                  <div className="space-y-3.5 border-b border-neutral-200 pb-6">
                    <h4 className="text-xs font-mono font-extrabold text-[#9a7d44] uppercase tracking-widest flex items-center gap-1.5">
                      <span className="w-4 h-4 rounded-none bg-neutral-950 text-white flex items-center justify-center font-black">1</span>
                      Chapter 1. Brand Architecture & Ecosystem Mappings
                    </h4>
                    <h3 className="text-xl font-serif font-black text-neutral-950 uppercase">
                      {docLang === 'vi' ? "Kiến trúc thương hiệu — Sự song hành của AG Invest và AG Capital" : "Strategic Brand Architecture — Dual-Traces of Mother & Service"}
                    </h3>
                    
                    <div className="grid md:grid-cols-2 gap-4 pt-2">
                      <div className="p-4 bg-neutral-50 border border-neutral-250 space-y-2">
                        <span className="inline-block px-2 py-0.5 bg-neutral-950 text-white text-[9px] font-mono font-bold uppercase rounded-none">
                          {docLang === 'vi' ? "THƯƠNG HIỆU MẸ: AG Invest" : "MOTHER BRAND: AG Invest"}
                        </span>
                        <div className="text-xs space-y-1.5 leading-relaxed">
                          <div><strong>Role:</strong> {docLang === 'vi' ? "Thương hiệu đầu tư và kiến tạo giá trị dài hạn" : "Long-term investment & value co-creation platform"}</div>
                          <div><strong>Tagline:</strong> THINK FORWARD</div>
                          <div><strong>Essence:</strong> Forward Thinking. Disciplined Investing. Lasting Value.</div>
                          <div><strong>Tone:</strong> {docLang === 'vi' ? "Điềm tĩnh, chiến lược, tầm nhìn, có chọn lọc, không phô trương" : "Calm, strategic, visionary, highly selective, understated"}</div>
                          <div><strong>Logo:</strong> {docLang === 'vi' ? "Rồng vàng cách điệu tinh tế kết hợp cấu trúc chữ G" : "Stylized premium Golden Dragon structuralized into Letter G"}</div>
                        </div>
                      </div>

                      <div className="p-4 bg-[#fdfdfc] border border-amber-305 space-y-2 shadow-[2px_2px_0px_0px_#9a7d44]">
                        <span className="inline-block px-2 py-0.5 bg-[#9a7d44] text-white text-[9px] font-mono font-bold uppercase rounded-none">
                          {docLang === 'vi' ? "DỊCH VỤ CỐ CẤU: AG Capital Advisory" : "ADVISORY BRAND: AG Capital Advisory"}
                        </span>
                        <div className="text-xs space-y-1.5 leading-relaxed">
                          <div><strong>Tên gọi tắt:</strong> AG Capital</div>
                          <div><strong>Slogan:</strong> Beyond the round. / {docLang === 'vi' ? "Vượt qua một vòng gọi vốn." : "Surpass a funding raise loop."}</div>
                          <div><strong>Endorsement:</strong> Managed by AG Invest</div>
                          <div><strong>Positioning v3.0:</strong> {docLang === 'vi' ? "Boutique Capital, M&A and Governance Advisory Firm cho doanh nghiệp tiêu dùng tăng trưởng tại Việt Nam" : "Boutique Capital, M&A and Governance Advisory Firm for high-growth consumer entities in Vietnam"}</div>
                        </div>
                      </div>
                    </div>

                    <div className="p-3 bg-neutral-50 border-l-2 border-[#9a7d44] text-xs font-serif italic text-neutral-600 mt-2 text-justify">
                      &ldquo;{docLang === 'vi' 
                        ? "AG Capital Advisory là boutique capital, M&A and governance advisory firm thuộc hệ sinh thái AG Invest, chuyên đồng hành cùng các doanh nghiệp ngành tiêu dùng tại Việt Nam ở mọi giai đoạn — từ Pre-Seed đến Series D — trong hành trình chuẩn hóa quản trị, gọi vốn, thực hiện giao dịch M&A và kiến tạo giá trị dài hạn sau giao dịch."
                        : "AG Capital Advisory is a boutique capital, M&A and governance advisory firm under AG Invest, supporting Vietnamese consumer businesses across all stages — from Pre-Seed to Series D — through governance structuring, fundraising, M&A transactions and long-term value creation beyond the funding round."}&rdquo;
                    </div>
                  </div>

                  {/* Chapter 2 */}
                  <div className="space-y-4 border-b border-neutral-200 pb-6">
                    <h4 className="text-xs font-mono font-extrabold text-[#9a7d44] uppercase tracking-widest flex items-center gap-1.5">
                      <span className="w-4 h-4 rounded-none bg-neutral-950 text-white flex items-center justify-center font-black">2</span>
                      Chapter 2. Brand Purpose, Vision, Mission & DNA Formula v3.0
                    </h4>
                    
                    <div className="space-y-3.5 text-xs md:text-sm">
                      <div>
                        <strong className="text-neutral-900 block font-serif font-bold uppercase text-xs">{docLang === 'vi' ? "Lý do tồn tại (Purpose)" : "Reason for Being (Purpose)"}</strong>
                        <p className="text-neutral-600 text-justify leading-relaxed mt-1 text-xs">
                          {docLang === 'vi' 
                            ? "Giúp doanh nghiệp tiêu dùng Việt Nam xây dựng nền quản trị đủ vững, tiếp cận nguồn vốn phù hợp ở mọi giai đoạn, thực hiện các giao dịch chiến lược (gọi vốn các vòng và M&A) một cách chuyên nghiệp, và tạo ra giá trị dài hạn sau giao dịch."
                            : "Uplift Vietnamese consumer brands to secure concrete corporate governance, tap into targeted capital allocations at matching sizes, navigate M&A and fundraising rounds with expert prestige, and cultivate sustainable returns post-deal."}
                        </p>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4 mt-2">
                        <div>
                          <strong className="text-neutral-900 block font-serif font-bold uppercase text-xs">{docLang === 'vi' ? "Tầm Nhìn (Vision)" : "Executive Vision"}</strong>
                          <p className="text-neutral-600 text-justify leading-relaxed mt-1 text-xs">
                            {docLang === 'vi' 
                              ? "Trở thành boutique advisory firm dẫn đầu cho ngành tiêu dùng Việt Nam — phục vụ doanh nghiệp ở mọi giai đoạn từ Pre-Seed đến Series D, từ vòng vốn đầu tiên đến giao dịch M&A — với sự chọn lọc, chuyên sâu và đồng hành dài hạn."
                              : "Forge the leading elite advisory boutique for the Vietnamese food, retail, and FMCG sectors, supporting long-term commitments across full stages (Pre-Seed through Series D IPO targets)."}
                          </p>
                        </div>
                        <div>
                          <strong className="text-neutral-900 block font-serif font-bold uppercase text-xs">{docLang === 'vi' ? "Sứ Mệnh (Mission)" : "Core Mission"}</strong>
                          <p className="text-neutral-600 text-justify leading-relaxed mt-1 text-xs">
                            {docLang === 'vi' 
                              ? "Đồng hành cùng doanh nghiệp tiêu dùng Việt Nam trong toàn bộ vòng đời gọi vốn và phát triển: chuẩn hóa quản trị, chuẩn bị gọi vốn các vòng, thực hiện giao dịch growth equity và M&A, đến tạo giá trị dài hạn sau mỗi giao dịch."
                              : "Partner directly with founders through full fundraising and capital lifecycles: structuring early governance, drafting materials, introducing funds, and managing post-round scaling."}
                          </p>
                        </div>
                      </div>

                      <div className="p-4 bg-neutral-950 text-white rounded-none border border-neutral-900 space-y-2">
                        <strong className="text-amber-500 font-mono tracking-wider uppercase text-[10px] block">{docLang === 'vi' ? "Công thức Business DNA v3.0" : "Business DNA Formula v3.0"}</strong>
                        <span className="block font-serif tracking-wide text-xs text-center font-bold text-[#fafafa] uppercase leading-relaxed py-1">
                          Consumer Expertise + Governance Readiness + Full-Cycle Capital Advisory + M&A Capability + Strategic Investor Access + Lasting Value Creation
                        </span>
                        <span className="block text-[10px] text-neutral-400 text-center">
                          {docLang === 'vi' 
                            ? "Am hiểu ngành tiêu dùng + Chuẩn hóa quản trị + Tư vấn vốn toàn vòng đời + Năng lực M&A + Kết nối nhà đầu tư chiến lược + Kiến tạo giá trị dài hạn."
                            : "Consumer Depth + Structural Governance + Full-Cycle Capital Advisory + M&A Strengths + Targeted Investor matching + Legacy Value Building."}
                        </span>
                      </div>

                      {/* 7 Pillars Table */}
                      <div className="space-y-2">
                        <strong className="text-neutral-900 block font-serif font-bold uppercase text-xs">{docLang === 'vi' ? "Bảy Trụ Cột Phát Triển (7 Pillars)" : "Seven Development Pillars"}</strong>
                        <div className="border border-neutral-200 overflow-x-auto text-[11px]">
                          <table className="w-full text-left border-collapse">
                            <thead>
                              <tr className="bg-neutral-100 border-b border-neutral-200 text-neutral-800 font-mono font-bold uppercase tracking-wider text-[10px]">
                                <th className="p-2 border-r border-neutral-200">{docLang === 'vi' ? "Tên Trụ Cột" : "Pillar Focus"}</th>
                                <th className="p-2">{docLang === 'vi' ? "Diễn giải chi tiết tinh thần v3.0" : "Detailed Intent Description"}</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-neutral-200 font-sans">
                              <tr>
                                <td className="p-2 border-r border-neutral-200 font-bold text-neutral-950">Consumer-Sector Depth</td>
                                <td className="p-2 text-neutral-600">{docLang === 'vi' ? "Chuyên sâu tuyệt đối ngành tiêu dùng (FMCG, Retail, F&B, Consumer Tech, E-commerce)." : "Absolute and continuous specialization in high-density consumer industries."}</td>
                              </tr>
                              <tr>
                                <td className="p-2 border-r border-neutral-200 font-bold text-neutral-950">Governance Before Capital</td>
                                <td className="p-2 text-neutral-600">{docLang === 'vi' ? "Quản trị doanh nghiệp vững chãi trước khi tiếp cận dòng vốn thặng dư bên ngoài." : "Fostering solid organizational frameworks prior to accepting outside capital injections."}</td>
                              </tr>
                              <tr>
                                <td className="p-2 border-r border-neutral-200 font-bold text-neutral-950">Selective Boutique Advisory</td>
                                <td className="p-2 text-neutral-600">{docLang === 'vi' ? "Chỉ nhận chọn lọc deal tâm huyết, hoàn toàn không hoạt động kiểu đại trà." : "Highly selective engagements with high-conviction founders—strictly avoiding mass brokerage."}</td>
                              </tr>
                              <tr>
                                <td className="p-2 border-r border-neutral-200 font-bold text-neutral-950">Full-Cycle Capital</td>
                                <td className="p-2 text-neutral-600">{docLang === 'vi' ? "Phục vụ trọn vẹn toàn bộ vòng đời: từ Pre-Seed -> Series D -> Giao dịch M&A thoái vốn." : "Serving entire organizational lifecycles from seed structures up to secondary M&A exits."}</td>
                              </tr>
                              <tr>
                                <td className="p-2 border-r border-neutral-200 font-bold text-neutral-950">M&A Capability</td>
                                <td className="p-2 text-neutral-600">{docLang === 'vi' ? "Năng lực tư vấn và xúc tiến giao dịch mua bán sáp nhập cả bên mua (Buy-side) và bên bán (Sell-side)." : "Strong internal transactional competency carrying out buyside and sellside M&A deals."}</td>
                              </tr>
                              <tr>
                                <td className="p-2 border-r border-neutral-200 font-bold text-neutral-950">Aligned Interest</td>
                                <td className="p-2 text-neutral-600">{docLang === 'vi' ? "Gắn kết lợi ích dài lâu của cố vấn thông qua giải pháp hoán đổi Phí thành Cổ phần (Fee-into-Equity)." : "Binding advisory dedication through standard Fee-into-Equity conversion protocols."}</td>
                              </tr>
                              <tr>
                                <td className="p-2 border-r border-neutral-200 font-bold text-neutral-950">Beyond-the-Round Value</td>
                                <td className="p-2 text-neutral-600">{docLang === 'vi' ? "Không rời bỏ sau giao dịch; đồng hành thực chất kiến tạo giá trị gia tăng sau vòng vốn." : "Commitment to ongoing board advisory and operational network leverage post-transaction."}</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Chapter 3 */}
                  <div className="space-y-4">
                    <h4 className="text-xs font-mono font-extrabold text-[#9a7d44] uppercase tracking-widest flex items-center gap-1.5">
                      <span className="w-4 h-4 rounded-none bg-neutral-950 text-white flex items-center justify-center font-black">3</span>
                      Chapter 3. Five Core Brand Values
                    </h4>

                    <div className="grid sm:grid-cols-5 gap-3">
                      {[
                        { title: "Forward Thinking", titleVi: "Thấu suốt tương lai", desc: docLang === 'vi' ? "Nhìn xa hơn hiện tại, chủ động nhận diện tiềm lực và xu hướng thị trường ở quy mô dòng đời dài hạn" : "Scan shifts, identifying premium scale capabilities and structural runway advantages" },
                        { title: "Disciplined Selection", titleVi: "Chọn lọc nghiêm khắc", desc: docLang === 'vi' ? "Kỷ luật cao, không đuổi theo mọi cơ hội, chỉ khớp những dự án vững, founder trung thực phù hợp" : "High-discipline filters, matching strict criteria to guarantee execute-ready engagements" },
                        { title: "Meaningful Partnership", titleVi: "Đồng hành thực chất", desc: docLang === 'vi' ? "Đổ nguồn lực thực chiến, hạ tầng tài liệu và quy trình chặt chẽ, trân trọng bản sắc doanh nghiệp" : "Pour real operating knowledge assets, custom metrics templates, and ecosystem pipelines" },
                        { title: "Transparent Responsibility", titleVi: "Minh bạch trách nhiệm", desc: docLang === 'vi' ? "Công khai rạch ròi về cơ sở phí, ranh giới chuyên môn, không nói quá về định giá hoặc kết quả gọi vốn" : "Clear fees, declared capabilities, absolute honesty about pricing and investor thresholds" },
                        { title: "Lasting Value Creation", titleVi: "Vun đắp thặng dư", desc: docLang === 'vi' ? "Mục tiêu tối thượng nằm ở hiệu quả sử dụng nguồn vốn tốt, quản trị hành chính chuyên nghiệp hậu giao dịch" : "Aim for optimal deployment of capital structures and stable boardroom growth parameters" }
                      ].map((item, i) => (
                        <div key={i} className="p-3 bg-neutral-50 border border-neutral-200 rounded-none space-y-1">
                          <span className="text-[10px] font-mono text-[#9a7d44] font-black uppercase">0{i+1}</span>
                          <h5 className="font-serif font-extrabold text-[11px] text-neutral-950 uppercase leading-snug">{item.title}</h5>
                          <span className="text-[9px] text-neutral-400 font-sans block leading-none">{item.titleVi}</span>
                          <p className="text-[10px] text-neutral-500 font-sans pt-1 leading-relaxed text-justify">{item.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              )}

              {/* ======================= PILLAR 2 CONTENT ======================= */}
              {activeTab === 1 && (
                <div className="space-y-8 text-neutral-800 leading-relaxed">
                  {/* Chapter 4 */}
                  <div className="space-y-3.5 border-b border-neutral-200 pb-6">
                    <h4 className="text-xs font-mono font-extrabold text-[#9a7d44] uppercase tracking-widest flex items-center gap-1.5">
                      <span className="w-4 h-4 rounded-none bg-neutral-950 text-white flex items-center justify-center font-black">4</span>
                      Chapter 4. Core Sectors, Deal Matrices & Target Exclusions
                    </h4>
                    <h3 className="text-xl font-serif font-black text-neutral-950 uppercase">
                      {docLang === 'vi' ? "Định vị thị trường và phễu sàng lọc deal" : "Market Focus and Strategic Filter Gateways"}
                    </h3>

                    <div className="grid md:grid-cols-12 gap-6 pt-2">
                      <div className="md:col-span-4 space-y-3.5">
                        <strong className="text-neutral-900 block font-serif font-bold uppercase text-xs">{docLang === 'vi' ? "Nhóm ngành mục tiêu" : "Industry Directives"}</strong>
                        <div className="space-y-1.5">
                          {["FMCG - Hàng tiêu dùng nhanh", "Retail - Chuỗi phân phối & bán lẻ", "F&B - Thực phẩm & Đồ uống", "Consumer Tech - Tiêu dùng công nghệ", "E-commerce - Thương mại điện tử"].map((sec, sIdx) => (
                            <div key={sIdx} className="flex items-center gap-2 text-xs font-mono font-bold text-neutral-850">
                              <span className="w-1.5 h-1.5 bg-amber-500 rounded-none shrink-0" />
                              <span>{sec}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="md:col-span-8 space-y-3.5">
                        <strong className="text-neutral-900 block font-serif font-bold uppercase text-xs">{docLang === 'vi' ? "Thang kiểm thử quy mô gọi vốn" : "Target Raising Scales"}</strong>
                        <div className="grid grid-cols-2 shadow-xs border border-neutral-200 text-xs">
                          <div className="bg-neutral-50 border-r border-b border-neutral-200 p-2 font-mono font-bold">Pre-Seed</div>
                          <div className="border-b border-neutral-200 p-2">2 - 5 {docLang === 'vi' ? "tỷ đồng" : "billion VND"} (Angel/Micro VC)</div>
                          <div className="bg-neutral-50 border-r border-b border-neutral-200 p-2 font-mono font-bold">Seed</div>
                          <div className="border-b border-neutral-200 p-2">5 - 20 {docLang === 'vi' ? "tỷ đồng" : "billion VND"} (Early capital)</div>
                          <div className="bg-neutral-50 border-r border-b border-neutral-200 p-2 font-mono font-bold">Series A</div>
                          <div className="border-b border-neutral-200 p-2">20 - 100 {docLang === 'vi' ? "tỷ đồng" : "billion VND"} (VC funds)</div>
                          <div className="bg-neutral-50 border-r border-b border-neutral-200 p-2 font-mono font-bold">Series B</div>
                          <div className="border-b border-neutral-200 p-2">100 - 300 {docLang === 'vi' ? "tỷ đồng" : "billion VND"} (Growth PE)</div>
                          <div className="bg-neutral-50 border-r border-neutral-200 p-2 font-mono font-bold">Series C-D / M&A</div>
                          <div className="p-2">300 - 500+ {docLang === 'vi' ? "tỷ đồng" : "billion VND"} / {docLang === 'vi' ? "Deal sáp nhập" : "M&A exit scale"}</div>
                        </div>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4 mt-4">
                      {/* Ideal Clients */}
                      <div className="p-4 bg-emerald-50/50 border border-emerald-900/10 space-y-2 text-xs">
                        <div className="flex items-center gap-1.5 font-bold font-serif text-emerald-950 uppercase text-[11px]">
                          <CheckCircle className="text-emerald-700 shrink-0" size={14} />
                          <span>{docLang === 'vi' ? "Đặc điểm khách hàng tối ưu" : "Ideal Partner Criteria"}</span>
                        </div>
                        <ul className="space-y-1 text-emerald-900 text-justify list-disc pl-3">
                          <li>{docLang === 'vi' ? "Sản phẩm/dịch vụ đã được thị trường kiểm chứng (traction cốt lõi ổn định)" : "Verified product or setup with stable operational traction records"}</li>
                          <li>{docLang === 'vi' ? "Có chỉ số doanh thu thực tế, tệp khách hàng hoặc lượng người dùng hoạt động" : "Transparent indicators including current bookkeeping, margins history"}</li>
                          <li>{docLang === 'vi' ? "Chính trực, chuẩn bị đầy đủ tầm nhìn và có định hướng chuẩn hóa quyết liệt" : "High founder integrity prepared to execute institutional standard transformations"}</li>
                        </ul>
                      </div>

                      {/* Excluded deals */}
                      <div className="p-4 bg-rose-50/50 border border-rose-900/10 space-y-2 text-xs">
                        <div className="flex items-center gap-1.5 font-bold font-serif text-rose-955 uppercase text-[11px]">
                          <AlertTriangle className="text-rose-700 shrink-0" size={14} />
                          <span>{docLang === 'vi' ? "Nhóm ngành từ chối nhận dịch vụ" : "Excluded Deal Types"}</span>
                        </div>
                        <ul className="space-y-1 text-rose-900 text-justify list-disc pl-3">
                          <li>{docLang === 'vi' ? "Biotech, deep tech, fintech chuyên sâu, web3, gameFI" : "Speculative domains: deep tech, fintech, gaming tokens, crypto"}</li>
                          <li>{docLang === 'vi' ? "Doanh nghiệp có cơ chế tài chính mờ ám, số liệu chồng chéo" : "Opaque financing setups or multiple shadow ledger records"}</li>
                          <li>{docLang === 'vi' ? "Có rủi ro tranh chấp nội bộ nghiêm trọng, ép thời hạn đóng quá nhanh" : "Severe shareholder deadlock disputes, or unsustainable rush requests"}</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Chapter 5 */}
                  <div className="space-y-3.5 border-b border-neutral-200 pb-6">
                    <h4 className="text-xs font-mono font-extrabold text-[#9a7d44] uppercase tracking-widest flex items-center gap-1.5">
                      <span className="w-4 h-4 rounded-none bg-neutral-950 text-white flex items-center justify-center font-black">5</span>
                      Chapter 5. The 8 Core Official Services Portfolio
                    </h4>

                    <div className="grid sm:grid-cols-2 gap-4">
                      {[
                        { title: "1. Fundraising Strategy", label: docLang === 'vi' ? "Chiến lược gọi vốn chuyên sâu cho giai đoạn từ Pre-Seed đến Series A." : "Formulating raise targets, leverage dilution maps and round sequencing from Pre-Seed to Series A" },
                        { title: "2. Growth Equity Advisory (MỚI v3.0)", label: docLang === 'vi' ? "Chuyên phục vụ deal Series B-C-D với cấu trúc Preferred Shares tinh vi." : "Tailored for larger growth and minority/majority institutional rounds (Series B+), liquidation preference, drag/tag options" },
                        { title: "3. M&A Advisory (MỚI v3.0)", label: docLang === 'vi' ? "Tư vấn toàn diện mua bán sáp nhập sâu sắc cho cả bên mua (Buy) và bán (Sell)." : "Comprehensive Buy-side or Sell-side transactions advisory, target sourcing, valuation mandates, structural negotiations" },
                        { title: "4. Corporate Governance Advisory", label: docLang === 'vi' ? "Rà soát tính minh bạch sẵn sàng, tái cơ cấu ma trận phân quyền HĐQT." : "Assessing governance readiness, designing delegation matrix templates, and setting up quarterly board reporting" },
                        { title: "5. Investor-Ready Materials", label: docLang === 'vi' ? "Sản xuất Teaser, Pitch Deck, Mô hình tài chính phức hợp chuẩn hóa quốc tế." : "Drafting expert Teasers, investment memos, pitch decks, complex financial valuation models and dynamic cap-tables" },
                        { title: "6. Investor Access & Matchmaking", label: docLang === 'vi' ? "Khai thác mạng lưới phễu kết nối hơn 50+ quỹ ngoại và định thế tiếp cận." : "Curating target list mapping, coordinating secure introductions and feedback channels with matching PE/VC contacts" },
                        { title: "7. DD & Transaction Support", label: docLang === 'vi' ? "Túc trực hỗ trợ tháo gỡ khó khăn trong thẩm định kế toán và pháp chế." : "Building clean data rooms, coordinating strict legal term-sheet templates and transaction closing support" },
                        { title: "8. Beyond-the-Round Value Creation", label: docLang === 'vi' ? "Đồng hành hậu đầu tư: tối ưu chuỗi Procurement, hạ thấp giá thành." : "Structuring post-round IR pathways, advisory seat representation, and operational supply chain procurement audits" }
                      ].map((ser, i) => (
                        <div key={i} className="p-3 bg-neutral-50 border border-neutral-250 hover:border-neutral-950 transition-all rounded-none space-y-1">
                          <h5 className="font-serif font-black text-xs text-neutral-950 uppercase">{docLang === 'vi' ? ser.title.replace("1.", `${i+1}.`) : ser.title}</h5>
                          <p className="text-[11px] text-neutral-600 font-sans text-justify leading-relaxed">{ser.label}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Chapter 6 */}
                  <div className="space-y-4">
                    <h4 className="text-xs font-mono font-extrabold text-[#9a7d44] uppercase tracking-widest flex items-center gap-1.5">
                      <span className="w-4 h-4 rounded-none bg-neutral-950 text-white flex items-center justify-center font-black">6</span>
                      Chapter 6. Exclusive Corporate Governance Solutions
                    </h4>
                    
                    <div className="space-y-3.5 text-xs text-justify">
                      <p>
                        {docLang === 'vi'
                          ? "Quản trị công ty (Corporate Governance) không chỉ là tuân thủ hành chính, đó là đòn bẩy định giá. AG Capital hỗ trợ rà soát qua 3 lớp chính thức để chuẩn bị nền tảng hoàn hảo nhất:"
                          : "We treat organizational governance not merely as regulatory compliance, but as a primary leverage of deal valuation premium. We execute this via 3 concrete layers:"}
                      </p>

                      <div className="grid md:grid-cols-3 gap-4 font-sans text-xs">
                        <div className="p-3 bg-neutral-50 border border-neutral-200">
                          <strong className="text-neutral-900 block font-serif font-bold uppercase text-[10.5px] pb-1.5 border-b border-neutral-300">A. Governance Readiness</strong>
                          <span className="block text-neutral-600 pt-2 leading-relaxed">
                            {docLang === 'vi' ? "Đánh giá, rà soát cơ cấu kiểm soát hiện hành, kiểm kê rủi ro pháp lý và lập phương án khắc phục 30–60–90 ngày." : "Pre-deal audit mapping existing control gaps, assessing regulatory exposures, and generating a 30-60-90 day remediation blueprint."}
                          </span>
                        </div>
                        <div className="p-3 bg-neutral-50 border border-neutral-200">
                          <strong className="text-neutral-900 block font-serif font-bold uppercase text-[10.5px] pb-1.5 border-b border-neutral-300">B. Structure Design</strong>
                          <span className="block text-neutral-600 pt-2 leading-relaxed">
                            {docLang === 'vi' ? "Thiết lập sơ đồ tổ chức, ma trận phân quyền quyết định, hoạch định quy chế hoạt động cho HĐQT độc lập." : "Remodeling boardroom charters, constructing authorized delegation charts, and establishing independent board workflows."}
                          </span>
                        </div>
                        <div className="p-3 bg-neutral-50 border border-neutral-200">
                          <strong className="text-neutral-900 block font-serif font-bold uppercase text-[10.5px] pb-1.5 border-b border-neutral-300">C. Post-Investment Advisory</strong>
                          <span className="block text-neutral-600 pt-2 leading-relaxed">
                            {docLang === 'vi' ? "Đại diện cố vấn độc lập ngồi ghế HĐQT, rà soát kế hoạch sử dụng quỹ và báo cáo tiến trình định kỳ cho cổ đông ngoại." : "Independent boardroom seat advisory, checking fund deployment routines, and preparing quarterly institutional board packs."}
                          </span>
                        </div>
                      </div>

                      {/* Packages cost and professional boundaries */}
                      <div className="p-4 bg-amber-50/30 border border-amber-900/10 space-y-3 font-mono text-[10px]">
                        <span className="text-[#9a7d44] font-black uppercase tracking-wider block">{docLang === 'vi' ? "BIỂU PHÍ DỊCH VỤ GOVERNANCE ADVISORY" : "GOVERNANCE ADVISORY SERVICES PRICING"}</span>
                        
                        <div className="grid sm:grid-cols-4 gap-4 text-neutral-800 font-sans">
                          <div className="p-2.5 bg-white border border-neutral-200 rounded-none">
                            <strong className="block font-bold text-neutral-950 uppercase text-[9.5px]">Governance Diagnostic</strong>
                            <span className="block text-[#9a7d44] font-bold py-1">60.000.000 - 120.000.000 đ</span>
                            <span className="block text-[9.5px] text-neutral-450">{docLang === 'vi' ? "Theo dự án kiểm định nhanh" : "Diagnostic project-based review"}</span>
                          </div>
                          <div className="p-2.5 bg-white border border-neutral-200 rounded-none">
                            <strong className="block font-bold text-neutral-950 uppercase text-[9.5px]">Investor-Ready Setup</strong>
                            <span className="block text-[#9a7d44] font-bold py-1">150.000.000 - 300.000.000 đ</span>
                            <span className="block text-[9.5px] text-neutral-450">{docLang === 'vi' ? "Chuẩn hóa toàn diện hồ sơ" : "Complete blueprint re-organization"}</span>
                          </div>
                          <div className="p-2.5 bg-white border border-neutral-200 rounded-none font-bold bg-[#fafdfa] border-emerald-300">
                            <strong className="block font-bold text-neutral-950 uppercase text-[9.5px]">Integrated Capital Advisory</strong>
                            <span className="block text-emerald-800 font-bold py-1">+20-40 triệu đ / tháng</span>
                            <span className="block text-[9.5px] text-neutral-500 font-normal">{docLang === 'vi' ? "Tính tích hợp vào retainer" : "Uplift added onto raise retainer"}</span>
                          </div>
                          <div className="p-2.5 bg-white border border-neutral-205 rounded-none">
                            <strong className="block font-bold text-neutral-950 uppercase text-[9.5px]">Post-Investment Retainer</strong>
                            <span className="block text-[#9a7d44] font-bold py-1">30.000.000 - 70.050.000 đ/tháng</span>
                            <span className="block text-[9.5px] text-neutral-450">{docLang === 'vi' ? "Chu trình tối thiểu 6 tháng" : "Monthly retainer, min 6 mos"}</span>
                          </div>
                        </div>

                        <div className="pt-2 border-t border-amber-900/10 text-neutral-500 font-sans text-[10px] text-justify leading-relaxed">
                          <strong>{docLang === 'vi' ? "* Ranh giới nghiệp vụ tinh giản:" : "* Out-of-Scope Declarations:"}</strong> {docLang === 'vi' 
                            ? "AG Capital Advisory KHÔNG THAY THẾ các đơn vị cung cấp dịch vụ luật sư tranh tụng hoặc tư vấn luật thuế chính quy trong việc rà soát hoàn thiện điều lệ công ty, phát hành/chuyển nhượng cổ phần thực tế, hoặc các tranh chấp liên quan." 
                            : "AG Capital Advisory represents boardroom strategy. We do not substitute authorized commercial litigation law firms, legal councils, or licensed tax audit bodies on executing official charters and tax submissions."}
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              )}

              {/* ======================= PILLAR 3 CONTENT ======================= */}
              {activeTab === 2 && (
                <div className="space-y-8 text-neutral-800 leading-relaxed">
                  {/* Chapter 7 */}
                  <div className="space-y-3.5 border-b border-neutral-205 pb-6">
                    <h4 className="text-xs font-mono font-extrabold text-[#9a7d44] uppercase tracking-widest flex items-center gap-1.5">
                      <span className="w-4 h-4 rounded-none bg-neutral-950 text-white flex items-center justify-center font-black">7</span>
                      Chapter 7. M&A & Growth Equity Specialization (Big Deals)
                    </h4>
                    <h3 className="text-xl font-serif font-black text-neutral-950 uppercase animate-pulse">
                      {docLang === 'vi' ? "Giải pháp cố vấn cấu trúc vốn quy mô lớn" : "Large-Scale Transaction & Capital Structuring"}
                    </h3>

                    <div className="grid md:grid-cols-2 gap-4 text-xs font-sans">
                      <div className="p-4 bg-neutral-50 border border-neutral-250 space-y-3">
                        <strong className="text-neutral-950 font-serif font-bold uppercase text-[11px] block text-center border-b border-neutral-300 pb-1 mr-1">GROWTH EQUITY PRINCIPLES</strong>
                        <div className="space-y-2 text-justify">
                          <div><strong>Preferred Shares:</strong> {docLang === 'vi' ? "Tư vấn cấu trúc cổ phần ưu đãi với liquidation preference nhiều tầng (1x, 1.5x, 2x participating hoặc non-participating)." : "Advising multi-tier liquidation preference parameters under strict VC/PE formats."}</div>
                          <div><strong>Secondary Sale:</strong> {docLang === 'vi' ? "Đảm bảo tỷ lệ chuyển nhượng founder/cổ đông sáng lập ở mức 10%-25% tổng deal kèm điều kiện lock-up 12-36 tháng." : "Safeguarding early founder partial exits (10-25% deal size) with strict 12-36 months lock-up blocks."}</div>
                          <div><strong>Board Seats & Vetoes:</strong> {docLang === 'vi' ? "Đại diện đàm phán ghế HĐQT, cơ chế phủ quyết (veto rights) đối với các giao dịch chi tiêu Capex lớn hoặc thay đổi cơ cấu." : "Mapping board seat composition profiles, observer rights, and operational veto parameters."}</div>
                        </div>
                      </div>

                      <div className="p-4 bg-neutral-50 border border-neutral-250 space-y-3">
                        <strong className="text-neutral-950 font-serif font-bold uppercase text-[11px] block text-center border-b border-neutral-300 pb-1 mr-1">M&A WORKFLOW PARAMETERS</strong>
                        <div className="space-y-2 text-justify">
                          <div><strong>Buy-side:</strong> {docLang === 'vi' ? "Lập danh sách sáp nhập mục tiêu, thẩm định thương mại, đàm phán các điều khoản SPA, thu xếp nguồn vốn hỗ trợ (debt/equity)." : "Scouting expansion targets, executing commercial buy-side DD, structuring SPA templates, arranging capital backing."}</div>
                          <div><strong>Sell-side:</strong> {docLang === 'vi' ? "Định giá độc lập đa phương diện, đóng gói tài liệu Teaser/IM chuyên sâu, kêu gọi đấu thầu (bid management) giữa nhiều bên." : "Undertaking independent valuation matrices, drafting CIM binders, coordinating active high-density competitive bidding."}</div>
                          <div><strong>Legal Overlap:</strong> {docLang === 'vi' ? "Rà soát điều kiện chống tập trung kinh tế (Luật Cạnh tranh), chuyển nhượng vốn chịu thuế (20% pháp nhân, 0.1% cá nhân)." : "Monitoring antitrust thresholds, FDI licensing compliance, and Capital Gains taxation (20% for local entities, 0.1% for individuals)."}</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Chapter 8 */}
                  <div className="space-y-3.5 border-b border-neutral-200 pb-6">
                    <h4 className="text-xs font-mono font-extrabold text-[#9a7d44] uppercase tracking-widest flex items-center gap-1.5">
                      <span className="w-4 h-4 rounded-none bg-neutral-950 text-white flex items-center justify-center font-black">8</span>
                      Chapter 8. Operational SOP Table (SOP-AG-CAP-01)
                    </h4>

                    <div className="space-y-2.5">
                      <span className="block text-xs font-mono font-bold text-neutral-400 uppercase tracking-wide">
                        {docLang === 'vi' ? "Bản quy trình vận hành chi tiết 10 bước phối hợp liên thông:" : "Step-by-step sequential operation mapping:"}
                      </span>
                      
                      <div className="overflow-x-auto border border-neutral-200 text-[10px]">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="bg-neutral-950 text-[#9a7d44] border-b border-neutral-800 font-mono font-bold uppercase tracking-wider text-[9px]">
                              <th className="p-2 border-r border-neutral-800">C.</th>
                              <th className="p-2 border-r border-neutral-800">{docLang === 'vi' ? "Bước Vận Hành" : "SOP Action Line"}</th>
                              <th className="p-2 border-r border-neutral-800">{docLang === 'vi' ? "Chi Tiết Nội Dung" : "Detailed Target"}</th>
                              <th className="p-2 border-r border-neutral-800">{docLang === 'vi' ? "Nhân Sự" : "Owner"}</th>
                              <th className="p-2">{docLang === 'vi' ? "Đầu Ra Dự Án" : "Deliverables"}</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-neutral-200 font-sans">
                            <tr>
                              <td className="p-2 border-r border-neutral-205 font-bold font-mono">1</td>
                              <td className="p-2 border-r border-neutral-205 font-bold text-neutral-950">{docLang === 'vi' ? "Tiếp nhận Deal" : "Deal Intake"}</td>
                              <td className="p-2 border-r border-neutral-205 text-neutral-500">{docLang === 'vi' ? "Thu thập dữ liệu sơ bộ từ chủ doanh nghiệp" : "Receive early parameters from founder"}</td>
                              <td className="p-2 border-r border-neutral-205 font-mono text-[#9a7d44] font-bold">Managing Partner</td>
                              <td className="p-2">Form 04, GOV-01 Intake</td>
                            </tr>
                            <tr>
                              <td className="p-2 border-r border-neutral-205 font-bold font-mono">2</td>
                              <td className="p-2 border-r border-neutral-205 font-bold text-neutral-950">{docLang === 'vi' ? "Chấm Điểm Sàng Lọc" : "Scoring Filter"}</td>
                              <td className="p-2 border-r border-neutral-205 text-neutral-500">{docLang === 'vi' ? "Kiểm tra 6 bộ chỉ số, chấm điểm chấp nhận (>=22/30)" : "Score 6 screening benchmarks (>=22)"}</td>
                              <td className="p-2 border-r border-neutral-205 font-mono">MP & Analyst</td>
                              <td className="p-2">Form 05, Gov Risk Flags</td>
                            </tr>
                            <tr>
                              <td className="p-2 border-r border-neutral-205 font-bold font-mono">3</td>
                              <td className="p-2 border-r border-neutral-205 font-bold text-neutral-950">{docLang === 'vi' ? "Mở Ký Hợp Đồng" : "NDA & Contract"}</td>
                              <td className="p-2 border-r border-neutral-205 text-neutral-500">{docLang === 'vi' ? "Ký cam kết bảo mật NDA song ngữ và hợp đồng tư vấn" : "Execute bilingual NDA and advisory contract"}</td>
                              <td className="p-2 border-r border-neutral-205 font-mono text-[#9a7d44] font-bold">Managing Partner</td>
                              <td className="p-2">NDA, HĐ, Form 06</td>
                            </tr>
                            <tr>
                              <td className="p-2 border-r border-neutral-202 font-bold font-mono">4</td>
                              <td className="p-2 border-r border-neutral-202 font-bold text-neutral-950">{docLang === 'vi' ? "Soạn Thảo Hồ Sơ" : "Materials Packaging"}</td>
                              <td className="p-2 border-r border-neutral-202 text-neutral-500">{docLang === 'vi' ? "Đóng gói Teaser, IM, Pitch Deck và Bản mô hình định giá" : "Draft Teasers, IM binders, robust valuation models"}</td>
                              <td className="p-2 border-r border-neutral-202 font-mono">Deal Analyst</td>
                              <td className="p-2">Form 07, GOV-02 to GOV-06</td>
                            </tr>
                            <tr>
                              <td className="p-2 border-r border-neutral-205 font-bold font-mono">5</td>
                              <td className="p-2 border-r border-neutral-205 font-bold text-neutral-950">{docLang === 'vi' ? "Kết Nối Nhà Đầu Tư" : "Investor Matchmaking"}</td>
                              <td className="p-2 border-r border-neutral-205 text-neutral-500">{docLang === 'vi' ? "Chạy phễu, gửi Teaser có bộ mã bảo vệ" : "Outreach target list, route code-locked teasers"}</td>
                              <td className="p-2 border-r border-neutral-205 font-mono text-[#9a7d44] font-bold">Managing Partner</td>
                              <td className="p-2">Form 03, Form 08 Pipeline</td>
                            </tr>
                            <tr>
                              <td className="p-2 border-r border-neutral-205 font-bold font-mono">6</td>
                              <td className="p-2 border-r border-neutral-205 font-bold text-neutral-950">{docLang === 'vi' ? "DD & Đàm Phán" : "Due Diligence & Termsheet"}</td>
                              <td className="p-2 border-r border-neutral-205 text-neutral-500">{docLang === 'vi' ? "Trực tiếp đại diện thương thảo Term Sheet thương mại" : "Defend margins, negotiate termsheet valuations"}</td>
                              <td className="p-2 border-r border-neutral-205 font-mono">MP & Analyst</td>
                              <td className="p-2">Form 09, Term-Sheet draft</td>
                            </tr>
                            <tr>
                              <td className="p-2 border-r border-neutral-205 font-bold font-mono">7</td>
                              <td className="p-2 border-r border-neutral-205 font-bold text-neutral-950">{docLang === 'vi' ? "Đóng Giao Dịch" : "Transactional Closing"}</td>
                              <td className="p-2 border-r border-neutral-205 text-neutral-500">{docLang === 'vi' ? "Tiến tới ký SHA, SPA chính thức và thiết lập Governance" : "Finalize SHA/SPA execution protocols"}</td>
                              <td className="p-2 border-r border-neutral-205 font-mono text-[#9a7d44] font-bold">Managing Partner</td>
                              <td className="p-2">Form 10, Implementation Blueprint</td>
                            </tr>
                            <tr>
                              <td className="p-2 border-r border-neutral-205 font-bold font-mono">8</td>
                              <td className="p-2 border-r border-neutral-205 font-bold text-neutral-950">{docLang === 'vi' ? "Đồng Hành Hậu Vốn" : "Post-Round Advisory"}</td>
                              <td className="p-2 border-r border-neutral-205 text-neutral-500">{docLang === 'vi' ? "Cố vấn độc lập định kỳ bền bỉ hậu gọi vốn" : "Execute board IR guidance sequences"}</td>
                              <td className="p-2 border-r border-neutral-205 font-mono text-[#9a7d44] font-bold">Managing Partner</td>
                              <td className="p-2">Case study, GOV-07 to GOV-10</td>
                            </tr>
                            <tr className="bg-amber-50/20">
                              <td className="p-2 border-r border-neutral-205 font-bold font-mono">9*</td>
                              <td className="p-2 border-r border-neutral-205 font-bold text-[#9a7d44]">{docLang === 'vi' ? "Thẩm định Pháp lý (M&A)" : "Regulatory Clearance"}</td>
                              <td className="p-2 border-r border-neutral-205 text-neutral-500">{docLang === 'vi' ? "Lập hồ sơ tập trung kinh tế, FDI nếu có" : "Execute antitrust filings and FDI procedures"}</td>
                              <td className="p-2 border-r border-neutral-205 font-mono">MP + {docLang === 'vi' ? "Luật sư ngoài" : "Outsourced Legal Counsel"}</td>
                              <td className="p-2">Antitrust & FDI clear slips</td>
                            </tr>
                            <tr className="bg-amber-50/20">
                              <td className="p-2 border-r border-neutral-205 font-bold font-mono">10*</td>
                              <td className="p-2 border-r border-neutral-205 font-bold text-[#9a7d44]">{docLang === 'vi' ? "Hợp Nhất Hậu M&A" : "Post-Merger Integration"}</td>
                              <td className="p-2 border-r border-neutral-205 text-neutral-500">{docLang === 'vi' ? "Hoạch định roadmap quy trình hợp nhất Day-1" : "Assemble Day-1 synergy integration roadmap"}</td>
                              <td className="p-2 border-r border-neutral-205 font-mono text-[#9a7d44] font-bold">Managing Partner</td>
                              <td className="p-2">Day-1 operational calendar</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4 text-xs font-sans mt-2.5">
                        <div className="bg-neutral-50 p-3 border border-neutral-200">
                          <strong className="text-neutral-900 block font-bold font-mono text-[10.5px] uppercase">{docLang === 'vi' ? "Ba Điểm Quyết Định (Decision Gates)" : "Three Decision Gates"}</strong>
                          <div className="space-y-1 mt-1.5 font-sans leading-relaxed text-neutral-600 block text-[11px]">
                            <div><strong>QĐ1 (Sau bước 2):</strong> {docLang === 'vi' ? "Hồ sơ đạt >= 22/30 điểm lọc thì kí nhận giao dịch" : "Accept deal only if scoring benchmark exceeds 22/30"}</div>
                            <div><strong>QĐ2 (Sau bước 5):</strong> {docLang === 'vi' ? "Đánh giá mức độ phản hồi của NĐT ngoại để mở rộng phễu" : "Assess target list feedback ratios before widening parameters"}</div>
                            <div><strong>QĐ3 (Sau bước 6):</strong> {docLang === 'vi' ? "Duyệt thông qua điều khoản định giá Term Sheet để chuyển sang SHA" : "Authorize termsheet compromises before committing legal SHA drafts"}</div>
                          </div>
                        </div>

                        <div className="bg-neutral-50 p-3 border border-neutral-200">
                          <strong className="text-neutral-900 block font-bold font-mono text-[10.5px] uppercase">{docLang === 'vi' ? "6 Tiêu Chí Chấm Điểm Lọc (>=22)" : "6 Core Screening Filters (>=22)"}</strong>
                          <div className="grid grid-cols-2 gap-x-3 gap-y-1 mt-1.5 font-sans text-neutral-600 text-[10.5px]">
                            <div>1. <strong>Traction:</strong> {docLang === 'vi' ? "Doanh thu tăng trưởng" : "Consistent run-rate"}</div>
                            <div>2. <strong>Founder:</strong> {docLang === 'vi' ? "Cam kết, chính trực" : "Coachability, integrity"}</div>
                            <div>3. <strong>Industry:</strong> {docLang === 'vi' ? "Am hiểu ngành" : "Sector expertise"}</div>
                            <div>4. <strong>Valuation:</strong> {docLang === 'vi' ? "Định giá hợp lý" : "Pricing realism"}</div>
                            <div>5. <strong>Legal:</strong> {docLang === 'vi' ? "Cap table sạch, rõ" : "Clean compliance layout"}</div>
                            <div>6. <strong>Closing:</strong> {docLang === 'vi' ? "Thời hạn đóng khả thi" : "Actionable timeline"}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Chapter 9 */}
                  <div className="space-y-4">
                    <h4 className="text-xs font-mono font-extrabold text-[#9a7d44] uppercase tracking-widest flex items-center gap-1.5">
                      <span className="w-4 h-4 rounded-none bg-neutral-950 text-white flex items-center justify-center font-black">9</span>
                      Chapter 9. Human Resources & M&A Partner Network
                    </h4>

                    <div className="space-y-3.5 text-xs text-justify">
                      <p>
                        {docLang === 'vi'
                          ? "Quy chế bảo hành và chuyển tiếp năng lực của bộ phận tư vấn dựa trên cấu trúc vận hành tinh giản kèm mạng lưới thuê ngoài uy tín:"
                          : "Advisory competence and business security are structured via lean internally aligned roles accompanied by an extensive pre-vetted external support network:"}
                      </p>

                      <div className="border border-neutral-100 overflow-x-auto text-[10.5px]">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="bg-neutral-50 text-neutral-850 font-mono font-bold uppercase tracking-wider text-[10px]">
                              <th className="p-2 border-r border-neutral-200">{docLang === 'vi' ? "Vị Trí Cốt Lõi" : "Boardroom Role"}</th>
                              <th className="p-2 border-r border-neutral-200">{docLang === 'vi' ? "Trách Nhiệm Hành Chính" : "SOP Responsibilities"}</th>
                              <th className="p-2">{docLang === 'vi' ? "Năm Gia Nhập Hệ Thống" : "Initiation Timeline"}</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-neutral-200 font-sans">
                            <tr>
                              <td className="p-2 border-r border-neutral-200 font-bold">Managing Partner (MP)</td>
                              <td className="p-2 border-r border-neutral-200 text-neutral-600">{docLang === 'vi' ? "Chịu trách nhiệm tối cao duyệt deal, đàm phán chính và bảo chứng pháp chế" : "Primary deal validation, terminal terms negotiations, and strategic compliance sign-off"}</td>
                              <td className="p-2 text-[#9a7d44] font-bold">From 2026</td>
                            </tr>
                            <tr>
                              <td className="p-2 border-r border-neutral-200 font-bold">Deal Analyst (DA)</td>
                              <td className="p-2 border-r border-neutral-200 text-neutral-600">{docLang === 'vi' ? "Xử lý dòng chảy tính toán, thiết bị mô phỏng định giá và vận hành data room" : "Compiling metrics calculations, pricing simulations, financial models, and secure data room setups"}</td>
                              <td className="p-2 text-[#9a7d44] font-bold">From 2026</td>
                            </tr>
                            <tr>
                              <td className="p-2 border-r border-neutral-200 font-bold">Materials & Operations</td>
                              <td className="p-2 border-r border-neutral-200 text-neutral-600">{docLang === 'vi' ? "Quy chế thẩm mỹ, sắp xếp phễu CRM và điều phối thuê ngoài thiết kế" : "Brand aesthetic alignment, CRM pipelines operations, and coordinator for agency design contracts"}</td>
                              <td className="p-2 text-[#9a7d44] font-bold">From 2026</td>
                            </tr>
                            <tr>
                              <td className="p-2 border-r border-neutral-200 font-bold">Senior Associate</td>
                              <td className="p-2 border-r border-neutral-200 text-neutral-600">{docLang === 'vi' ? "Độc lập quản lý tiến độ deal lớn, kèm cặp và review hồ sơ chuyên viên phân tích" : "Manage large-scale transactions parameters, mentoring analyst streams"}</td>
                              <td className="p-2 text-neutral-400">Target 2027</td>
                            </tr>
                            <tr>
                              <td className="p-2 border-r border-neutral-200 font-bold">Governance Lead</td>
                              <td className="p-2 border-r border-neutral-200 text-neutral-600">{docLang === 'vi' ? "Chuyên trách rà soát 3 lớp, soạn thảo các tiểu ban đãi ngộ tiền lương hành chính" : "Directing triple-layer governance assessments and executive board design formats"}</td>
                              <td className="p-2 text-neutral-400">Target 2027</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>

                      <div className="p-3 bg-neutral-50 border border-neutral-200 text-neutral-500 font-mono text-[9px] uppercase space-y-1">
                        <strong>{docLang === 'vi' ? "MẠNG LƯỚI ĐỐI TÁC NGOÀI LIÊN KẾT:" : "EXTERNAL SPECIALIST PARTNERS NETWORK:"}</strong>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 pt-2 font-sans text-neutral-600 lowercase tracking-normal">
                          <div>&bull; {docLang === 'vi' ? "hãng luật doanh nghiệp hàng đầu" : "top-tier local corporate law firms"}</div>
                          <div>&bull; {docLang === 'vi' ? "kiểm toán quốc tế big 4" : "big 4 dynamic tax advisory connections"}</div>
                          <div>&bull; {docLang === 'vi' ? "chuyên gia thiết kế ấn phẩm cao cấp" : "bespoke layout design studios"}</div>
                          <div>&bull; {docLang === 'vi' ? "cơ sở logistics và procurement thầm lặng" : "undergirding supply chain consultants"}</div>
                          <div>&bull; {docLang === 'vi' ? "đối tác đầu tư định chế nước ngoài" : "overseas banking transaction advisors"}</div>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              )}

              {/* ======================= PILLAR 4 CONTENT ======================= */}
              {activeTab === 3 && (
                <div className="space-y-8 text-neutral-800 leading-relaxed">
                  {/* Chapter 10 */}
                  <div className="space-y-3.5 border-b border-neutral-200 pb-6">
                    <h4 className="text-xs font-mono font-extrabold text-[#9a7d44] uppercase tracking-widest flex items-center gap-1.5">
                      <span className="w-4 h-4 rounded-none bg-neutral-950 text-white flex items-center justify-center font-black">10</span>
                      Chapter 10. Official v3.0 Triple-Layer Fee Structure
                    </h4>
                    <h3 className="text-xl font-serif font-black text-neutral-950 uppercase">
                      {docLang === 'vi' ? "Mô hình tính phí lũy tiến 3 lớp đồng hành" : "Three-Tier Adaptive Shared Gains Fee Matrix"}
                    </h3>

                    <div className="space-y-4 text-xs font-sans text-justify">
                      <p>
                        {docLang === 'vi' 
                          ? "Quy chế bảo mật quyền lợi tài chính được thiết lập qua 3 lớp chặt chẽ giúp đồng hành lâu dài cùng Nhà Sáng Lập, hạ thấp chi phí định kỳ cố định lúc còn non trẻ:"
                          : "We establish long-term financial alignment through our unique three-layer fee matrix, lowering early stage startup dry burns:"}
                      </p>

                      <div className="grid md:grid-cols-3 gap-4 font-mono text-[10px]">
                        
                        {/* Layer 1 */}
                        <div className="p-3 bg-neutral-50 border border-neutral-200 space-y-2">
                          <strong className="text-neutral-950 block font-serif font-bold uppercase text-[11px] pb-1 border-b border-neutral-300">LAYER 1. RETRAINER FEE</strong>
                          <span className="block text-neutral-600 font-sans leading-relaxed">
                            {docLang === 'vi' ? "Phí định kỳ hàng tháng từ 30M đến hơn 200M/tháng tùy kích thước deal để chi trả nhân sự thực địa túc trực và chi phí mạng lưới kết nối." : "Fixed monthly fee from 30M to 200M+ covering structural overheads, operational databases audits and network pipelines."}
                          </span>
                        </div>

                        {/* Layer 2 */}
                        <div className="p-3 bg-neutral-50 border border-neutral-200 space-y-2">
                          <strong className="text-neutral-950 block font-serif font-bold uppercase text-[11px] pb-1 border-b border-neutral-300">LAYER 2. SUCCESS FEE</strong>
                          <span className="block text-neutral-600 font-sans leading-relaxed">
                            {docLang === 'vi' ? "Tính thặng dư lũy tiến lùi dần từ 7.0% xuống 1.0% dựa trên khối lượng thực nhận trực tiếp. Đảm bảo tỷ lệ effective lý tưởng chỉ từ 1% - 3% cho deal lớn." : "Progressive tiered success fee descending from 7.0% to 1.0% of final funds cleared, yielding optimized 1.5-2.0% effective rates on big rounds."}
                          </span>
                        </div>

                        {/* Layer 3 */}
                        <div className="p-3 bg-neutral-50 border border-[#9a7d44] bg-[#fdfdfc] space-y-2">
                          <strong className="text-[#9a7d44] block font-serif font-bold uppercase text-[11px] pb-1 border-b border-amber-300">LAYER 3. FEE-INTO-EQUITY</strong>
                          <span className="block text-neutral-600 font-sans leading-relaxed">
                            {docLang === 'vi' ? "Khớp tối đa 30% - 50% thặng dư Phí Thành Công thành cổ phần công sở sở hữu để thể hiện sự trung thành cùng doanh nghiệp phát triển sau vòng." : "Conversion option transforming 30-50% success fee value into corporate equity (warrants/SAFE), locking alignment with founders postwar."}
                          </span>
                        </div>

                      </div>

                      {/* Rule 2026 */}
                      <div className="p-3 bg-rose-50 border border-rose-200 text-rose-950 font-sans text-xs italic">
                        <strong>{docLang === 'vi' ? "* Quy tắc cốt lõi năm đầu (2026):" : "* Strict 2026 Operational Boundaries:"}</strong> {docLang === 'vi'
                          ? "AG Capital Advisory CHƯA RÓT TIỀN MẶT đồng đầu tư trực tiếp trong năm đầu vận hành 2026. Mọi yếu tố thắt chặt Co-Investment chỉ thực hiện dưới dạng hoán đổi Phí Cố Vấn thành Cổ Phần (Fee-into-Equity). Tuyệt đối KHÔNG truyền thông sai lệch cấu trúc này."
                          : "AG Capital Advisory does not perform automatic cash co-investments during the 2026 calendar year. All co-investing structures are limited purely to Fee-into-Equity conversions. Avoid any claims suggesting external raw cash backing."}
                      </div>

                    </div>
                  </div>

                  {/* Chapter 11 - ADVANCED THEMED DYNAMIC CALCULATOR */}
                  <div className="space-y-4 border-b border-neutral-200 pb-6">
                    <h4 className="text-xs font-mono font-extrabold text-[#9a7d44] uppercase tracking-widest flex items-center gap-1.5">
                      <span className="w-4 h-4 rounded-none bg-neutral-950 text-white flex items-center justify-center font-black">11</span>
                      Chapter 11. Interactive Progressive Deal Fee Simulator & Invoice Creator
                    </h4>

                    {/* Interactive Calculator Section */}
                    <div className="bg-neutral-50 border-2 border-neutral-900 p-5 space-y-6 rounded-none">
                      <div className="flex justify-between items-center border-b border-neutral-300 pb-3">
                        <div className="flex items-center gap-2">
                          <Calculator className="text-[#9a7d44]" size={18} />
                          <span className="font-serif font-bold uppercase text-xs text-neutral-950">{docLang === 'vi' ? "Bộ máy mô phỏng biểu phí tư vấn lũy tiến" : "Bespoke Boardroom Progressive Fee Simulator"}</span>
                        </div>
                        <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest">v3.0 Engine</span>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6 items-start">
                        {/* Input Side */}
                        <div className="space-y-4 text-xs font-mono">
                          
                          {/* Slider */}
                          <div className="space-y-2">
                            <div className="flex justify-between items-center">
                              <span className="text-neutral-500 font-bold uppercase text-[9px]">{docLang === 'vi' ? "Kích Thước Vòng Gọi (Deal Size)" : "Target Raising Sum"}</span>
                              <span className="text-[#9a7d44] font-black text-sm">{dealSizeInput} {docLang === 'vi' ? "Tỷ đồng (B)" : "Billion VND (B)"}</span>
                            </div>
                            <input 
                              type="range" 
                              min="2" 
                              max="600" 
                              step="2"
                              value={dealSizeInput}
                              onChange={(e) => setDealSizeInput(Number(e.target.value))}
                              className="w-full accent-[#9a7d44] cursor-pointer h-1 bg-neutral-200 rounded-none appearance-none"
                            />
                            <div className="flex justify-between text-[8px] text-neutral-400">
                              <span>2B</span>
                              <span>150B</span>
                              <span>300B</span>
                              <span>600B+</span>
                            </div>
                          </div>

                          {/* Retainer Months duration choice */}
                          <div className="space-y-1.5">
                            <span className="text-neutral-500 font-bold uppercase text-[9px] block mb-1">{docLang === 'vi' ? "Số tháng túc trực cố vấn (Months)" : "Retainer Duration Months"}</span>
                            <div className="grid grid-cols-4 gap-1">
                              {[3, 6, 9, 12].map((m) => (
                                <button
                                  key={m}
                                  onClick={() => setCustomAdvisoryDays(m)}
                                  className={`py-1 px-1 rounded-none text-center border font-bold text-[10px] uppercase cursor-pointer ${
                                    customAdvisoryDays === m 
                                      ? 'bg-neutral-950 text-white border-neutral-950' 
                                      : 'bg-white text-neutral-550 border-neutral-250 hover:bg-neutral-50'
                                  }`}
                                >
                                  {m} {docLang === 'vi' ? "Tháng" : "Mos"}
                                </button>
                              ))}
                            </div>
                          </div>

                          {/* Toggle added Gov Retainer option */}
                          <div className="p-3 bg-white border border-neutral-300 space-y-1">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-1.5">
                                <ShieldCheck size={14} className="text-amber-600" />
                                <span className="font-serif font-bold text-[10px] text-neutral-950 uppercase">{docLang === 'vi' ? "Có tích hợp Governance" : "Embed Corporate Governance"}</span>
                              </div>
                              <input 
                                type="checkbox" 
                                checked={hasGovOption}
                                onChange={(e) => setHasGovOption(e.target.checked)}
                                className="accent-[#9a7d44] w-3.5 h-3.5 cursor-pointer rounded-none"
                              />
                            </div>
                            <p className="text-[9px] text-neutral-450 font-sans text-justify leading-relaxed pt-1">
                              {docLang === 'vi' 
                                ? "Tích hợp thêm 3 lớp tư vấn kiểm soát và tinh chỉnh cơ chế báo cáo HĐQT (+30 triệu đ / tháng)" 
                                : "Add dynamic triple-layer governance readiness support and boardroom structuring (+30M / mo)"}
                            </p>
                          </div>

                          <div className="pt-2">
                            <button
                              onClick={() => setShowInvoiceMemo(!showInvoiceMemo)}
                              className="w-full py-2 bg-neutral-950 hover:bg-neutral-900 border border-neutral-950 font-serif font-black uppercase text-[10px] tracking-widest text-[#9a7d44] transition-all cursor-pointer shadow-xs rounded-none"
                            >
                              {showInvoiceMemo ? (docLang === 'vi' ? "ẢN BẢN TRÌNH DUYỆT HỘI ĐỒNG" : "HIDE BOARDROOM MEMO") : (docLang === 'vi' ? "XUẤT BẢN TRÌNH DUYỆT HỘI ĐỒNG" : "GENERATE BOARDROOM MEMO")}
                            </button>
                          </div>

                        </div>

                        {/* Calculation Results Memo rendering */}
                        <div className="space-y-4">
                          <div className="space-y-2 font-sans">
                            <span className="block text-[8.5px] font-mono tracking-widest text-neutral-400 font-extrabold uppercase">{docLang === 'vi' ? "KẾT QUẢ PHÂN TÍCH TÀI CHÍNH" : "SIMULATION OUTFLOW MATRIX"}</span>
                            
                            <div className="grid grid-cols-2 gap-2 text-xs">
                              <div className="p-2.5 bg-neutral-905 text-white border-2 border-neutral-900 space-y-0.5 rounded-none">
                                <span className="block text-[9px] text-neutral-400 font-mono font-bold uppercase">{docLang === 'vi' ? "Tổng Phí Thành Công" : "Success Com. Fee"}</span>
                                <span className="block font-serif text-amber-500 font-black text-sm">{(resultFees.totalFee).toFixed(3)} tỷ VND</span>
                                <span className="block text-[8.5px] text-neutral-400">{(resultFees.totalFee * 1000).toLocaleString('vi-VN')} {docLang === 'vi' ? "Triệu VND" : "M VND"}</span>
                              </div>

                              <div className="p-2.5 bg-neutral-905 text-white border-2 border-neutral-900 space-y-0.5 rounded-none">
                                <span className="block text-[9px] text-neutral-400 font-mono font-bold uppercase">{docLang === 'vi' ? "Tỷ Lệ Thực Tế (Effective)" : "Effective Percent"}</span>
                                <span className="block font-serif text-white font-black text-sm">{(resultFees.effectiveRate).toFixed(2)} %</span>
                                <span className="block text-[8.5px] text-zinc-500 font-mono">{docLang === 'vi' ? "Thấp hơn phí broker gộp" : "Lower than flat broker fees"}</span>
                              </div>
                            </div>

                            <div className="p-3 bg-white border border-neutral-300 font-mono text-[9.5px] space-y-1.5">
                              <span className="text-neutral-500 font-bold uppercase block">{docLang === 'vi' ? "BẢNG TIẾN TRÌNH LŨY TIẾN:" : "TIER BREAKDOWN LOGS:"}</span>
                              <div className="space-y-1 divide-y divide-dotted divide-neutral-200">
                                {resultFees.breakdown.map((bLine, bIdx) => (
                                  <div key={bIdx} className="flex justify-between items-center pt-1 flex-wrap text-neutral-700 font-medium">
                                    <span>{bLine.tier} ({bLine.rate}%)</span>
                                    <span className="font-extrabold text-neutral-950">{(bLine.fee).toFixed(3)} tỷ VND</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Boardroom Memo Invoice Option */}
                      {showInvoiceMemo && (
                        <div className="p-5 bg-[#fdfdfb] border-2 border-neutral-900 space-y-4 text-xs font-serif leading-relaxed text-justify animate-fadeIn shadow-[3px_3px_0px_0px_#9a7d44] border-t-4 border-t-amber-600">
                          <div className="flex justify-between items-start border-b border-neutral-300 pb-3 text-[9.5px] font-mono">
                            <div>
                              <strong className="block text-neutral-950">AG CAPITAL ADVISORY</strong>
                              <span className="text-neutral-400">ADMINISTRATIVE COUNSEL MEMO</span>
                            </div>
                            <div className="text-right">
                              <strong className="block text-neutral-950">NO. AG-MEMO-2026-A</strong>
                              <span className="text-zinc-500">DATE: 2026-06-05 &bull; SECURITIES PRIVILEGED</span>
                            </div>
                          </div>

                          <div className="space-y-2.5 font-sans text-neutral-805 text-xs">
                            <p>
                              {docLang === 'vi'
                                ? `Kính gửi Anh/Chị Lãnh đạo Hội đồng thành viên, dựa trên quy mô deal mô phỏng trị giá ${dealSizeInput} tỷ VND, Mr. Tạ Minh Nghĩa đề xuất cơ cấu toán biểu phí hành chính đồng hành sau đây:`
                                : `Respected Boardroom Council, based on the Simulated Raising target of ${dealSizeInput} Billion VND, Mr. Ta Minh Nghia drafts the following proposed tactical aligned fee structures:`}
                            </p>

                            <ol className="space-y-2 pl-4 list-decimal text-neutral-700">
                              <li>
                                <strong>{docLang === 'vi' ? "Khoản 1. Biểu phí tích cực túc trực (Monthly Retainer):" : "Section 1. Advisory Retainer Commitment Fee:"}</strong>
                                <p className="text-[11px] text-neutral-600 pl-1">
                                  {docLang === 'vi'
                                    ? `Mức chi phí quy chế là ${(currentRetValues.fee / 1000000).toLocaleString('vi-VN')} triệu VND/tháng trong kỳ hạn đề xuất ${customAdvisoryDays} tháng. `
                                    : `Standard commitment rate is ${(currentRetValues.fee / 1000000).toLocaleString('vi-VN')}M VND/month for proposed duration of ${customAdvisoryDays} months. `}
                                  {hasGovOption ? (docLang === 'vi' ? "(Đã tích hợp thêm +30.000.000 đ/tháng phí Governance)" : "(Embodied added corporate Governance +30M/mo)") : ""}
                                </p>
                              </li>
                              <li>
                                <strong>{docLang === 'vi' ? "Khoản 2. Phí hỗ tương thành công (Tiered Success Fee):" : "Section 2. Progressive Shared Success Fee Rate:"}</strong>
                                <p className="text-[11px] text-neutral-600 pl-1 text-justify.5">
                                  {docLang === 'vi'
                                    ? `Tổng giá trị đóng thặng dư tỷ lệ lũy tiến là ${(resultFees.totalFee).toFixed(3)} tỷ VND (Phế thực nhận hiệu dụng: ${resultFees.effectiveRate.toFixed(2)}%). Khoản phế bảo lãnh này KHÔNG cấn trừ vào Layer 1 Retainer.`
                                    : `Progressive success commission sum yields ${(resultFees.totalFee).toFixed(3)} Billion VND (yielding exactly ${resultFees.effectiveRate.toFixed(2)}% effective rates). Retainers are not deductible from success commissions.`}
                                </p>
                              </li>
                              <li>
                                <strong>{docLang === 'vi' ? "Khoản 3. Cam kết chuyển hóa hoán gộp cổ phần (Fee-into-Equity Option):" : "Section 3. Fee-into-Equity Aligned Lock-in:"}</strong>
                                <p className="text-[11px] text-neutral-600 pl-1 text-justify">
                                  {docLang === 'vi'
                                    ? `Nhà Sáng Lập được quyền hoán đổi quy đổi tối đa từ 30% đến 50% thặng dư Phí Thành Công (tương đương ${(resultFees.totalFee * 0.3).toFixed(3)} - ${(resultFees.totalFee * 0.5).toFixed(3)} tỷ VND) thành cổ phiếu sở hữu trực tiếp chuẩn giá trị định vị dòng tiền vòng gọi.`
                                    : `The Founders preserve rights to convert 30-50% success fee ratios (equating to ${(resultFees.totalFee * 0.3).toFixed(3)}B - ${(resultFees.totalFee * 0.5).toFixed(3)}B VND values) directly into company shares locked for 12-24 mos.`}
                                </p>
                              </li>
                            </ol>
                          </div>

                          <div className="pt-2 border-t border-neutral-250 flex justify-between items-center text-[10px] font-mono text-neutral-500">
                            <span>{docLang === 'vi' ? "ĐÃ KIỂM NGHỆM TINH THẦN SỐ LIỆU V3.0" : "SOP METRICS CONV. v3.0"}</span>
                            <span className="font-bold underline text-amber-600 cursor-pointer">{docLang === 'vi' ? "In Bản Đề Xuất" : "Print Board Report"}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Chapter 12 */}
                  <div className="space-y-4">
                    <h4 className="text-xs font-mono font-extrabold text-[#9a7d44] uppercase tracking-widest flex items-center gap-1.5">
                      <span className="w-4 h-4 rounded-none bg-neutral-950 text-white flex items-center justify-center font-black">12</span>
                      Chapter 12. 3-Year Strategic Roadmap (2026 - 2028)
                    </h4>
                    
                    <div className="grid md:grid-cols-3 gap-4 text-xs font-sans">
                      <div className="p-3.5 bg-neutral-50 border border-neutral-200 space-y-1.5">
                        <span className="p-1 px-2 text-[9px] font-mono font-bold bg-neutral-950 text-amber-500 rounded-none w-fit block tracking-widest">2026 - FOUNDATION</span>
                        <strong className="block text-neutral-900 font-serif font-black uppercase text-xs">{docLang === 'vi' ? "Xây dựng bệ đỡ" : "Focus on Execution Gaps"}</strong>
                        <p className="text-neutral-600 text-[11px] leading-relaxed text-justify">
                          {docLang === 'vi'
                            ? "Khởi chạy hoạt động tập trung Pre-Seed đến Series A (phạm vi từ 2 tỷ - 50 tỷ đồng). Đội ngũ tinh nhuệ 2-3 nhân sự chủ chốt. Hoàn thiện 6 biểu mẫu văn bản pháp lý chuẩn song ngữ, xử lý túc trực 4-6 deal song hành."
                            : "Launch operations targeting Pre-Seed through Series A (2-50B VND). Core team of 2-3 members. Complete standard bilingual contracts, handling 4-6 active portfolios."}
                        </p>
                      </div>

                      <div className="p-3.5 bg-neutral-50 border border-neutral-200 space-y-1.5">
                        <span className="p-1 px-2 text-[9px] font-mono font-bold bg-[#9a7d44] text-white rounded-none w-fit block tracking-widest">2027 - EXPANSION</span>
                        <strong className="block text-neutral-900 font-serif font-black uppercase text-xs">{docLang === 'vi' ? "Mở rộng quy mô" : "Tackling Series B rounds"}</strong>
                        <p className="text-neutral-600 text-[11px] leading-relaxed text-justify">
                          {docLang === 'vi'
                            ? "Mở rộng tiếp cận deal Series B & mảng gọi vốn tư nhân PE (phạm vi 50 tỷ - 200 tỷ đồng). Phát triển nhân sự lên 5-6 người, bổ sung Growth Equity và Core Governance Leads, gia nhập mạng lưới quỹ ngoại Singapore."
                            : "Ascend raises towards Series B and growth equity ranges (50-200B VND). Grow core staff counts to 5-6 members, including Corporate Governance and Growth Equity leads."}
                        </p>
                      </div>

                      <div className="p-3.5 bg-neutral-50 border border-neutral-200 space-y-1.5">
                        <span className="p-1 px-2 text-[9px] font-mono font-bold bg-[#9a7d44] text-white rounded-none w-fit block tracking-widest">2028 - FULL SPECTRUM</span>
                        <strong className="block text-neutral-900 font-serif font-black uppercase text-xs">{docLang === 'vi' ? "Bảo phủ hành lang" : "Full coverage limits"}</strong>
                        <p className="text-neutral-600 text-[11px] leading-relaxed text-justify">
                          {docLang === 'vi'
                            ? "Thực thi toàn chu trình: Pre-Seed lên đến Series D và các giao dịch sáp nhập M&A quy mô cực lớn (quy mô đến 500+ tỷ đồng). Đội ngũ hoàn thiện 8-12 người, thiết lập bộ máy M&A quốc tế chuyên nghiệp."
                            : "Realize full transaction coverage from starting platforms up to complex corporate conversions and buy-side/sell-side M&A deals (targets reaching 500B+ VND)."}
                        </p>
                      </div>
                    </div>
                  </div>

                </div>
              )}

              {/* ======================= PILLAR 5 CONTENT ======================= */}
              {activeTab === 4 && (
                <div className="space-y-8 text-neutral-800 leading-relaxed font-sans">
                  {/* Chapter 13 & 14 */}
                  <div className="grid md:grid-cols-2 gap-6 border-b border-neutral-200 pb-6 text-xs">
                    <div className="space-y-3">
                      <h4 className="text-[11px] font-mono font-extrabold text-[#9a7d44] uppercase tracking-widest flex items-center gap-1.5">
                        <span className="w-4 h-4 rounded-none bg-neutral-950 text-white flex items-center justify-center font-black">13</span>
                        Strategic File & Documents System
                      </h4>
                      <p className="text-neutral-600 text-justify font-sans leading-relaxed">
                        {docLang === 'vi'
                          ? "Hệ thống tài liệu được quy hoạch ngăn nắp với các thư mục phân mã hành chính (SOP, GOV, Form, MA) và các văn bản mẫu song ngữ sẵn có (NDA, Engagement Letter, SLA)."
                          : "Strategy library is strictly structured using pre-vetted catalog codes (SOPs, Form lists, M&As) paired with ready-to-run bilingual templates (NDA, SOW, SLAs)."}
                      </p>
                    </div>

                    <div className="space-y-3.5">
                      <h4 className="text-[11px] font-mono font-extrabold text-[#9a7d44] uppercase tracking-widest flex items-center gap-1.5">
                        <span className="w-4 h-4 rounded-none bg-neutral-950 text-white flex items-center justify-center font-black">14</span>
                        Brand Voice & Communications Guidelines
                      </h4>
                      <table className="w-full text-[10px] border border-neutral-200">
                        <thead>
                          <tr className="bg-neutral-100 font-mono text-[9px] uppercase border-b border-neutral-200">
                            <th className="p-1 border-r border-neutral-200">{docLang === 'vi' ? "Từ nên dùng" : "Prefer to Use"}</th>
                            <th className="p-1">{docLang === 'vi' ? "Từ cần tránh" : "Must Avoid / Ban"}</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-neutral-200 text-neutral-650">
                          <tr>
                            <td className="p-1.5 border-r border-neutral-200 text-emerald-800 font-bold">Capital readiness, long-term alignment, governance reform</td>
                            <td className="p-1.5 text-rose-800 italic">Cam kết gọi vốn 100%, cơ hội vàng đầu tư chắc thắng, bao lỗ</td>
                          </tr>
                          <tr>
                            <td className="p-1.5 border-r border-neutral-200 text-emerald-800 font-bold">Boutique capital, advisory, matchmaking, process optimization</td>
                            <td className="p-1.5 text-rose-805 italic">Cò đất, trung giới tài chính, broker hoa hồng nóng, môi giới</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Chapter 15 & 16 */}
                  <div className="grid md:grid-cols-2 gap-6 border-b border-neutral-200 pb-6 text-xs text-justify">
                    <div className="space-y-3">
                      <h4 className="text-[11px] font-mono font-extrabold text-[#9a7d44] uppercase tracking-widest flex items-center gap-1.5">
                        <span className="w-4 h-4 rounded-none bg-neutral-950 text-white flex items-center justify-center font-black">15</span>
                        Brand Aesthetic Guidelines
                      </h4>
                      <p className="text-neutral-600 leading-relaxed">
                        {docLang === 'vi'
                          ? "Quy chuẩn mã màu HEX chính thức: Deep Navy (#1F3A5F) cho tiêu đề, Advisory Blue (#2E75B6) làm điểm nhấn dòng, Signature Gold (#C9A227) cho hoa văn, Midnight Black (#000000) bảo chứng tối và Soft Ivory (#F5F2EA) phủ nhẹ nền sáng phụ trợ."
                          : "Official palette HEX markers: Deep Navy (#1F3A5F) headings, Advisory Blue (#2E75B6) interfaces, Signature Gold (#C9A227) logos, Midnight Black (#000000) borders, and Soft Ivory (#F5F2EA) background grids."}
                      </p>
                      <div className="flex gap-1.5 py-1">
                        {["#1F3A5F", "#2E75B6", "#C9A227", "#000000", "#F5F2EA"].map((cValue) => (
                          <div key={cValue} className="space-y-1 text-center text-[8.5px] font-mono">
                            <div className="w-7 h-7 rounded-none border border-neutral-900" style={{ backgroundColor: cValue }} />
                            <span>{cValue}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h4 className="text-[11px] font-mono font-extrabold text-[#9a7d44] uppercase tracking-widest flex items-center gap-1.5">
                        <span className="w-4 h-4 rounded-none bg-neutral-950 text-white flex items-center justify-center font-black">16</span>
                        Legal Rules, Compliance & Guidelines
                      </h4>
                      <ul className="space-y-1 list-disc pl-4 text-xs text-neutral-600 leading-relaxed text-justify">
                        <li>{docLang === 'vi' ? "Tuyệt đối không tự xưng là công ty quản lý quỹ, công ty chứng khoán chính thức." : "Never declare authorized broker status under regulatory state lists without certified licenses."}</li>
                        <li>{docLang === 'vi' ? "Mọi cấu trúc chuyển đổi phí (Fee-into-Equity) đều phải được ban cố vấn rà soát." : "All success commission swaps must undergo legal audit review."}</li>
                        <li>{docLang === 'vi' ? "Trường hợp M&A bắt buộc nghiên cứu kỹ rào cản Antritrust về độc quyền liên thông." : "M&A target lists require checking antitrust exposure risk values."}</li>
                      </ul>
                    </div>
                  </div>

                  {/* Chapter 17 & 18 */}
                  <div className="space-y-5 text-xs text-justify">
                    <h4 className="text-[11px] font-mono font-extrabold text-[#9a7d44] uppercase tracking-widest flex items-center gap-1.5">
                      <span className="w-4 h-4 rounded-none bg-neutral-950 text-white flex items-center justify-center font-black">17</span>
                      Chapter 17 & 18. Acronym Dictionary & 14-Section Company Profile Blueprint
                    </h4>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="p-3 bg-neutral-50 border border-neutral-200">
                        <strong className="block text-[10px] font-mono uppercase tracking-widest pb-1.5 mb-2 border-b border-neutral-300 text-neutral-950">ABBREVIATION STANDARDS (DICTIONARY)</strong>
                        <div className="grid grid-cols-2 gap-1 font-mono text-[10px] text-neutral-700">
                          <div><strong>MP:</strong> Managing Partner</div>
                          <div><strong>DA:</strong> Deal Analyst</div>
                          <div><strong>NDA:</strong> Non-Disclosure Agreement</div>
                          <div><strong>IM:</strong> Information Memorandum</div>
                          <div><strong>SPA:</strong> Share Purchase Agreement</div>
                          <div><strong>SLA:</strong> Service Level Agreement</div>
                          <div><strong>ROFR:</strong> Right of First Refusal</div>
                          <div><strong>SOP:</strong> Standard Operating Setup</div>
                        </div>
                      </div>

                      <div className="p-3 bg-neutral-50 border border-neutral-200">
                        <strong className="block text-[10px] font-mono uppercase tracking-widest pb-1.5 mb-2 border-b border-neutral-300 text-neutral-950">14-SECTION ROADSHOW Blueprints</strong>
                        <p className="text-[10px] leading-relaxed text-neutral-600">
                          {docLang === 'vi'
                            ? "Khung bố cục 14 mục chuẩn khuyến nghị cho Pitch Deck gọi vốn của doanh nghiệp: (1) Cover, (2) Overview, (3) Vision & Values, (4) DNA, (5) Industry & Raising limits, (6) Service Structure-8, (7) Governance, (8) M&A goals, (9) Operational Step Mappings, (10) Fee structures, (11) 3-Year Mapped Roadmaps, (12) Key Advisory Advantages, (13) Leadership bios, (14) Contacts Panel."
                            : "Standardized 14-slide pipeline checklist: (1) Cover visual, (2) Business Overview summary, (3) Vision & Team values, (4) DNA pillars, (5) Sourcing target limits, (6) 8 Core Services, (7) Governance readiness, (8) Growth/M&A goals, (9) Combined operating timelines, (10) Pricing layers, (11) 3-Year Mappings, (12) Why AG Capital, (13) Advisory Leadership grid, (14) Contact details."}
                        </p>
                      </div>
                    </div>
                  </div>

                </div>
              )}

            </motion.div>
          </AnimatePresence>
        </main>

      </div>
    </div>
  );
}
