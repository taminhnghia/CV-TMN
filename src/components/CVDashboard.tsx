import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Building2, 
  Layers, 
  MapPin, 
  Calendar, 
  TrendingUp, 
  Database, 
  Smartphone, 
  Award, 
  Search, 
  Compass, 
  CheckCircle2, 
  ShieldCheck, 
  ArrowRight,
  Briefcase,
  GraduationCap
} from 'lucide-react';
import * as dataVi from '../data';
import * as dataEn from '../dataEn';
import { WorkExperience } from '../types';

interface CVDashboardProps {
  lang?: 'vi' | 'en';
  onSelectExperience: (id: string) => void;
  onNavigateToTab: (index: number) => void;
}

export default function CVDashboard({ lang = 'vi', onSelectExperience, onNavigateToTab }: CVDashboardProps) {
  const [selectedPillar, setSelectedPillar] = useState<string>("fmcg");
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [selectedIndustryFilter, setSelectedIndustryFilter] = useState<string>("All");

  const currentData = lang === 'en' ? dataEn : dataVi;
  const { 
    personalInfo, 
    bioSummary, 
    expertiseAreas, 
    competencyGroups, 
    achievements,
    philosophy,
    workExperiences
  } = currentData;

  // Filter skills based on search
  const filteredCompetencyGroups = competencyGroups.map(group => {
    const matchingSkills = group.skills.filter(skill => 
      skill.toLowerCase().includes(searchTerm.trim().toLowerCase())
    );
    return {
      ...group,
      skills: matchingSkills
    };
  }).filter(group => group.skills.length > 0);

  // All distinct industries from experiences for filtering
  const allIndustries = ["All", "Capital Advisory", "FMCG", "Retail", "F&B", "Consumer Tech", "Logistics"];

  const filteredExperiences = selectedIndustryFilter === "All" 
    ? workExperiences.slice(0, 5) // Show top strategic ones on dashboard
    : workExperiences.filter(exp => 
        exp.industries?.some(ind => ind.toLowerCase().includes(selectedIndustryFilter.toLowerCase()))
      );

  return (
    <div className="space-y-12">
      {/* Hero Welcome Banner */}
      <section className="relative overflow-hidden rounded-none bg-[#fdfdfc] p-8 md:p-12 text-[#1a1a1a] border-[10px] border-[#1a1a1a] shadow-[6px_6px_0px_0px_#9a7d44]">
        <div className="relative z-10 grid md:grid-cols-3 gap-8 items-center">
          <div className="md:col-span-2 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#1a1a1a] text-[#fdfdfc] font-mono text-xs uppercase tracking-widest font-black">
              <ShieldCheck size={14} className="text-amber-400" /> {lang === 'vi' ? "HỒ SƠ NĂNG LỰC" : "EXECUTIVE PROFILE"}
            </div>
            
            <div className="space-y-3">
              <h1 className="text-4xl md:text-5xl font-serif font-black tracking-tighter text-neutral-900 leading-none">
                {personalInfo.name.toUpperCase()}
              </h1>
              <div className="text-base md:text-lg font-bold flex flex-wrap gap-2 items-center text-neutral-800">
                <span className="text-[#9A7D44]">Founder</span>
                <span className="w-1.5 h-1.5 bg-neutral-400 rounded-full"></span>
                <span>Managing Partner</span>
                <span className="w-1.5 h-1.5 bg-neutral-400 rounded-full"></span>
                <span>Capital Advisor</span>
              </div>
              <div className="text-[11px] uppercase tracking-[0.14em] text-neutral-500 font-black max-w-xl">
                AG Invest | AG Capital Advisory | FMCG | Retail | F&B | Consumer Tech
              </div>
            </div>

            <p className="text-neutral-600 text-xs md:text-sm leading-relaxed font-sans max-w-2xl text-justify font-medium">
              {lang === 'vi' 
                ? "Hơn 20 năm kinh nghiệm điều hành thực chiến trong hệ sinh thái tiêu dùng, bán lẻ và công nghệ. Chuyên gia tư vấn quản trị và gọi vốn với tư duy \"Good capital begins with good governance\". Đã dẫn dắt các mô hình từ chuỗi F&B 100+ điểm bán đến số hóa kênh phân phối B2B2C quy mô 7.500 điểm bán lẻ."
                : "Over 20 years of intense on-field executive experience scaling consumer networks, retail avenues, and consumer technology. Capital advisory expert led by the strategic mindset \"Good capital begins with good governance\". Orchestrated operations ranging from 100+ mobile beverage outlets to digitizing retail distribution networks spanning 7,500 groceries."}
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <button 
                onClick={() => onNavigateToTab(1)}
                className="px-5 py-3 rounded-none bg-[#1a1a1a] text-white hover:bg-neutral-800 font-bold tracking-wider uppercase transition-all duration-200 shadow-[3px_3px_0px_0px_#9a7d44] flex items-center gap-2 text-xs cursor-pointer"
              >
                {lang === 'vi' ? "Xem Bản CV Chi Tiết" : "Read Detailed CV"} <Briefcase size={14} />
              </button>
              <button 
                onClick={() => onNavigateToTab(2)}
                className="px-5 py-3 rounded-none bg-white border-2 border-neutral-900 text-neutral-900 hover:bg-neutral-50 font-bold tracking-wider uppercase transition-all duration-200 flex items-center gap-2 text-xs cursor-pointer shadow-[3px_3px_0px_0px_#1a1a1a]"
              >
                {lang === 'vi' ? "Hệ Sinh Thái AG" : "AG Advisory Scope"} <Compass size={14} />
              </button>
            </div>
          </div>

          {/* Interactive Philosophy Card */}
          <div className="bg-[#fdfdfc] p-6 rounded-none border-2 border-neutral-900 shadow-[4px_4px_0px_0px_#9a7d44] space-y-4 self-stretch flex flex-col justify-between">
            <div className="space-y-3">
              <span className="text-4xl text-neutral-900 font-serif leading-none">&ldquo;</span>
              <p className="text-neutral-800 font-serif text-sm leading-relaxed italic">
                {philosophy.quote}
              </p>
              <span className="block text-right text-xs font-mono font-bold text-[#9a7d44]">— {philosophy.author}</span>
            </div>
            <p className="text-neutral-500 text-xs leading-relaxed border-t-2 border-neutral-900 pt-3 font-sans text-justify">
              {philosophy.description}
            </p>
          </div>
        </div>
      </section>

      {/* Metrics Grid */}
      <section className="space-y-6">
        <h2 className="text-lg font-serif font-black tracking-tight text-neutral-900 flex items-center gap-2 uppercase">
          <Award className="text-amber-500" size={20} /> 
          {lang === 'vi' ? "Chỉ Số Thực Chiến & Thành Tựu Nổi Bật" : "On-Field Metrics & Strategic Achievements"}
        </h2>
        
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {achievements.map((ach, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="p-5 md:p-6 rounded-none bg-white border-2 border-neutral-900 shadow-[4px_4px_0px_0px_#1a1a1a] hover:shadow-[6px_6px_0px_0px_#1a1a1a] hover:translate-x-[-1px] hover:translate-y-[-1px] transition-all duration-200 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <span className="block text-2xl md:text-3xl font-mono font-black text-neutral-900 tracking-tight">
                  {ach.metric}
                </span>
                <span className="block text-xs md:text-sm font-extrabold text-[#9A7D44] font-sans uppercase">
                  {ach.label}
                </span>
              </div>
              <p className="text-neutral-600 text-xs md:text-sm mt-3 leading-relaxed border-t-2 border-neutral-900 pt-2 font-sans text-justify">
                {ach.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 5 Pillars of Expertise - Interactive Area */}
      <section className="p-8 rounded-none bg-white border-2 border-neutral-900 shadow-[4px_4px_0px_0px_#1a1a1a] space-y-8">
        <div className="space-y-2 max-w-2xl">
          <h2 className="text-xl md:text-2xl font-serif font-black text-neutral-900 uppercase">
            {lang === 'vi' ? "5 Trụ Cột Định Vị Chuyên Môn" : "5 Pillars of Core Expertise"}
          </h2>
          <p className="text-neutral-500 text-sm leading-relaxed font-sans">
            {lang === 'vi' 
              ? "Mạng lưới kiến thức thực tế dày dặn kết tinh trong các lĩnh vực then chốt cấu thành Hệ sinh thái Tiêu dùng & Tư vấn Vốn."
              : "Decades of battlefield-tested experience distilled across the key sectors of our Consumer & Capital Ecosystems."}
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-2 border-b-2 border-neutral-900 pb-3">
          {expertiseAreas.map((area) => (
            <button
              key={area.id}
              onClick={() => setSelectedPillar(area.id)}
              className={`p-3.5 text-left rounded-none transition-all duration-150 border-2 text-xs md:text-sm cursor-pointer ${
                selectedPillar === area.id 
                  ? "bg-[#1a1a1a] text-[#fdfdfc] border-neutral-900 font-bold shadow-[2px_2px_0px_0px_#9a7d44]" 
                  : "bg-white text-neutral-500 border-neutral-200 hover:border-neutral-900 hover:text-neutral-900"
              }`}
            >
              <span className="block font-serif tracking-tight truncate">{area.title.split(" — ")[0]}</span>
              <span className="block text-[10px] font-mono text-neutral-400 uppercase truncate mt-0.5">{area.titleEnglish.split(" ")[0]}</span>
            </button>
          ))}
        </div>

        {/* Selected Pillar Detailed Panel */}
        {expertiseAreas.filter(area => area.id === selectedPillar).map((area) => (
          <motion.div 
            key={area.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="grid md:grid-cols-12 gap-8 items-start bg-[#fdfdfc] p-6 rounded-none border-2 border-neutral-900 shadow-[3px_3px_0px_0px_#1a1a1a]"
          >
            <div className="md:col-span-12 lg:col-span-5 space-y-4">
              <span className="inline-block text-xs font-mono font-bold tracking-widest text-[#fdfdfc] bg-[#1a1a1a] px-2.5 py-1 uppercase">
                {area.titleEnglish}
              </span>
              <h3 className="text-lg md:text-xl font-serif font-black text-neutral-900">
                {area.title}
              </h3>
              <p className="text-neutral-600 text-xs md:text-sm leading-relaxed font-sans text-justify">
                {area.description}
              </p>
            </div>
            
            <div className="md:col-span-12 lg:col-span-7 space-y-3 lg:border-l-2 lg:border-neutral-900 lg:pl-6">
              <h4 className="text-[11px] uppercase font-mono font-bold tracking-wider text-neutral-400 mb-2">
                {lang === 'vi' ? "Hạng Mục Thực Chiến & Năng Lực Tư Vấn" : "Operational Feats & Advisory Capabilities"}
              </h4>
              <ul className="space-y-3">
                {area.highlights.map((light, hIdx) => (
                  <li key={hIdx} className="flex gap-2.5 items-start text-xs md:text-sm text-neutral-800 leading-relaxed font-sans text-justify">
                    <CheckCircle2 size={15} className="text-amber-500 mt-0.5 shrink-0" />
                    <span>{light}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Strategic timeline preview & filter */}
      <section className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Experience Timeline Mini-View */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="space-y-1">
              <h2 className="text-lg font-serif font-black text-neutral-900 flex items-center gap-2 uppercase">
                <Building2 className="text-amber-600" size={20} /> 
                {lang === 'vi' ? "Lộ Trình Công Tác & Điều Hành" : "Executive Career & Boardroom Timeline"}
              </h2>
              <p className="text-neutral-500 text-xs">
                {lang === 'vi' ? "Các cột mốc sáng lập và dẫn dắt doanh nghiệp tiêu biểu" : "Key corporate founding & executive milestones"}
              </p>
            </div>
            
            <div className="flex flex-wrap gap-1 bg-neutral-100 p-1 rounded-none border-2 border-neutral-900">
              {allIndustries.slice(0, 4).map((ind) => (
                <button
                  key={ind}
                  onClick={() => setSelectedIndustryFilter(ind)}
                  className={`px-3 py-1 text-[10px] sm:text-xs font-bold rounded-none transition-all duration-150 cursor-pointer ${
                    selectedIndustryFilter === ind 
                      ? "bg-[#1a1a1a] text-white font-extrabold" 
                      : "text-neutral-500 hover:text-neutral-900"
                  }`}
                >
                  {ind === "All" ? (lang === 'vi' ? "Tất Cả" : "All") : ind}
                </button>
              ))}
            </div>
          </div>

          <div className="relative border-l-2 border-neutral-900 pl-6 space-y-8 py-2">
            {filteredExperiences.map((exp) => (
              <div key={exp.id} className="relative space-y-2 group">
                {/* Timeline Dot */}
                <div className="absolute -left-[32px] top-1.5 w-3.5 h-3.5 rounded-none bg-[#1a1a1a] border-2 border-white ring-2 ring-neutral-900 hover:scale-125 transition-transform duration-200"></div>
                
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-neutral-100 text-neutral-700 border border-neutral-200/60 flex items-center gap-1">
                      <Calendar size={11} /> {exp.period}
                    </span>
                    <span className="text-xs text-neutral-400 font-mono flex items-center gap-1">
                      <MapPin size={11} /> {exp.location}
                    </span>
                  </div>
                  
                  <h3 className="text-base font-serif font-bold text-neutral-900 leading-tight">
                    {exp.role}
                  </h3>
                  <p className="text-xs md:text-sm font-extrabold text-[#9a7d44] uppercase tracking-wide">
                    {exp.company}
                  </p>
                </div>

                <p className="text-neutral-600 text-xs md:text-sm leading-relaxed line-clamp-2 pr-4 font-sans text-justify">
                  {exp.description}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {exp.industries?.map((ind, iIdx) => (
                    <span key={iIdx} className="text-[10px] font-mono px-2 py-0.5 rounded-none bg-neutral-50 text-neutral-500 border border-neutral-200">
                      {ind}
                    </span>
                  ))}
                  <button 
                    onClick={() => {
                      onSelectExperience(exp.id);
                      onNavigateToTab(1); // Go to CV detail tab
                    }}
                    className="text-[11px] font-bold text-[#9a7d44] hover:text-[#866d3a] flex items-center gap-1 ml-auto cursor-pointer"
                  >
                    {lang === 'vi' ? "Chi tiết" : "Detail"} <ArrowRight size={11} />
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center pt-2">
            <button 
              onClick={() => onNavigateToTab(1)}
              className="px-5 py-3 rounded-none border-2 border-neutral-900 bg-white hover:bg-neutral-50 text-neutral-900 text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 transition-all cursor-pointer shadow-[3px_3px_0px_0px_#1a1a1a]"
            >
              {lang === 'vi' ? "Xem Toàn Bộ Vị Trí Kinh Nghiệm" : "View Entire Experience Catalogue"} <ArrowRight size={14} />
            </button>
          </div>
        </div>

        {/* Dynamic Skill Searching Matrix */}
        <div className="lg:col-span-5 bg-white border-2 border-neutral-900 p-6 rounded-none shadow-[4px_4px_0px_0px_#1a1a1a] space-y-6">
          <div className="space-y-2">
            <h2 className="text-lg font-serif font-black text-neutral-900 uppercase">
              {lang === 'vi' ? "Ma Trận Năng Lực Cốt Lõi" : "Core Competency Matrix"}
            </h2>
            <p className="text-neutral-500 text-xs leading-relaxed font-sans">
              {lang === 'vi' 
                ? "Tìm kiếm năng lượng và năng lực chuyên biệt của Mr. Nghĩa."
                : "Search specialized competencies and practical channels."}
            </p>
          </div>

          <div className="relative">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input 
              type="text" 
              placeholder={lang === 'vi' 
                ? "Tìm kiếm kỹ năng thực chiến (M&A, RTM, Capital...)" 
                : "Filter skills (M&A, RTM, Capital, Logistics...)"}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-xs bg-neutral-50 hover:bg-neutral-100 focus:bg-white rounded-none border-2 border-[#1a1a1a] focus:outline-none focus:ring-0 transition-all font-sans font-semibold"
            />
          </div>

          <div className="space-y-5 max-h-[460px] overflow-y-auto no-scrollbar pr-1">
            {filteredCompetencyGroups.map((group, grpIdx) => (
              <div key={grpIdx} className="space-y-2.5 border-b border-neutral-100/60 pb-4 last:border-b-0 last:pb-0">
                <h4 className="text-[11px] font-mono font-bold uppercase tracking-wider text-neutral-400 font-bold">
                  {group.category}
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {group.skills.map((skill, skIdx) => (
                    <span 
                      key={skIdx}
                      className="text-xs px-2.5 py-1 rounded-none bg-neutral-100 text-neutral-800 font-bold font-mono border-2 border-transparent hover:border-neutral-900 transition-colors duration-150 cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
            
            {filteredCompetencyGroups.length === 0 && (
              <div className="text-center py-8 text-neutral-400 space-y-2">
                <Layers size={21} className="mx-auto text-neutral-300" />
                <p className="text-xs">{lang === 'vi' ? "Không tìm thấy kỹ năng phù hợp." : "No matching skills found."}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Brief Academic Summary */}
      <section className="bg-white border-2 border-neutral-900 rounded-none p-6 md:p-8 grid md:grid-cols-2 gap-8 items-center shadow-[4px_4px_0px_0px_#9a7d44]">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-neutral-100 text-neutral-700 border border-neutral-300 text-[10px] font-mono uppercase font-bold">
            <GraduationCap size={12} /> {lang === 'vi' ? "Học Vấn Ivy League" : "Ivy League Credentials"}
          </div>
          <h2 className="text-xl md:text-2xl font-serif font-black text-neutral-900 leading-tight">
            Columbia University in the City of New York
          </h2>
          <p className="text-neutral-500 text-xs md:text-sm leading-relaxed font-sans text-justify leading-relaxed font-medium">
            {lang === 'vi' 
              ? "Sở hữu nền tảng lý thuyết hàn lâm vững chắc tại trường đại học top đầu thế giới sau quá trình bảo vệ Luận án Tiến sĩ Kinh tế, Quản trị & Khoa học Dữ liệu kết hợp Thạc sĩ Quản trị Kinh doanh (MBA). Sự am hiểu sâu sắc về kinh ngiệm dữ liệu, mô hình hóa toán học kinh tế giúp tối ưu hóa đáng kể việc thiết kế các giải pháp công nghệ tiêu dùng và cấu trúc tài chính rủi ro thực tế."
              : "Possesses a solid academic foundation from one of the world's most elite universities, holding a Doctorate in Economics, Management & Data Science along with a Columbia MBA. His strong command of data analytics and macroeconomic modeling significantly optimizes on-field digital product execution and corporate transaction structures."}
          </p>
        </div>
        
        <div className="space-y-4 border-l-2 border-neutral-900 pl-0 md:pl-8">
          <div className="p-4 bg-[#fdfdfc] border-2 border-neutral-900 rounded-none relative shadow-[2px_2px_0px_0px_#9a7d44]">
            <h4 className="text-xs font-mono font-bold text-amber-700 uppercase tracking-wide">DOCTOR OF PHILOSOPHY (PH.D.)</h4>
            <p className="text-sm font-serif font-bold text-neutral-900 mt-1">Economics, Management & Data Science</p>
            <p className="text-[11px] text-neutral-550 mt-1 font-mono">{lang === 'vi' ? "Columbia University — Tốt nghiệp 2011" : "Columbia University — Graduated 2011"}</p>
          </div>
          
          <div className="p-4 bg-[#fdfdfc] border-2 border-neutral-900 rounded-none relative shadow-[2px_2px_0px_0px_#9a7d44]">
            <h4 className="text-xs font-mono font-bold text-amber-700 uppercase tracking-wide">MASTER OF BUSINESS ADMINISTRATION (MBA)</h4>
            <p className="text-sm font-serif font-bold text-neutral-900 mt-1">Strategy & Corporate Finance</p>
            <p className="text-[11px] text-neutral-550 mt-1 font-mono">{lang === 'vi' ? "Columbia University — Tốt nghiệp 2004" : "Columbia University — Graduated 2004"}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
