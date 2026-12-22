import { useState, useRef, useEffect } from 'react';
import { 
  Printer, 
  MapPin, 
  Mail, 
  Phone, 
  ChevronDown, 
  ChevronUp, 
  Download, 
  Plus, 
  Check, 
  Eye, 
  Briefcase, 
  GraduationCap, 
  Sparkles, 
  Compass, 
  FileCheck 
} from 'lucide-react';
import * as dataVi from '../data';
import * as dataEn from '../dataEn';
import { WorkExperience } from '../types';

interface CVDocumentProps {
  lang?: 'vi' | 'en';
  initialActiveExperienceId?: string | null;
  onClearActiveExperience?: () => void;
}

export default function CVDocument({ lang = 'vi', initialActiveExperienceId, onClearActiveExperience }: CVDocumentProps) {
  const [expandedExperiences, setExpandedExperiences] = useState<Record<string, boolean>>({});
  const [showPrintModeOnly, setShowPrintModeOnly] = useState<boolean>(false);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const activeExpRef = useRef<HTMLDivElement | null>(null);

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

  // Initialize all experiences as expanded by default for full reading
  useEffect(() => {
    const initial: Record<string, boolean> = {};
    workExperiences.forEach(exp => {
      initial[exp.id] = true;
    });
    setExpandedExperiences(initial);
  }, [lang]);

  // Handle active experience highlighting and scroll from dashboard list
  useEffect(() => {
    if (initialActiveExperienceId) {
      setExpandedExperiences(prev => ({
        ...prev,
        [initialActiveExperienceId]: true
      }));
      
      setTimeout(() => {
        const el = document.getElementById(`exp-${initialActiveExperienceId}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          el.classList.add('bg-amber-500/[0.04]', 'ring-1', 'ring-amber-500/20');
          setTimeout(() => {
            el.classList.remove('bg-amber-500/[0.04]', 'ring-1', 'ring-amber-500/20');
          }, 3000);
        }
        if (onClearActiveExperience) onClearActiveExperience();
      }, 300);
    }
  }, [initialActiveExperienceId]);

  const toggleExpand = (id: string) => {
    setExpandedExperiences(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const expandAll = () => {
    const updated: Record<string, boolean> = {};
    workExperiences.forEach(exp => {
      updated[exp.id] = true;
    });
    setExpandedExperiences(updated);
  };

  const collapseAll = () => {
    const updated: Record<string, boolean> = {};
    workExperiences.forEach(exp => {
      updated[exp.id] = false;
    });
    setExpandedExperiences(updated);
  };

  const triggerPrint = () => {
    // Print styling is custom compiled in index.css for clean PDF creation
    window.print();
  };

  const filteredExperiences = workExperiences.filter(exp => {
    const searchLower = searchTerm.toLowerCase();
    return (
      exp.company.toLowerCase().includes(searchLower) ||
      exp.role.toLowerCase().includes(searchLower) ||
      (exp.roleEnglish && exp.roleEnglish.toLowerCase().includes(searchLower)) ||
      exp.description.toLowerCase().includes(searchLower) ||
      exp.responsibilities.some(resp => resp.toLowerCase().includes(searchLower))
    );
  });

  return (
    <div className="space-y-8">
      {/* Configuration Hub - Controls for Digital/Print Layout */}
      <div className="no-print bg-white border border-neutral-200/80 p-4 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-xs">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-xs font-semibold text-neutral-800 font-display">
              {lang === 'vi' ? "BỘ ĐIỀU CHỈNH GIAO DIỆN HỒ SƠ" : "EXECUTIVE PROFILE INTERFACE CONTROLS"}
            </span>
          </div>
          <p className="text-xs text-neutral-500 font-sans">
            {lang === 'vi' 
              ? "Thích ứng hóa giao diện để xem trên thiết bị số hoặc xuất bản nhanh ra định dạng trang in PDF chuẩn."
              : "Adapt layout density for digital screens or export cleanly to a high-fidelity print-ready PDF."}
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5 w-full md:w-auto">
          {/* Quick Collapse/Expand Controls */}
          <div className="flex bg-neutral-100 p-0.5 rounded-xl border border-neutral-200/60 text-xs">
            <button 
              onClick={expandAll}
              className="px-3 py-1.5 rounded-lg text-neutral-600 hover:text-neutral-900 font-medium cursor-pointer font-sans"
            >
              {lang === 'vi' ? "Mở Tất Cả" : "Expand All"}
            </button>
            <button 
              onClick={collapseAll}
              className="px-3 py-1.5 rounded-lg text-neutral-600 hover:text-neutral-900 font-medium cursor-pointer font-sans"
            >
              {lang === 'vi' ? "Thu Gọn" : "Collapse All"}
            </button>
          </div>

          {/* Toggle Print-Mock-Only view in web browser */}
          <button
            onClick={() => setShowPrintModeOnly(!showPrintModeOnly)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 cursor-pointer transition-all ${
              showPrintModeOnly 
                ? "bg-neutral-900 text-white" 
                : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
            }`}
          >
            <Eye size={14} /> 
            {showPrintModeOnly 
              ? (lang === 'vi' ? "Xem Bản Trực Quan" : "Show Web View") 
              : (lang === 'vi' ? "Xem Thử Bản PDF" : "Preview PDF Layout")}
          </button>

          {/* Core Print Button */}
          <button
            onClick={triggerPrint}
            className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-900 text-xs font-bold flex items-center gap-2 cursor-pointer"
          >
            <Printer size={14} /> 
            {lang === 'vi' ? "Xuất Bản / In Bản CV (PDF)" : "Export / Print CV (PDF)"}
          </button>
        </div>
      </div>

      {/* Main Container - Wraps CV sheet with premium letterhead styling */}
      <div className={`transition-all duration-300 ${showPrintModeOnly ? 'max-w-[830px] mx-auto bg-[#fdfdfc] p-10 md:p-14 border-[10px] border-[#1a1a1a] shadow-[8px_8px_0px_0px_#9a7d44] rounded-none' : ''} print-full-width print:border-none print:p-0 print:shadow-none`}>
        
        {/* CV Heading - Styled Luxury Header Column */}
        <header className="border-b-4 border-neutral-900 pb-6 mb-8">
          <div className="grid md:grid-cols-12 gap-6 items-end">
            <div className="md:col-span-8 space-y-3 print-text-dark">
              <span className="text-xs md:text-sm font-mono tracking-widest text-[#9a7d44] uppercase font-bold block">
                {lang === 'vi' ? "HỒ SƠ NĂNG LỰC ĐIỀU HÀNH THỰC CHIẾN" : "EXECUTIVE PROFILE PORTFOLIO"}
              </span>
              <h1 className="text-3xl md:text-4xl font-serif font-black tracking-tight text-neutral-900 uppercase">
                {personalInfo.name}
              </h1>
              <p className="text-xs md:text-sm font-bold text-neutral-700 tracking-wide uppercase leading-relaxed font-sans max-w-xl">
                {personalInfo.title}
              </p>
            </div>
            
            {/* Quick Contacts Block - Clean Print-Formatted Columns */}
            <div className="md:col-span-4 space-y-1.5 md:text-right border-t md:border-t-0 md:border-l border-neutral-200 pt-4 md:pt-0 pl-0 md:pl-6 text-xs text-neutral-600 print-text-gray font-mono">
              <div className="flex items-center md:justify-end gap-2">
                <span className="font-sans font-medium">{personalInfo.phone}</span>
                <Phone size={12} className="text-neutral-400 shrink-0" />
              </div>
              <div className="flex items-center md:justify-end gap-2">
                <a href={`mailto:${personalInfo.email}`} className="hover:text-amber-600 border-b border-t border-transparent hover:border-amber-600 transition-colors font-sans font-medium">
                  {personalInfo.email}
                </a>
                <Mail size={12} className="text-neutral-400 shrink-0" />
              </div>
              {personalInfo.address && (
                <div className="flex items-center md:justify-end gap-2">
                  <span className="font-sans text-right">{personalInfo.address}</span>
                  <MapPin size={12} className="text-neutral-400 shrink-0" />
                </div>
              )}
            </div>
          </div>
        </header>

        {/* SEARCH BAR - ONLY SHOWS ON DIGITAL SCREEN */}
        {!showPrintModeOnly && (
          <div className="no-print bg-white p-3.5 rounded-none border-2 border-neutral-900 flex items-center gap-2 mb-6 shadow-[3px_3px_0px_0px_#1a1a1a]">
            <input 
              type="text" 
              placeholder={lang === 'vi' 
                ? "Gõ từ khóa để lọc nhanh mô tả công việc (ví dụ: FMCG, gọi vốn, K Coffee, UMALL...)" 
                : "Type keyword to filter operational experiences (e.g., FMCG, fundraising, advisor, UMALL...)"}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-transparent border-none text-xs text-neutral-800 placeholder-neutral-400 focus:outline-none focus:ring-0 font-mono font-semibold"
            />
            {searchTerm && (
              <button 
                onClick={() => setSearchTerm("")}
                className="text-[10px] text-white bg-neutral-900 hover:bg-neutral-800 px-2.5 py-1 rounded-none border border-black font-semibold uppercase tracking-wider cursor-pointer"
              >
                {lang === 'vi' ? "Xóa lọc" : "Clear filter"}
              </button>
            )}
          </div>
        )}

        {/* SECTION 1: Executive Summary */}
        <section className="space-y-4 mb-8 print-avoid-break">
          <h2 className="text-lg md:text-xl font-serif font-black text-neutral-900 border-b-2 border-neutral-900 pb-1.5 uppercase tracking-tight flex items-center gap-2">
            <Sparkles className="text-amber-500 no-print" size={17} /> 
            {lang === 'vi' ? "I. TÓM TẮT HỒ SƠ & ĐỊNH VỊ CHIẾN LƯỢC" : "I. EXECUTIVE SUMMARY & STRATEGIC POSITIONING"}
          </h2>
          
          <div className="space-y-3 text-neutral-700 text-sm md:text-base leading-relaxed font-sans text-justify">
            {bioSummary.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </section>

        {/* SECTION 2: Career Objectives */}
        <section className="space-y-4 mb-8 print-avoid-break">
          <h2 className="text-lg md:text-xl font-serif font-black text-neutral-900 border-b-2 border-neutral-900 pb-1.5 uppercase tracking-tight flex items-center gap-2">
            <Compass className="text-amber-500 no-print" size={17} /> 
            {lang === 'vi' ? "II. MỤC TIÊU NGHỀ NGHIỆP & TẦM NHÌN CHIẾN LƯỢC" : "II. CAREER OBJECTIVES & STRATEGIC VISION"}
          </h2>
          
          <div className="space-y-4 text-neutral-700 text-sm md:text-base leading-relaxed font-sans text-justify bg-white p-5 rounded-none border-2 border-neutral-900 shadow-[4px_4px_0px_0px_#1a1a1a] print:bg-transparent print:p-0 print:border-none print:shadow-none">
            {personalInfo.website && (
              <div className="text-xs font-mono font-bold text-amber-700 uppercase mb-1">
                {lang === 'vi' 
                  ? "Kế hoạch Phát triển Hệ sinh thái AG Invest & AG Capital Advisory" 
                  : "Roadmap for AG Invest & AG Capital Advisory Ecosystem Expansion"}
              </div>
            )}
            <div className="space-y-3">
              {objective.paragraphs.map((para, pIdx) => (
                <p key={pIdx} className="text-justify leading-relaxed">
                  {para.includes("Good capital begins with good governance.") ? (
                    <span>
                      {para.split("Good capital begins with good governance.")[0]}
                      <strong className="text-amber-800 font-bold italic">&ldquo;Good capital begins with good governance. Lasting value begins beyond the round.&rdquo;</strong>
                      {para.split("Good capital begins with good governance.")[1]}
                    </span>
                  ) : para}
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3: Professional Experiences */}
        <section className="space-y-6 mb-8">
          <h2 className="text-lg md:text-xl font-serif font-black text-neutral-900 border-b-2 border-neutral-900 pb-1.5 uppercase tracking-tight flex items-center gap-2">
            <Briefcase className="text-amber-500 no-print" size={17} /> 
            {lang === 'vi' 
              ? "III. KINH NGHIỆM LÀM VIỆC THỰC CHIẾN (CHỌN LỌC VÀ HOÀN CHỈNH)" 
              : "III. EXECUTIVE OPERATIONAL EXPERIENCE (SELECTED & COMPLETE)"}
          </h2>

          <div className="space-y-8">
            {filteredExperiences.map((exp, idx) => (
              <div 
                key={exp.id} 
                id={`exp-${exp.id}`}
                className="print-avoid-break p-4 sm:p-5 rounded-none bg-white border-2 border-neutral-900 shadow-[3px_3px_0px_0px_#1a1a1a] hover:shadow-[5px_5px_0px_0px_#1a1a1a] transition-all duration-150 relative space-y-4 print:p-0 print:border-none print:shadow-none"
              >
                {/* Job Title Header Block */}
                <div className="flex flex-col sm:flex-row justify-between items-start gap-2.5 border-b border-neutral-150 pb-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm md:text-base font-serif font-black text-neutral-950">
                        {exp.role}
                      </span>
                      {exp.roleEnglish && lang === 'vi' && (
                        <span className="text-[10px] md:text-xs font-mono text-neutral-400 font-bold uppercase tracking-wider">
                          ({exp.roleEnglish})
                        </span>
                      )}
                    </div>
                    
                    <div className="flex items-center gap-2 text-xs md:text-sm">
                      <span className="font-bold text-[#9a7d44] uppercase tracking-wide font-sans">{exp.company}</span>
                      <span className="text-neutral-300 font-bold">|</span>
                      <span className="text-neutral-500 font-bold font-mono">{exp.location}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0 w-full sm:w-auto justify-between sm:justify-end">
                    <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-none bg-[#1a1a1a] text-white border-2 border-neutral-900 print:bg-transparent print:border-none print:p-0 print:text-neutral-900">
                      {exp.period}
                    </span>
                    
                    <button 
                      onClick={() => toggleExpand(exp.id)}
                      className="no-print p-1 hover:bg-neutral-100 rounded-none text-neutral-400 hover:text-neutral-800 transition-colors cursor-pointer"
                      title={expandedExperiences[exp.id] ? "Thu gọn" : "Mở rộng"}
                    >
                      {expandedExperiences[exp.id] ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </button>
                  </div>
                </div>

                {/* Job Description and Responsibilities */}
                {expandedExperiences[exp.id] && (
                  <div className="space-y-4 text-xs md:text-sm animate-fadeIn leading-relaxed">
                    <p className="text-neutral-600 font-sans text-justify italic bg-[#fdfdfc] p-3 rounded-none border-2 border-neutral-150 print:bg-transparent print:p-0 print:border-none print:text-neutral-700">
                      <strong>{lang === 'vi' ? "Tổng quan trách nhiệm:" : "Executive Summary:"}</strong> {exp.description}
                    </p>

                    <div className="space-y-2.5">
                      <h4 className="text-[11px] font-mono font-bold text-neutral-400 uppercase tracking-widest">
                        {lang === 'vi' ? "Nhiệm Vụ Chiến Lược & Kết Quả Đạt Được:" : "Strategic Mandates & Operational Outcomes:"}
                      </h4>
                      <ul className="space-y-2 pl-4 list-disc text-neutral-700 font-sans">
                        {exp.responsibilities.map((resp, rIdx) => (
                          <li key={rIdx} className="text-justify leading-relaxed print-bullet pl-1">
                            {resp}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            ))}

            {filteredExperiences.length === 0 && (
              <div className="text-center py-10 bg-[#fdfdfc] rounded-none border-2 border-dashed border-neutral-400 text-neutral-400 font-bold text-xs uppercase font-mono">
                {lang === 'vi' 
                  ? "Không tìm thấy thông tin kinh nghiệm khớp với từ khóa tìm kiếm." 
                  : "No experience details matched your keyword query."}
              </div>
            )}
          </div>
        </section>

        {/* SECTION 4: Academic Achievements */}
        <section className="space-y-4 mb-8 print-avoid-break print-page-break">
          <h2 className="text-lg md:text-xl font-serif font-black text-neutral-900 border-b-2 border-neutral-900 pb-1.5 uppercase tracking-tight flex items-center gap-2">
            <GraduationCap className="text-amber-500 no-print" size={17} /> 
            {lang === 'vi' ? "IV. HỌC VẤN & ĐÀO TẠO CHUYÊN SÂU" : "IV. ACADEMIC INTELLECT & ADVANCED TRAINING"}
          </h2>

          <div className="grid md:grid-cols-2 gap-4">
            {education.map((edu, idx) => (
              <div key={idx} className="p-4 bg-white border-2 border-neutral-900 rounded-none space-y-1 hover:translate-x-[-1px] hover:translate-y-[-1px] shadow-[2px_2px_0px_0px_#1a1a1a] transition-all">
                <span className="text-[10px] font-mono font-bold text-[#fafafa] bg-[#1a1a1a] px-2 py-0.5 rounded-none uppercase inline-block">{edu.year}</span>
                <h3 className="text-xs md:text-sm font-serif font-bold text-neutral-900 leading-snug">
                  {edu.degree}
                </h3>
                <p className="text-xs text-neutral-550 font-bold font-sans">
                  {edu.institution}
                </p>
              </div>
            ))}
          </div>

          <div className="bg-white p-5 rounded-none border-2 border-neutral-900 space-y-3 shadow-[3px_3px_0px_0px_#9a7d44] print:bg-transparent print:p-0 print:border-none print:shadow-none print:avoid-break">
            <h4 className="text-xs font-mono font-bold text-neutral-400 uppercase tracking-wider">
              {lang === 'vi' 
                ? "Khóa Đào Tạo, Chứng Chỉ & Kỹ Năng Kỹ Thuật Bổ Trợ:" 
                : "Supplemental Accreditations, Executive Training & Practical Skills:"}
            </h4>
            <div className="grid sm:grid-cols-2 gap-x-6 gap-y-1.5 text-xs text-neutral-600 font-sans pl-2">
              {additionalTraining.map((train, idx) => (
                <div key={idx} className="flex gap-2 items-start">
                  <span className="text-amber-500 mt-0.5 font-bold">•</span>
                  <span>{train}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5: Languages */}
        <section className="space-y-4 mb-8 print-avoid-break">
          <h2 className="text-lg md:text-xl font-serif font-black text-neutral-900 border-b-2 border-neutral-900 pb-1.5 uppercase tracking-tight flex items-center gap-2">
            <FileCheck className="text-amber-500 no-print" size={17} /> 
            {lang === 'vi' ? "V. CHỈ SỐ NGÔN NGỮ" : "V. LANGUAGE PROFICIENCY MEASUREMENTS"}
          </h2>
          
          <div className="flex gap-4 flex-wrap">
            {languages.map((langObj, idx) => (
              <div key={idx} className="flex gap-2 items-center text-xs md:text-sm bg-white border-2 border-neutral-900 px-4 py-2 rounded-none font-sans font-bold shadow-[2px_2px_0px_0px_#1a1a1a]">
                <span className="font-bold text-neutral-800">{langObj.name}:</span>
                <span className="text-amber-700 font-semibold">{langObj.level}</span>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 6: References */}
        <section className="space-y-4 mb-8 print-avoid-break">
          <h2 className="text-lg md:text-xl font-serif font-black text-neutral-900 border-b-2 border-neutral-900 pb-1.5 uppercase tracking-tight flex items-center gap-2">
            {lang === 'vi' ? "VI. THÔNG TIN THAM CHIẾU" : "VI. PROFESSIONAL REFERENCES"}
          </h2>
          <p className="text-neutral-600 text-xs md:text-sm leading-relaxed font-sans italic text-justify">
            {lang === 'vi' 
              ? "Sẵn sàng cung cấp thông tin liên hệ của các lãnh đạo cấp cao, Chủ tịch Hội đồng Quản trị và các Giám đốc Đối tác lớn theo yêu cầu (Available upon request)."
              : "Contacts for board members, retail chairpersons, and institutional transaction partners are available upon immediate request."}
          </p>
        </section>

        {/* Printable Footer Marker */}
        <footer className="hidden print:block border-t border-neutral-200 pt-4 mt-8 text-center text-[10px] font-mono text-neutral-400">
          {lang === 'vi' 
            ? "Hồ Sơ Năng Lực & CV Tạ Minh Nghĩa — AG Capital Advisory • Trang 1-4"
            : "Executive Portfolio & CV: Mr. Ta Minh Nghia — AG Capital Advisory • Pages 1-4"}
        </footer>

      </div>
    </div>
  );
}
