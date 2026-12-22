import { useState, useEffect } from 'react';
import { 
  Printer, 
  MapPin, 
  Mail, 
  Phone, 
  ChevronRight, 
  Sparkles, 
  Briefcase, 
  GraduationCap, 
  FileCheck, 
  BookOpen, 
  Languages, 
  Maximize2, 
  SlidersHorizontal,
  ChevronLeft,
  Settings,
  Compass,
  FileCheck2,
  Award
} from 'lucide-react';
import * as dataVi from '../data';
import * as dataEn from '../dataEn';

interface PrintPreviewProps {
  initialLang?: 'vi' | 'en';
}

export default function PrintPreview({ initialLang = 'vi' }: PrintPreviewProps) {
  const [lang, setLang] = useState<'vi' | 'en'>(initialLang);
  const [fontSize, setFontSize] = useState<string>("10pt");
  const [lineHeight, setLineHeight] = useState<string>("1.3");
  const [marginSize, setMarginSize] = useState<string>("12mm");
  const [highlightKeyResults, setHighlightKeyResults] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<'all' | 'p1' | 'p2' | 'p3' | 'p4'>('all');

  // Synchronize language with prop change
  useEffect(() => {
    setLang(initialLang);
  }, [initialLang]);

  const currentData = lang === 'en' ? dataEn : dataVi;
  const { 
    personalInfo, 
    bioSummary, 
    objective,
    workExperiences, 
    education, 
    additionalTraining, 
    languages 
  } = currentData;

  const handlePrint = () => {
    window.print();
  };

  // Pre-split the experience array into exact page compartments to ensure NO ugly layout cutoffs during print.
  // We know there are 11 professional experiences. 
  // Page 2 Compartment: Heavyweight Leadership Roles (AG Invest, NEXA Ecosystem, UMALL JSC) from 2020 to Present.
  const page2Experiences = workExperiences.filter(exp => 
    ["ag_invest", "nexa", "umall"].includes(exp.id)
  );

  // Page 3 Compartment: Core Strategic Operations (Phuc Sinh / K Coffee, Academic Mentoring, ITC Group, ORI JSC, VNP JSC)
  const page3Experiences = workExperiences.filter(exp => 
    ["kcoffee", "teaching", "itc_group", "ori_jsc", "vnp_jsg"].includes(exp.id)
  );

  // Page 4 Compartment: Early Executive & Engineering Milestones (Logistics Operations, TDS Co, Cotec Cement, Lilama, Sabeco)
  const page4Experiences = workExperiences.filter(exp => 
    ["operation_fmcg_delivery", "tds_co", "cotec", "lilama", "sabeco"].includes(exp.id)
  );

  // Layout styling objects
  const containerStyle = {
    fontSize: fontSize,
    lineHeight: lineHeight,
  };

  const pageStyle = (pageNum: number) => ({
    padding: marginSize,
    boxSizing: 'border-box' as const,
    display: activeTab === 'all' || activeTab === `p${pageNum}` ? 'flex' : 'none',
  });

  return (
    <div className="space-y-6">
      {/* Configuration Hub - Controls for Digital/Print Layout */}
      <div className="no-print bg-white border-2 border-neutral-900 p-5 rounded-none shadow-[4px_4px_0px_0px_#1a1a1a] space-y-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse"></span>
              <span className="text-xs font-black text-neutral-900 font-mono tracking-widest uppercase">
                {lang === 'vi' ? "XUẤT BẢN FILE IN CHUẨN PDF (3-4 TRANG)" : "HIGH-FIDELITY PDF PRINT CONJECTURE (3-4 PAGES)"}
              </span>
            </div>
            <p className="text-xs text-neutral-500 font-sans font-medium">
              {lang === 'vi' 
                ? "Dàn trang thông minh, tính toán co dãn biên lề tự động, khoanh vùng nội dung tránh rách trang hoặc bị cắt ngang giữa dòng."
                : "Engineered strict page breaks with adjustable layout density to secure exact, premium multi-page dossiers."}
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 w-full md:w-auto">
            {/* Choose language */}
            <div className="flex rounded-none border-2 border-neutral-900 p-0.5 bg-white text-xs font-bold font-mono">
              <button 
                onClick={() => setLang('vi')}
                className={`px-3 py-1.5 transition-all cursor-pointer ${lang === 'vi' ? 'bg-[#1a1a1a] text-white' : 'text-neutral-550 hover:bg-neutral-100'}`}
              >
                VI
              </button>
              <button 
                onClick={() => setLang('en')}
                className={`px-3 py-1.5 transition-all cursor-pointer ${lang === 'en' ? 'bg-[#1a1a1a] text-white' : 'text-neutral-550 hover:bg-neutral-100'}`}
              >
                EN
              </button>
            </div>

            {/* Direct Print Trigger Button */}
            <button
              onClick={handlePrint}
              className="px-5 py-2 rounded-none bg-neutral-950 hover:bg-neutral-900 text-amber-500 text-xs font-serif font-black tracking-widest uppercase transition-all shadow-[3px_3px_0px_0px_#9a7d44] flex items-center gap-2 cursor-pointer"
            >
              <Printer size={14} /> 
              {lang === 'vi' ? "IN NGAY HOẶC LƯU PDF" : "PRINT OR SAVE PDF"}
            </button>
          </div>
        </div>

        {/* Dynamic Controls Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-3 border-t border-neutral-150 text-xs">
          {/* Controls - Font Sizing */}
          <div className="space-y-1">
            <span className="block font-mono font-bold text-neutral-400 uppercase tracking-wider text-[10px]">
              {lang === 'vi' ? "Cỡ chữ hồ sơ" : "Font Sizing Standard"}
            </span>
            <div className="flex gap-1">
              {["9.5pt", "10pt", "10.5pt", "11pt"].map((val) => (
                <button
                  key={val}
                  onClick={() => setFontSize(val)}
                  className={`flex-1 py-1 rounded-none border text-[10px] font-bold transition-all cursor-pointer ${
                    fontSize === val ? "bg-neutral-900 text-white border-neutral-900" : "bg-neutral-50 text-neutral-600 border-neutral-300 hover:bg-neutral-100"
                  }`}
                >
                  {val}
                </button>
              ))}
            </div>
          </div>

          {/* Controls - Line Height */}
          <div className="space-y-1">
            <span className="block font-mono font-bold text-neutral-400 uppercase tracking-wider text-[10px]">
              {lang === 'vi' ? "Khay giãn dòng" : "Line Height density"}
            </span>
            <div className="flex gap-1">
              {[
                { label: lang === 'vi' ? "Hẹp" : "Dense", val: "1.25" },
                { label: lang === 'vi' ? "Chuẩn" : "Std", val: "1.35" },
                { label: lang === 'vi' ? "Cơ bản" : "Base", val: "1.45" }
              ].map((item) => (
                <button
                  key={item.val}
                  onClick={() => setLineHeight(item.val)}
                  className={`flex-1 py-1 rounded-none border text-[10px] font-bold transition-all cursor-pointer ${
                    lineHeight === item.val ? "bg-neutral-900 text-white border-neutral-900" : "bg-neutral-50 text-neutral-500 border-neutral-300 hover:bg-neutral-100"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Controls - Margins */}
          <div className="space-y-1">
            <span className="block font-mono font-bold text-neutral-400 uppercase tracking-wider text-[10px]">
              {lang === 'vi' ? "Căn lề trang in" : "Margin Geometry"}
            </span>
            <div className="flex gap-1">
              {[
                { label: "10mm", val: "10mm" },
                { label: "12mm", val: "12mm" },
                { label: "15mm", val: "15mm" },
                { label: "18mm", val: "18mm" }
              ].map((item) => (
                <button
                  key={item.val}
                  onClick={() => setMarginSize(item.val)}
                  className={`flex-1 py-1 rounded-none border text-[10px] font-bold transition-all cursor-pointer ${
                    marginSize === item.val ? "bg-neutral-900 text-white border-neutral-900" : "bg-neutral-50 text-neutral-500 border-neutral-300 hover:bg-neutral-100"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1">
            <span className="block font-mono font-bold text-neutral-400 uppercase tracking-wider text-[10px]">
              {lang === 'vi' ? "Bộ lọc hiển thị thử" : "Simulate Page View"}
            </span>
            <span className="text-[10px] text-neutral-400 block mt-1 leading-normal font-sans font-semibold">
              {lang === 'vi' ? "In thực tế xuất 4 trang rõ rệt" : "Exports strictly to 4 independent pages"}
            </span>
          </div>
        </div>

        {/* Page Switcher Tabs for Digital Workspace */}
        <div className="flex bg-neutral-150 p-1 border-2 border-neutral-900 justify-start overflow-x-auto gap-1 text-xs">
          <button 
            onClick={() => setActiveTab('all')}
            className={`px-3 py-1.5 font-bold font-mono uppercase tracking-wider cursor-pointer ${activeTab === 'all' ? 'bg-neutral-900 text-white shadow-[2px_2px_0px_0px_#9a7d44]' : 'text-neutral-600 hover:bg-neutral-100'}`}
          >
            {lang === 'vi' ? "Xem Tất Cả 4 Trang" : "All 4 Layout Sheets"}
          </button>
          <span className="text-neutral-400 self-center font-bold px-1">|</span>
          <button 
            onClick={() => setActiveTab('p1')}
            className={`px-3 py-1.5 font-bold font-mono cursor-pointer ${activeTab === 'p1' ? 'bg-[#9a7d44] text-white' : 'text-neutral-650 hover:bg-neutral-100'}`}
          >
            {lang === 'vi' ? "Trang 1: Định Vị & Năng Lực" : "Page 1: Bio & Pillars"}
          </button>
          <button 
            onClick={() => setActiveTab('p2')}
            className={`px-3 py-1.5 font-bold font-mono cursor-pointer ${activeTab === 'p2' ? 'bg-[#9a7d44] text-white' : 'text-neutral-650 hover:bg-neutral-100'}`}
          >
            {lang === 'vi' ? "Trang 2: Vận Hành 2020-2025" : "Page 2: Executive 2020-2025"}
          </button>
          <button 
            onClick={() => setActiveTab('p3')}
            className={`px-3 py-1.5 font-bold font-mono cursor-pointer ${activeTab === 'p3' ? 'bg-[#9a7d44] text-white' : 'text-neutral-650 hover:bg-neutral-100'}`}
          >
            {lang === 'vi' ? "Trang 3: Vận Hành 2006-2024" : "Page 3: Executive 2006-2024"}
          </button>
          <button 
            onClick={() => setActiveTab('p4')}
            className={`px-3 py-1.5 font-bold font-mono cursor-pointer ${activeTab === 'p4' ? 'bg-[#9a7d44] text-white' : 'text-neutral-650 hover:bg-neutral-100'}`}
          >
            {lang === 'vi' ? "Trang 4: Học Vấn & Vận Tốc" : "Page 4: Academia & Legacy"}
          </button>
        </div>
      </div>

      {/* Realistic Paper Workspace */}
      <div className="bg-neutral-100/75 border border-neutral-200 py-8 px-2 md:px-6 flex flex-col items-center gap-8 overflow-x-auto print:bg-transparent print:p-0 print:m-0 print:border-none print:flex print:flex-col print:gap-0">
        
        {/* ==================================== PAGE 1 ==================================== */}
        <article 
          style={{ ...containerStyle, ...pageStyle(1) }}
          className="print-full-width bg-white w-full max-w-[210mm] min-h-[297mm] h-[297mm] shadow-2xl relative border border-neutral-300 flex flex-col justify-between print:border-none print:shadow-none print:min-h-[297mm] print:h-[297mm]"
        >
          {/* Inner Content Area */}
          <div className="space-y-4">
            
            {/* Top Minimalist Header */}
            <div className="border-b-4 border-neutral-900 pb-4">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-2 text-neutral-900">
                <div>
                  <span className="text-[10px] font-mono tracking-widest text-[#9a7d44] uppercase font-extrabold block">
                    {lang === 'vi' ? "BẢN HỒ SƠ LÃNH ĐẠO HỢP TÁC CHIẾN LƯỢC" : "STRATEGIC EXECUTIVE ADVISOR DOSSIER"}
                  </span>
                  <h1 className="text-3xl font-serif font-black tracking-tight uppercase leading-tight mt-1.5">
                    {personalInfo.name}
                  </h1>
                  <p className="text-[10px] md:text-xs font-bold text-neutral-800 tracking-wide uppercase leading-relaxed font-sans mt-0.5">
                    {personalInfo.title}
                  </p>
                </div>
                
                {/* Clean print top contacts */}
                <div className="md:text-right border-t md:border-t-0 md:border-l border-neutral-200 pt-2 md:pt-0 pl-0 md:pl-4 text-[9px] text-neutral-600 font-mono space-y-0.5">
                  <div className="flex items-center md:justify-end gap-1.5 font-bold">
                    <span>{personalInfo.phone}</span>
                    <Phone size={10} className="text-[#9a7d44]" />
                  </div>
                  <div className="flex items-center md:justify-end gap-1.5 font-bold">
                    <span>{personalInfo.email}</span>
                    <Mail size={10} className="text-[#9a7d44]" />
                  </div>
                  {personalInfo.address && (
                    <div className="flex items-center md:justify-end gap-1.5 font-bold">
                      <span>{personalInfo.address}</span>
                      <MapPin size={10} className="text-[#9a7d44]" />
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Section 1: Executive Summary */}
            <section className="space-y-2">
              <h2 className="text-xs font-serif font-black text-neutral-950 border-b-2 border-neutral-900 pb-1 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles size={11} className="text-[#9a7d44]" />
                {lang === 'vi' ? "I. Tóm Tắt Định Vị & Bản Lĩnh Thực Chiến" : "I. Executive Summary & Core Positioning"}
              </h2>
              <div 
                className="text-neutral-700 font-sans text-justify leading-relaxed font-normal space-y-2"
                style={{ fontSize: "9.2pt" }}
              >
                {bioSummary.slice(0, 3).map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </section>

            {/* Section 2: Strategy Goals */}
            <section className="space-y-2">
              <h2 className="text-xs font-serif font-black text-neutral-950 border-b-2 border-neutral-900 pb-1 uppercase tracking-wider flex items-center gap-1.5">
                <Compass size={11} className="text-[#9a7d44]" />
                {lang === 'vi' ? "II. Tầm Nhìn Chiến Lược & Tư Duy Kiến Tạo" : "II. Boardroom Vision & Career Objective"}
              </h2>
              <div 
                className="text-neutral-750 font-sans text-justify leading-relaxed bg-neutral-50/50 p-3 border border-neutral-200"
                style={{ fontSize: "9.2pt" }}
              >
                <div className="space-y-1.5">
                  {objective.paragraphs.map((para, pIdx) => (
                    <p key={pIdx}>
                      {para.includes("Good capital begins with good governance.") ? (
                        <span>
                          {para.split("Good capital begins with good governance.")[0]}
                          <strong className="text-[#9a7d44] font-bold italic">&ldquo;Good capital begins with good governance. Lasting value begins beyond the round.&rdquo;</strong>
                          {para.split("Good capital begins with good governance.")[1]}
                        </span>
                      ) : para}
                    </p>
                  ))}
                </div>
              </div>
            </section>

            {/* Section 3: Pillars of Excellence */}
            <section className="space-y-2">
              <h2 className="text-xs font-serif font-black text-neutral-950 border-b-2 border-neutral-900 pb-1 uppercase tracking-wider flex items-center gap-1.5">
                <FileCheck size={11} className="text-[#9a7d44]" />
                {lang === 'vi' ? "III. Các Trụ Cột Năng Lực Cốt Lõi (Operational Pillars)" : "III. Core Pillars of Strategy & Domain Expertise"}
              </h2>
              <div className="grid grid-cols-5 gap-3" style={{ fontSize: "9pt" }}>
                {/* Render condensed pillars */}
                {currentData.expertiseAreas.map((area) => (
                  <div key={area.id} className="border border-neutral-250 p-2 space-y-1">
                    <h3 className="font-serif font-black text-neutral-950 leading-tight text-[10px] uppercase border-b border-neutral-200 pb-1">
                      {lang === 'vi' ? area.title.split('—')[0] : area.titleEnglish.split('—')[0]}
                    </h3>
                    <p className="text-neutral-550 leading-normal font-sans text-[8.2px] text-justify font-medium">
                      {area.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

          </div>

          {/* Running Footer - Strict and Elegant */}
          <footer className="border-t border-neutral-200 pt-2 mt-auto text-left flex justify-between font-mono text-[8px] text-neutral-400 font-bold uppercase tracking-widest">
            <span>{personalInfo.name} &bull; AG Capital Advisory</span>
            <span>{lang === 'vi' ? "Hồ Sơ Năng Lực — Trang 1 / 4" : "Executive Dossier — Page 1 of 4"}</span>
          </footer>
        </article>

        {/* ==================================== PAGE 2 ==================================== */}
        <article 
          style={{ ...containerStyle, ...pageStyle(2) }}
          className="print-full-width bg-white w-full max-w-[210mm] min-h-[297mm] h-[297mm] shadow-2xl relative border border-neutral-300 flex flex-col justify-between print:border-none print:shadow-none print:min-h-[297mm] print:h-[297mm]"
        >
          {/* Inner Content Area */}
          <div className="space-y-3.5">
            
            <h2 className="text-xs font-serif font-black text-neutral-950 border-b-2 border-neutral-900 pb-1 uppercase tracking-wider flex items-center gap-1.5">
              <Briefcase size={11} className="text-[#9a7d44]" />
              {lang === 'vi' ? "IV. Kinh Nghiệm Điều Hành Trọng Điểm (Selected Executive Experience: 2020 - Present)" : "IV. Heavyweight Leadership Records (Strategic Operations: 2020 - Present)"}
            </h2>

            <div className="space-y-4">
              {page2Experiences.map((exp) => (
                <div key={exp.id} className="space-y-1.5">
                  {/* Title and duration block */}
                  <div className="flex justify-between items-baseline border-b border-neutral-200 pb-1">
                    <div>
                      <span className="font-serif font-black text-neutral-950 text-sm">{exp.role}</span>
                      <span className="text-neutral-400 font-bold text-xs mx-1.5">|</span>
                      <span className="font-sans font-extrabold text-[#9a7d44] text-xs uppercase tracking-wide">{exp.company}</span>
                    </div>
                    <span className="text-[9px] font-mono font-bold text-neutral-105 bg-neutral-100 border border-neutral-250 px-2 py-0.5 select-none">{exp.period}</span>
                  </div>

                  {/* Summary of mission */}
                  <p className="text-neutral-600 font-sans italic text-[8.7pt] leading-normal font-medium text-justify">
                    {exp.description}
                  </p>

                  {/* Responsibilities list */}
                  <ul className="list-disc pl-4 space-y-1 text-neutral-750 font-sans text-[8.5pt]" style={{ lineHeight: '1.3' }}>
                    {exp.responsibilities.map((resp, rIdx) => (
                      <li key={rIdx} className="text-justify leading-relaxed pl-1">
                        {resp}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

          </div>

          {/* Running Footer */}
          <footer className="border-t border-neutral-200 pt-2 mt-auto text-left flex justify-between font-mono text-[8px] text-neutral-400 font-bold uppercase tracking-widest">
            <span>{personalInfo.name} &bull; AG Capital Advisory</span>
            <span>{lang === 'vi' ? "Hồ Sơ Năng Lực — Trang 2 / 4" : "Executive Dossier — Page 2 of 4"}</span>
          </footer>
        </article>

        {/* ==================================== PAGE 3 ==================================== */}
        <article 
          style={{ ...containerStyle, ...pageStyle(3) }}
          className="print-full-width bg-white w-full max-w-[210mm] min-h-[297mm] h-[297mm] shadow-2xl relative border border-neutral-300 flex flex-col justify-between print:border-none print:shadow-none print:min-h-[297mm] print:h-[297mm]"
        >
          {/* Inner Content Area */}
          <div className="space-y-3.5">
            
            <h2 className="text-xs font-serif font-black text-neutral-950 border-b-2 border-neutral-900 pb-1 uppercase tracking-wider flex items-center gap-1.5">
              <Briefcase size={11} className="text-[#9a7d44]" />
              {lang === 'vi' ? "IV. Kinh Nghiệm Điều Hành Thực Chiến (Tiếp Theo: 2006 - 2024)" : "IV. Strategic Operational Record (Continued Focus: 2006 - 2024)"}
            </h2>

            <div className="space-y-3.5">
              {page3Experiences.map((exp) => (
                <div key={exp.id} className="space-y-1">
                  {/* Title and duration block */}
                  <div className="flex justify-between items-baseline border-b border-neutral-200 pb-0.5">
                    <div>
                      <span className="font-serif font-black text-neutral-950 text-xs">{exp.role}</span>
                      <span className="text-neutral-300 font-bold text-[10px] mx-1">|</span>
                      <span className="font-sans font-extrabold text-[#9a7d44] text-[10px] uppercase tracking-wide">{exp.company}</span>
                    </div>
                    <span className="text-[8px] font-mono font-bold text-neutral-500">{exp.period}</span>
                  </div>

                  {/* Summary */}
                  <p className="text-neutral-550 font-sans italic text-[8.2pt] leading-normal font-medium text-justify">
                    <strong>{lang === 'vi' ? "Nội dung điều hành:" : "Mandate Summary:"}</strong> {exp.description}
                  </p>

                  {/* Responsibilities list (Limit bullets slightly for page consistency or include them with compact typography) */}
                  <ul className="list-disc pl-4 space-y-0.5 text-neutral-750 font-sans text-[8pt]" style={{ lineHeight: '1.25' }}>
                    {exp.responsibilities.slice(0, 5).map((resp, rIdx) => (
                      <li key={rIdx} className="text-justify leading-relaxed pl-1">
                        {resp}
                      </li>
                    ))}
                    {exp.responsibilities.length > 5 && (
                      <li className="list-none text-neutral-400 italic text-[7.5pt] font-mono font-bold pl-1 pt-0.5">
                        {lang === 'vi' 
                          ? `...và ${exp.responsibilities.length - 5} nhiệm vụ khác được ghi chép đầy đủ trong Hồ sơ lưu trữ dạng số.`
                          : `...and ${exp.responsibilities.length - 5} supplemental duties documented fully in digital files.`}
                      </li>
                    )}
                  </ul>
                </div>
              ))}
            </div>

          </div>

          {/* Running Footer */}
          <footer className="border-t border-neutral-200 pt-2 mt-auto text-left flex justify-between font-mono text-[8px] text-neutral-400 font-bold uppercase tracking-widest">
            <span>{personalInfo.name} &bull; AG Capital Advisory</span>
            <span>{lang === 'vi' ? "Hồ Sơ Năng Lực — Trang 3 / 4" : "Executive Dossier — Page 3 of 4"}</span>
          </footer>
        </article>

        {/* ==================================== PAGE 4 ==================================== */}
        <article 
          style={{ ...containerStyle, ...pageStyle(4) }}
          className="print-full-width bg-white w-full max-w-[210mm] min-h-[297mm] h-[297mm] shadow-2xl relative border border-neutral-300 flex flex-col justify-between print:border-none print:shadow-none print:min-h-[297mm] print:h-[297mm]"
        >
          {/* Inner Content Area */}
          <div className="space-y-4">
            
            {/* early milestones block */}
            <div className="space-y-2">
              <h2 className="text-xs font-serif font-black text-neutral-950 border-b-2 border-neutral-900 pb-1 uppercase tracking-wider flex items-center gap-1.5">
                <Briefcase size={11} className="text-[#9a7d44]" />
                {lang === 'vi' ? "IV. Bản Sơ Thảo Hành Trình Khởi Nghiệp & Vận Hành Bổ Trợ" : "IV. Foundation Career Milestones & Operations Track"}
              </h2>
              
              <div className="space-y-2.5">
                {page4Experiences.map((exp) => (
                  <div key={exp.id} className="space-y-1">
                    <div className="flex justify-between items-baseline border-b border-dashed border-neutral-200 pb-0.5">
                      <div>
                        <span className="font-serif font-extrabold text-neutral-900 text-[10px]">{exp.role}</span>
                        <span className="text-neutral-300 text-[9px] mx-1">|</span>
                        <span className="font-sans font-bold text-neutral-600 text-[9px] uppercase tracking-wide">{exp.company}</span>
                      </div>
                      <span className="text-[7.5px] font-mono font-bold text-neutral-400">{exp.period}</span>
                    </div>
                    <p className="text-neutral-550 font-sans text-[8pt] text-justify leading-snug">
                      {exp.description} {exp.responsibilities.length > 0 && (
                        <span className="text-neutral-700 font-medium">
                          &bull; {exp.responsibilities.slice(0, 2).join(' &bull; ')}
                        </span>
                      )}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Section 4: Academia and supplementary details */}
            <div className="space-y-2">
              <h2 className="text-xs font-serif font-black text-neutral-950 border-b-2 border-neutral-900 pb-1 uppercase tracking-wider flex items-center gap-1.5">
                <GraduationCap size={11} className="text-[#9a7d44]" />
                {lang === 'vi' ? "V. Học Vấn Đào Tạo, Chứng Chỉ & Kỹ Năng Bổ Trợ" : "V. Academic Rigors, supplemental Training & Languages"}
              </h2>

              <div className="grid grid-cols-2 gap-3">
                {/* Education detail cards */}
                {education.map((edu, idx) => (
                  <div key={idx} className="p-2 border border-neutral-200 bg-neutral-50/20 space-y-0.5">
                    <div className="flex justify-between text-[7px] font-mono font-bold text-[#fafafa] bg-neutral-900 px-1.5 py-0.5 rounded-none uppercase tracking-wider">
                      <span>{edu.year}</span>
                      <span className="text-[#9a7d44]">COLUMBIA UNIV.</span>
                    </div>
                    <h3 className="text-[9px] font-serif font-black text-neutral-950 leading-tight">
                      {edu.degree}
                    </h3>
                    <p className="text-[8px] text-neutral-500 font-bold font-sans">
                      {edu.institution}
                    </p>
                  </div>
                ))}
              </div>

              {/* Supplemental certificates */}
              <div className="p-2 bg-neutral-50/50 border border-neutral-200 text-[7.8pt] font-sans leading-normal">
                <span className="font-mono font-bold text-neutral-400 text-[8px] uppercase block tracking-wider mb-1">
                  {lang === 'vi' ? "Bằng Cấp, Giải Thưởng & Tệp Hoạt Động Khác:" : "Additional Fellowships & Languages:"}
                </span>
                <div className="grid grid-cols-2 gap-x-4 gap-y-0.5 text-neutral-600">
                  {additionalTraining.map((item, idx) => (
                    <div key={idx} className="flex gap-1.5 items-start">
                      <span className="text-amber-500 font-black shrink-0">•</span>
                      <span className="text-justify">{item}</span>
                    </div>
                  ))}
                  <div className="flex gap-1.5 items-start col-span-2 border-t border-neutral-200/50 pt-1 mt-1 font-bold">
                    <span className="text-neutral-800 font-mono text-[8px] uppercase tracking-wider">
                      {lang === 'vi' ? "CHỈ SỐ TIẾNG ANH:" : "ENGLISH CAPACITY:"}
                    </span>
                    <span className="text-[#9a7d44] font-sans text-[8px] uppercase tracking-[0.1em]">
                      {languages.map(l => `${l.name} (${l.level})`).join(" | ")}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* References information */}
            <div className="space-y-1 my-2 bg-neutral-50/20 p-2.5 border border-dashed border-neutral-350">
              <h3 className="text-[8.5px] font-mono font-bold text-neutral-400 uppercase tracking-widest">
                {lang === 'vi' ? "VI. THÔNG TIN THAM CHIẾU & PHÁP LÝ HỒ SƠ" : "VI. VERIFIABLE REFERENCE & PORTFOLIO INTEGRITY"}
              </h3>
              <p className="text-neutral-550 text-[10.5px] leading-relaxed font-sans italic text-justify font-normal">
                {lang === 'vi' 
                  ? "Sẵn sàng cung cấp dữ liệu kiểm soát doanh số và hồ sơ liên hệ trực tiếp của các thành viên Hội đồng Quản trị liên doanh lớn, các Chủ tịch tập đoàn phân phối FMCG và các đối tác Quỹ đầu tư mạo hiểm theo đề nghị phái cử chính thức."
                  : "Performance verification files, financial ledgers, and institutional reference contacts of joint-venture chairpersons, VC/PE managing partners, and retail executives are readily discoverable upon official boardroom introduction."}
              </p>
            </div>

            {/* Sign and Seal column */}
            <div className="flex justify-between items-end pt-3 border-t border-neutral-150">
              <div className="space-y-0.5 font-mono text-[7.5px] text-neutral-400">
                <p>AG ADVISORY PROTOCOL SECURED</p>
                <p>SYSTEM CODE REFERENCE: EN-CV-TAMINHNGHIA-2026</p>
              </div>

              <div className="text-right space-y-1 font-sans">
                <p className="text-neutral-500 italic text-[9px] font-serif font-medium">
                  {lang === 'vi' ? "Đại diện ký xác thực" : "Respectfully submitted"}
                </p>
                <p className="font-serif font-black text-neutral-900 leading-none uppercase tracking-wide text-xs">
                  {personalInfo.name}
                </p>
                <span className="text-[8px] text-[#9a7d44] font-mono font-black block mt-0.5 uppercase tracking-wide">
                  Founder & Managing Partner
                </span>
              </div>
            </div>

          </div>

          {/* Running Footer */}
          <footer className="border-t border-neutral-200 pt-2 mt-auto text-left flex justify-between font-mono text-[8px] text-neutral-400 font-bold uppercase tracking-widest">
            <span>{personalInfo.name} &bull; AG Capital Advisory</span>
            <span>{lang === 'vi' ? "Hồ Sơ Năng Lực — Trang 4 / 4" : "Executive Dossier — Page 4 of 4"}</span>
          </footer>
        </article>

      </div>

      {/* Floating Action Button for printing/downloading PDF portfolio with high-contrast board-ready styling */}
      <div className="no-print fixed bottom-6 right-6 z-[100]">
        <button
          onClick={handlePrint}
          className="flex items-center justify-center gap-2.5 px-5 py-3.5 bg-neutral-950 text-amber-500 font-serif font-black tracking-widest text-xs uppercase shadow-[4px_4px_0px_0px_#9a7d44] border-2 border-neutral-950 hover:bg-neutral-900 active:translate-x-0.5 active:translate-y-0.5 active:shadow-[2px_2px_0px_0px_#9a7d44] transition-all cursor-pointer rounded-none group"
          id="floating-pdf-print-btn"
          title={lang === 'vi' ? "In hoặc Tải Hồ Sơ PDF" : "Print or Download PDF Portfolio"}
        >
          <Printer size={16} className="group-hover:scale-110 transition-transform" />
          <span>{lang === 'vi' ? "TẢI HỒ SƠ PDF / IN" : "DOWNLOAD PDF / PRINT"}</span>
        </button>
      </div>

      {/* CSS print-specific overrides in React space specifically to override browser default paper margins */}
      <style>{`
        @media print {
          /* Hide standard non-print components */
          .no-print {
            display: none !important;
          }
          
          /* Override page padding and size strictly to map to A4 physically */
          @page {
            size: A4;
            margin: 0 !important; /* Managed by component padding */
          }
          
          body {
            background-color: #ffffff !important;
            margin: 0 !important;
            padding: 0 !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }

          /* Force continuous sheets with absolutely NO overlapping margin defects */
          article {
            display: flex !important; /* Force displays */
            width: 210mm !important;
            height: 297mm !important;
            min-height: 297mm !important;
            max-height: 297mm !important;
            page-break-after: always !important;
            page-break-inside: avoid !important;
            margin: 0 auto !important;
            box-shadow: none !important;
            border: none !important;
            box-sizing: border-box !important;
          }
        }
      `}</style>
    </div>
  );
}
