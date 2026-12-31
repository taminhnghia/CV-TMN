import { useState } from 'react';
import { 
  Briefcase, 
  Layers, 
  MapPin, 
  Mail, 
  Phone, 
  FileText, 
  User, 
  Compass, 
  PhoneCall, 
  ExternalLink,
  Copy,
  Check,
  ShieldCheck,
  Printer,
  LogOut
} from 'lucide-react';
import * as dataVi from './data';
import * as dataEn from './dataEn';
import CVDashboard from './components/CVDashboard';
import CVDocument from './components/CVDocument';
import AGBoutiqueAdvisory from './components/AGBoutiqueAdvisory';
import PitchBuilder from './components/PitchBuilder';
import PrintPreview from './components/PrintPreview';
import Login from './components/Login';
import FreelanceProfile from './components/FreelanceProfile';

export default function App() {
  const [lang, setLang] = useState<'vi' | 'en'>('vi');
  const [activeTab, setActiveTab] = useState<number>(0);
  const [selectedExperienceId, setSelectedExperienceId] = useState<string | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem('ag_session_auth') === 'true';
  });
  
  // Choose dataset based on language selection
  const currentData = lang === 'vi' ? dataVi : dataEn;
  const { personalInfo } = currentData;

  // Notification tooltip states
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleLogout = () => {
    localStorage.removeItem('ag_session_auth');
    localStorage.removeItem('ag_user_email');
    setIsAuthenticated(false);
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedField(label);
      setTimeout(() => setCopiedField(null), 2000);
    });
  };

  const handleSelectExperienceFromTimeline = (id: string) => {
    setSelectedExperienceId(id);
    setActiveTab(1); // Auto route to CV Detail tab
  };

  const tabs = [
    { 
      name: lang === 'vi' ? "Hồ Sơ Số (Overview)" : "Digital Profile (Overview)", 
      icon: User, 
      desc: lang === 'vi' ? "Bản tóm lược năng lực số hóa, chỉ số thành tựu và ma trận kỹ năng." : "Digital overview of core achievements, operational milestones, and skill matrix." 
    },
    { 
      name: lang === 'vi' ? "Hồ Sơ CV Bản In (Full CV)" : "Executive CV (Full CV)", 
      icon: FileText, 
      desc: lang === 'vi' ? "Bản CV hành chính hoàn chỉnh, chi tiết 11 vị trí công tác và học vấn." : "Complete executive CV, detailed professional experiences and academic history." 
    },
    { 
      name: lang === 'vi' ? "Xuất Bản PDF (4 Trang)" : "PDF Print (4 Pages)", 
      icon: Printer, 
      desc: lang === 'vi' ? "Trình xem trước trang in A4 thực tế, tính toán chia lề chuẩn xác để tránh lệch dòng." : "Interactive page-by-page A4 print layout simulator supporting custom margins and sizing." 
    },
    { 
      name: lang === 'vi' ? "AG Capital Advisory" : "AG Capital Advisory", 
      icon: ShieldCheck, 
      desc: lang === 'vi' ? "Bản năng lực đơn vị tư vấn quản trị, M&A và khung chuyển đổi phí Fee-into-Equity." : "Boutique capital advisory, M&A, governance structures, and Fee-into-Equity framework." 
    },
    { 
      name: lang === 'vi' ? "Trình Tạo Thư Ngỏ (Pitch)" : "Cover Letter (Pitch)", 
      icon: Compass, 
      desc: lang === 'vi' ? "Trình soạn lập thư giới thiệu đối ngoại tùy biến theo từng tệp đối tác." : "Generate interactive outward-facing pitch cover letters tailored by recipient type." 
    },
    {
      name: lang === 'vi' ? "Hồ sơ dịch vụ" : "Freelance Profile",
      icon: Briefcase,
      desc: lang === 'vi' ? "Hồ sơ dịch vụ làm việc từ xa, tách biệt với CV điều hành." : "Remote project services, separate from the executive CV."
    }
  ];

  if (!isAuthenticated) {
    return <Login onLoginSuccess={() => setIsAuthenticated(true)} lang={lang} setLang={setLang} />;
  }

  return (
    <div className="min-h-screen bg-neutral-50/50 flex flex-col antialiased">
      {/* Top Professional Header - Navigation and Contacts */}
      <header className="no-print bg-white border-b border-neutral-200 sticky top-0 z-50 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Logo & Brand Identity */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-none bg-neutral-900 flex items-center justify-center border-2 border-neutral-900 shadow-[2px_2px_0px_0px_#9a7d44]">
              <span className="font-serif font-black text-amber-500 text-lg tracking-tighter">AG</span>
            </div>
            <div>
              <h1 className="font-display font-bold text-neutral-900 tracking-wide text-lg uppercase leading-none">
                {personalInfo.name}
              </h1>
              <span className="text-[10px] font-mono font-black uppercase tracking-[0.15em] text-amber-600 block mt-1">
                {activeTab === 5 ? (lang === 'vi' ? 'Dịch vụ từ xa' : 'Remote Project Services') : 'Executive Portfolio • Capital Advisor'}
              </span>
            </div>
          </div>

          {/* Quick Click Contacts & Language Switcher & Logout */}
          <div className="flex flex-wrap items-center justify-center gap-3 text-xs">
            {/* Language Toggler */}
            <div className="flex rounded-none border-2 border-neutral-900 bg-white p-0.5 shadow-[2px_2px_0px_0px_#1a1a1a] text-xs font-bold mr-1">
              <button 
                onClick={() => setLang('vi')}
                className={`px-2.5 py-1.5 transition-all rounded-none cursor-pointer uppercase font-mono flex items-center gap-1 ${
                  lang === 'vi' 
                    ? "bg-[#1a1a1a] text-[#fdfdfc]" 
                    : "text-neutral-500 hover:text-neutral-900 bg-transparent"
                }`}
              >
                <span>VI</span>
                <span>🇻🇳</span>
              </button>
              <button 
                onClick={() => setLang('en')}
                className={`px-2.5 py-1.5 transition-all rounded-none cursor-pointer uppercase font-mono flex items-center gap-1 ${
                  lang === 'en' 
                    ? "bg-[#1a1a1a] text-[#fdfdfc]" 
                    : "text-neutral-500 hover:text-neutral-900 bg-transparent"
                }`}
              >
                <span>EN</span>
                <span>🇬🇧</span>
              </button>
            </div>

            {activeTab !== 5 && <>
            {/* Phone */}
            <button 
              onClick={() => copyToClipboard(personalInfo.phone, "phone")}
              className="px-3 py-1.5 rounded-none border-2 border-neutral-900 bg-white hover:bg-neutral-50 text-neutral-900 font-semibold font-mono flex items-center gap-1.5 transition-all shadow-[2px_2px_0px_0px_#1a1a1a] cursor-pointer relative"
            >
              <Phone size={12} className="text-amber-600" />
              <span>{personalInfo.phone}</span>
              {copiedField === "phone" ? (
                <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-0.5 bg-neutral-900 text-white text-[9px] rounded font-sans font-bold shadow-xs">
                  {lang === 'vi' ? "Đã sao chép!" : "Copied!"}
                </span>
              ) : null}
            </button>

            {/* Email */}
            <button 
              onClick={() => copyToClipboard(personalInfo.email, "email")}
              className="px-3 py-1.5 rounded-none border-2 border-neutral-900 bg-white hover:bg-neutral-50 text-neutral-900 font-semibold font-mono flex items-center gap-1.5 transition-all shadow-[2px_2px_0px_0px_#1a1a1a] cursor-pointer relative"
            >
              <Mail size={12} className="text-amber-600" />
              <span>{personalInfo.email}</span>
              {copiedField === "email" ? (
                <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-0.5 bg-neutral-900 text-white text-[9px] rounded font-sans font-bold shadow-xs">
                  {lang === 'vi' ? "Đã sao chép!" : "Copied!"}
                </span>
              ) : null}
            </button>

            </>}

            {/* Clear Boardroom Authorization (Logout) */}
            <button 
              onClick={handleLogout}
              className="px-3 py-1.5 rounded-none border-2 border-neutral-900 bg-neutral-950 hover:bg-neutral-950 hover:border-red-650 hover:text-red-400 text-amber-500 font-bold font-mono flex items-center gap-1.5 transition-all shadow-[2px_2px_0px_0px_#1a1a1a] cursor-pointer"
              title={lang === 'vi' ? "Đăng xuất khỏi hệ thống" : "Revoke clearance logout"}
            >
              <LogOut size={12} />
              <span className="hidden sm:inline">{lang === 'vi' ? "ĐĂNG XUẤT" : "REVOKE"}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Tab Switcher Bar - Sticky beneath logo for desktop, scrollable for mobile */}
      <nav className="no-print bg-white border-b-2 border-neutral-900 sticky top-[73px] z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-1 md:gap-3 overflow-x-auto no-scrollbar py-2">
            {tabs.map((tab, idx) => {
              const TabIcon = tab.icon;
              const isActive = activeTab === idx;
              return (
                <button
                  key={idx}
                  onClick={() => {
                    setActiveTab(idx);
                    // Clear experience highlight when leaving tab 1 if set
                    if (idx !== 1) setSelectedExperienceId(null);
                  }}
                  className={`flex items-center gap-2 px-4 py-2.5 text-xs md:text-sm font-bold rounded-none transition-all duration-150 shrink-0 cursor-pointer border-2 ${
                    isActive 
                      ? "bg-[#1a1a1a] text-white border-[#1a1a1a] shadow-[2px_2px_0px_0px_#9a7d44]" 
                      : "text-neutral-500 hover:text-neutral-900 border-transparent hover:bg-neutral-100"
                  }`}
                >
                  <TabIcon size={14} className={isActive ? "text-amber-400" : "text-neutral-400"} />
                  <span>{tab.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Primary Dynamic Content Frame */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <section className="print:hidden">
          {/* Quick Tab Description Bar */}
          <div className="mb-6 pb-4 border-b border-neutral-200/60">
            <p className="text-xs text-neutral-400 font-mono tracking-wide uppercase">
              {lang === 'vi' ? "GIAO DIỆN HOẠT ĐỘNG" : "ACTIVE workspace"}
            </p>
            <h3 className="text-base font-display font-extrabold text-neutral-800 mt-1">{tabs[activeTab].desc}</h3>
          </div>

          {/* Render Tabs conditionally */}
          {activeTab === 0 && (
            <CVDashboard 
              lang={lang}
              onSelectExperience={handleSelectExperienceFromTimeline} 
              onNavigateToTab={(idx) => {
                // Map navigation correctly
                if (idx === 1) setActiveTab(1);
                else if (idx === 2) setActiveTab(3); // Shifted
                else if (idx === 3) setActiveTab(4); // Shifted
              }}
            />
          )}

          {activeTab === 1 && (
            <CVDocument 
              lang={lang}
              initialActiveExperienceId={selectedExperienceId}
              onClearActiveExperience={() => setSelectedExperienceId(null)}
            />
          )}

          {activeTab === 2 && (
            <PrintPreview initialLang={lang} />
          )}

          {activeTab === 3 && (
            <AGBoutiqueAdvisory lang={lang} />
          )}

          {activeTab === 4 && (
            <PitchBuilder lang={lang} />
          )}

          {activeTab === 5 && (
            <FreelanceProfile lang={lang} />
          )}
        </section>

        {/* PRINT ONLY LAYOUT: 
            This section is formatted strictly as document blocks. 
            When window.print() is called, .no-print elements hide, and this pure white layout becomes active. */}
        <section className="hidden print:block bg-white text-neutral-900 border-none p-0 max-w-full">
          {activeTab === 5 ? (
            <FreelanceProfile lang={lang} printOnly />
          ) : activeTab === 4 ? (
            /* Print mode with pitch prepended */
            <div className="space-y-12">
              <PitchBuilder lang={lang} />
              <div className="print-page-break"></div>
              <PrintPreview initialLang={lang} />
            </div>
          ) : (
            /* Default standard printable CV document */
            <PrintPreview initialLang={lang} />
          )}
        </section>
      </main>

      {/* Compact Creative Footer branding */}
      <footer className="no-print bg-neutral-950 text-neutral-400 text-xs py-8 border-t border-neutral-900 mt-12 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="space-y-1 text-center md:text-left">
            <p className="font-semibold text-neutral-200 uppercase font-display text-sm tracking-wide">AG Invest & AG Capital Advisory</p>
            <p className="font-sans text-neutral-500">
              {lang === 'vi' 
                ? "M&A, Quản trị hội đồng và Thiết kế cấu trúc doanh nghiệp." 
                : "M&A, Boardroom Governance, and Business Architecture Advisors."}
            </p>
          </div>
          <div className="text-neutral-500 font-mono text-[10px] text-center md:text-right">
            <span>Copyright &copy; 2026. All rights reserved.</span><br />
            <span>{activeTab === 5 ? (lang === 'vi' ? 'Hồ sơ dịch vụ: TIM' : 'Freelance profile: TIM') : 'Executive Dossier: Mr. Ta Minh Nghia'}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
