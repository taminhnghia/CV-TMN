import { useEffect, useId, useRef, useState } from 'react';
import { Briefcase, Copy, Check } from 'lucide-react';

const profiles = {
  vi: {
    eyebrow: 'HỒ SƠ DỊCH VỤ • DỰ ÁN TỪ XA',
    name: 'TIM — Tạ Minh Nghĩa',
    headline: 'Chiến lược kinh doanh, FMCG, bán lẻ, phân phối và phát triển nội dung số',
    bio: 'Tôi là nhà sáng lập NEXO và NEXA, với hơn 20 năm kinh nghiệm điều hành và phát triển kinh doanh tại Việt Nam theo hồ sơ nghề nghiệp của tôi. Trọng tâm là hàng tiêu dùng nhanh (FMCG), bán lẻ, phân phối, thực phẩm và đồ uống; chiến lược tiếp cận thị trường, danh mục sản phẩm, định giá, mua hàng và chuỗi cung ứng. Tôi cũng có kinh nghiệm xây dựng chiến lược kinh doanh, nghiên cứu thị trường, đào tạo và cố vấn. Tôi hỗ trợ doanh nghiệp nhỏ và đội ngũ khởi nghiệp chuyển kiến thức thị trường thành nội dung, nguyên mẫu số và đề xuất thực tế.',
    approach: 'Tôi sử dụng AI để hỗ trợ nghiên cứu, soạn thảo và thiết kế nguyên mẫu; chính tôi trực tiếp kiểm tra và chịu trách nhiệm về sản phẩm bàn giao. Phương thức làm việc từ xa qua văn bản, thống nhất phạm vi trước khi bắt đầu, bàn giao theo mốc và không cần họp thường xuyên.',
    servicesTitle: 'Ba dịch vụ theo phạm vi thống nhất',
    services: [
      { title: 'Gói nội dung mạng xã hội', detail: '10 bài viết theo nhóm khách hàng, định hướng thương hiệu và mục tiêu truyền thông (ưu tiên FMCG, bán lẻ và F&B), kèm lịch nội dung và chỉ dẫn hình ảnh. Bàn giao tệp văn bản có thể chỉnh sửa; không bao gồm đăng bài hoặc chi phí quảng cáo.' },
      { title: 'Nguyên mẫu trang giới thiệu', detail: 'Một nguyên mẫu trang giới thiệu sản phẩm, thương hiệu hoặc doanh nghiệp tương thích máy tính và điện thoại, có bố cục, thông điệp giá trị và lời kêu gọi hành động. Bàn giao bản mẫu và mã nguồn hoặc tệp thống nhất; không bao gồm vận hành, tên miền, lưu trữ hoặc thanh toán thật.' },
      { title: 'Nghiên cứu thị trường và đối thủ', detail: 'Phân tích tối đa 5 đối thủ từ nguồn công khai có trích dẫn: định vị, danh mục sản phẩm, giá công khai và kênh phân phối; bàn giao bảng đối chiếu, nhận định và đề xuất hành động. Không bảo đảm kết quả kinh doanh hay thay thế tư vấn pháp lý, tài chính.' },
    ],
    examplesTitle: 'Dự án tự phát triển — ví dụ minh họa',
    examples: ['NEXA: định hướng hệ sinh thái kinh tế tiêu dùng và nguyên mẫu trải nghiệm mua sắm.', 'NEXO: định hướng hệ sinh thái công cụ kinh doanh số.', 'ROAR Coffee: xây dựng nội dung thương hiệu và kiến thức cà phê.'],
    note: 'Các ví dụ là dự án nội bộ do tôi phát triển, không phải dự án khách hàng, chứng thực doanh thu hoặc cam kết kết quả. Phạm vi, thời hạn, giá và quyền sử dụng được thống nhất theo từng hợp đồng.',
    copyTitle: 'Nội dung giới thiệu để dùng trên nền tảng tìm việc',
    copy: 'Sao chép hồ sơ',
    copied: 'Đã sao chép',
    fallback: 'Không thể tự sao chép. Đã chọn văn bản để bạn sao chép thủ công.',
    placeholder: 'Hồ sơ dịch vụ có thể sao chép',
  },
  en: {
    eyebrow: 'FREELANCE PROFILE • REMOTE PROJECTS',
    name: 'TIM — Ta Minh Nghia',
    headline: 'Business Strategy, FMCG, Retail & Distribution, Digital Content',
    bio: 'I am the founder of NEXO and NEXA, with 20+ years of executive and business development experience in Vietnam, as described in my professional CV. My focus includes fast-moving consumer goods (FMCG), retail, distribution, food and beverage, route-to-market (RTM), product assortments and SKUs, pricing, procurement and supply chain. My background also includes business strategy, market research, training and mentoring. I help small businesses and early-stage teams turn market knowledge into practical content, digital prototypes and actionable recommendations.',
    approach: 'I use AI to assist research, drafting and prototyping. I personally review and take responsibility for the deliverables. I work remotely and asynchronously by written brief, agree on scope before starting, and deliver against agreed milestones without routine meetings.',
    servicesTitle: 'Three fixed-scope services',
    services: [
      { title: 'Social media content pack', detail: '10 post drafts aligned with audience, brand and communication goals (especially FMCG, retail and F&B), with an editorial calendar and visual briefs. Editable text files delivered; excludes publishing and ad spend.' },
      { title: 'Landing-page prototype', detail: 'One responsive product, brand or business landing-page prototype with layout, value proposition and a call to action. Prototype and agreed source files delivered; excludes production operations, domain, hosting and live payments.' },
      { title: 'Market and competitor research', detail: 'Research on up to 5 competitors from cited public sources: positioning, product range, published prices and distribution channels, with a comparison matrix, findings and actionable recommendations. No business outcome guarantee or substitute for legal or financial advice.' },
    ],
    examplesTitle: 'Self-directed projects — illustrative examples',
    examples: ['NEXA: consumer economy ecosystem concept and shopping experience prototype.', 'NEXO: digital business-tool ecosystem concept.', 'ROAR Coffee: brand content development and coffee education.'],
    note: 'These examples are self-directed internal projects, not claimed client engagements, revenue results or guaranteed outcomes. Scope, deadlines, pricing and usage rights are agreed for each contract.',
    copyTitle: 'Copy-ready marketplace introduction',
    copy: 'Copy profile',
    copied: 'Copied',
    fallback: 'Automatic copy was unavailable. Text is selected for manual copying.',
    placeholder: 'Copy-ready freelance profile',
  }
};

export default function FreelanceProfile({ lang, printOnly = false }: { lang: 'vi' | 'en'; printOnly?: boolean }) {
  const p = profiles[lang];
  const [status, setStatus] = useState<'idle' | 'copied' | 'manual'>('idle');
  const field = useRef<HTMLTextAreaElement>(null);
  const labelId = useId();
  useEffect(() => { setStatus('idle'); }, [lang]);
  const copyText = [p.name, p.headline, p.bio, p.approach, p.servicesTitle, ...p.services.map(s => s.title + ': ' + s.detail), p.examplesTitle, ...p.examples, p.note].join('\n\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(copyText);
      setStatus('copied');
    } catch {
      field.current?.focus();
      field.current?.select();
      setStatus('manual');
    }
  };

  return (
    <article lang={lang} className="space-y-6 text-neutral-900">
      <section className="border-2 border-neutral-900 bg-white p-5 sm:p-8">
        <div className="flex items-center gap-2 text-xs font-bold text-amber-800 uppercase tracking-wide">
          <Briefcase aria-hidden="true" size={16} /> {p.eyebrow}
        </div>
        <h2 className="mt-3 text-2xl sm:text-3xl font-bold">{p.name}</h2>
        <p className="mt-2 text-lg font-semibold text-neutral-800">{p.headline}</p>
        <p className="mt-4 leading-relaxed">{p.bio}</p>
        <p className="mt-3 leading-relaxed text-neutral-700">{p.approach}</p>
      </section>
      <section>
        <h3 className="mb-3 text-lg font-bold">{p.servicesTitle}</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {p.services.map(s => (
            <div key={s.title} className="border border-neutral-300 bg-white p-5 print:break-inside-avoid">
              <h4 className="font-bold text-base">{s.title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-neutral-700">{s.detail}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="bg-white border border-neutral-300 p-5">
        <h3 className="text-lg font-bold">{p.examplesTitle}</h3>
        <ul className="list-disc ml-5 mt-3 space-y-2 text-sm leading-relaxed">
          {p.examples.map(x => <li key={x}>{x}</li>)}
        </ul>
        <p className="mt-4 leading-relaxed text-sm text-neutral-700">{p.note}</p>
      </section>
      {!printOnly && (
        <section className="no-print border border-neutral-300 bg-white p-5">
          <h3 id={labelId} className="font-bold text-lg">{p.copyTitle}</h3>
          <textarea ref={field} aria-labelledby={labelId} readOnly rows={10} value={copyText} placeholder={p.placeholder} className="block mt-3 w-full min-w-0 border border-neutral-300 p-3 leading-relaxed text-sm bg-neutral-50" />
          <button type="button" onClick={handleCopy} className="mt-3 inline-flex items-center gap-2 bg-neutral-900 px-4 py-3 text-white font-bold text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700">
            {status === 'copied' ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
            {status === 'copied' ? p.copied : p.copy}
          </button>
          <p aria-live="polite" className="mt-2 text-sm text-neutral-700">{status === 'copied' ? p.copied : status === 'manual' ? p.fallback : ''}</p>
        </section>
      )}
    </article>
  );
}
