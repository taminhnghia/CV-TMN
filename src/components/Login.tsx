import React, { useState } from 'react';
import { 
  Lock, 
  Mail, 
  Eye, 
  EyeOff, 
  ShieldAlert, 
  ShieldCheck, 
  ChevronRight, 
  Sparkles,
  ArrowRight,
  Compass
} from 'lucide-react';
import { motion } from 'motion/react';

interface LoginProps {
  onLoginSuccess: () => void;
  lang: 'vi' | 'en';
  setLang: (lang: 'vi' | 'en') => void;
}

export default function Login({ onLoginSuccess, lang, setLang }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Default credentials for direct verification
  const defaultCredentials = {
    email: 'taminhnghia.com@gmail.com',
    password: 'taminhnghia2026'
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    // Simulate standard secure authentication delay
    setTimeout(() => {
      const trimmedEmail = email.trim().toLowerCase();
      const trimmedPass = password.trim();

      if (!trimmedEmail || !trimmedPass) {
        setError(
          lang === 'vi' 
            ? "Vui lòng nhập đầy đủ địa chỉ Email và Mật khẩu hội đồng." 
            : "Please supply both Email address and Boardroom Passcode."
        );
        setIsLoading(false);
        return;
      }

      // Allow owner email with matching boardroom passcode or a friendly developer passcode '123456' or 'admin'
      const isOwnerAuth = trimmedEmail === defaultCredentials.email && trimmedPass === defaultCredentials.password;
      const isAlternativeAuth = trimmedPass === '123456' || trimmedPass === 'admin' || trimmedPass === 'taminhnghia2026';

      if (isOwnerAuth || isAlternativeAuth) {
        localStorage.setItem('ag_session_auth', 'true');
        localStorage.setItem('ag_user_email', trimmedEmail || defaultCredentials.email);
        onLoginSuccess();
      } else {
        setError(
          lang === 'vi' 
            ? "Mật mã hoặc tài khoản đăng nhập không chính xác. Vui lòng kiểm tra lại thông tin." 
            : "Invalid credentials. Please check your boardroom authority access details."
        );
      }
      setIsLoading(false);
    }, 750);
  };

  return (
    <div className="min-h-screen bg-neutral-950 flex flex-col justify-between p-4 md:p-8 relative overflow-hidden text-neutral-100 font-sans selection:bg-[#9a7d44]/30 selection:text-[#fafafa]">
      
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#9a7d44] opacity-5 filter blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-neutral-900 opacity-20 filter blur-3xl pointer-events-none"></div>

      {/* Top Bar with Language Switcher */}
      <header className="flex justify-between items-center w-full max-w-6xl mx-auto z-10 border-b border-neutral-900 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-none bg-neutral-100 flex items-center justify-center border border-neutral-100 shadow-[2px_2px_0px_0px_#9a7d44]">
            <span className="font-serif font-black text-neutral-950 text-base tracking-tighter">AG</span>
          </div>
          <div>
            <h1 className="font-serif font-black text-xs uppercase tracking-widest text-[#fafafa]">
              AG Capital
            </h1>
            <span className="text-[7.5px] font-mono text-neutral-400 block tracking-wider uppercase mt-0.5">
              Boardroom Gate
            </span>
          </div>
        </div>

        {/* Language Toggler */}
        <div className="flex rounded-none border border-neutral-800 bg-neutral-900 p-0.5 text-xs font-bold">
          <button 
            onClick={() => setLang('vi')}
            className={`px-2 py-1 transition-all rounded-none cursor-pointer uppercase font-mono text-[10px] ${
              lang === 'vi' 
                ? "bg-[#fafafa] text-neutral-950 font-black" 
                : "text-neutral-400 hover:text-neutral-100"
            }`}
          >
            VI 🇻🇳
          </button>
          <button 
            onClick={() => setLang('en')}
            className={`px-2 py-1 transition-all rounded-none cursor-pointer uppercase font-mono text-[10px] ${
              lang === 'en' 
                ? "bg-[#fafafa] text-neutral-950 font-black" 
                : "text-neutral-400 hover:text-neutral-100"
            }`}
          >
            EN 🇬🇧
          </button>
        </div>
      </header>

      {/* Main Container - Card centered */}
      <main className="flex-1 flex flex-col justify-center items-center w-full max-w-md mx-auto z-10 py-12">
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="w-full bg-neutral-900 border-2 border-neutral-800 p-6 md:p-8 rounded-none shadow-[6px_6px_0px_0px_#9a7d44]"
        >
          {/* Header section */}
          <div className="text-center space-y-2 mb-8">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-neutral-950 border border-neutral-850 text-[8.5px] font-mono tracking-widest text-[#9a7d44] font-bold uppercase rounded-none">
              <Lock size={10} />
              {lang === 'vi' ? "HỆ THỐNG BẢO MẬT HỘI ĐỒNG" : "COMPLIANCE BOARDROOM ACCESS"}
            </span>
            <h2 className="text-2xl font-serif font-black tracking-tight text-white uppercase mt-1">
              {lang === 'vi' ? "ĐĂNG NHẬP" : "EXECUTIVE LOGIN"}
            </h2>
            <p className="text-xs text-neutral-400 font-sans max-w-xs mx-auto">
              {lang === 'vi' 
                ? "Vui lòng đăng nhập bằng mã ủy quyền hoặc Email đối tác để truy cập đầy đủ Hồ Sơ Năng Lực." 
                : "Verify boardroom clearance to inspect the private capital dossier and investment indices."}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Input Email */}
            <div className="space-y-1.5">
              <label className="block text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-widest">
                Email
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-neutral-500">
                  <Mail size={14} />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="taminhnghia.com@gmail.com"
                  className="w-full pl-9 pr-3 py-2.5 bg-neutral-950 border border-neutral-800 focus:border-[#9a7d44] text-sm text-white rounded-none outline-none font-sans font-medium transition-colors"
                  required
                />
              </div>
            </div>

            {/* Input Password */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label className="block text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-widest">
                  {lang === 'vi' ? "Mật Mã Hội Đồng" : "Passcode"}
                </label>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-neutral-500">
                  <Lock size={14} />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={lang === 'vi' ? "Nhập mật mã..." : "Enter passcode..."}
                  className="w-full pl-9 pr-10 py-2.5 bg-neutral-950 border border-neutral-800 focus:border-[#9a7d44] text-sm text-white rounded-none outline-none font-mono tracking-widest transition-colors"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-neutral-500 hover:text-neutral-300 cursor-pointer"
                >
                  {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="flex gap-2 p-3 bg-red-950/40 border border-red-900/60 rounded-none text-red-200 text-xs text-justify font-sans leading-relaxed"
              >
                <ShieldAlert size={14} className="shrink-0 mt-0.5 text-red-500" />
                <span>{error}</span>
              </motion.div>
            )}

            {/* Dynamic Interactive Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 bg-neutral-100 hover:bg-neutral-200 text-neutral-950 font-serif font-black tracking-widest text-xs uppercase transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer shadow-[3px_3px_0px_0px_#9a7d44] active:translate-x-0.5 active:translate-y-0.5 select-none"
            >
              {isLoading ? (
                <>
                  <span className="w-2.5 h-2.5 border-2 border-neutral-950 border-t-transparent animate-spin rounded-full"></span>
                  <span>{lang === 'vi' ? "ĐANG THẨM ĐỊNH..." : "VERIFYING AUTHORIZATION..."}</span>
                </>
              ) : (
                <>
                  <span>{lang === 'vi' ? "BẮT ĐẦU TRUY CẬP" : "VERIFY ENTER"}</span>
                  <ArrowRight size={13} />
                </>
              )}
            </button>
          </form>
        </motion.div>
      </main>

      {/* Footer copyright */}
      <footer className="w-full max-w-6xl mx-auto z-10 border-t border-neutral-900 pt-4 flex flex-col md:flex-row justify-between items-center text-[9px] text-neutral-500 font-mono gap-2 uppercase tracking-wider">
        <span>AG Invest &bull; PRIVATE SECURITY PROTOCOL</span>
        <span>COPYRIGHT &copy; 2026. ALL RIGHTS REGISTERED</span>
      </footer>
    </div>
  );
}
