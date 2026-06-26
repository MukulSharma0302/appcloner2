import Link from 'next/link';
import BackButton from '../components/BackButton';

export const metadata = { title: 'Terms & Conditions — 1 Tax' };

const SECTIONS = [
  { title: '1. Acceptance of Terms',    body: 'By accessing or using the 1 Tax platform, you agree to be bound by these Terms & Conditions. If you do not agree, please do not use our Service. These terms apply to all visitors, users, and clients of the platform.' },
  { title: '2. Services Offered',       body: '1 Tax provides legal, tax, and compliance services including company registration, GST filings, ITR filing, trademark registration, and CA certifications. All services are rendered by qualified professionals and are subject to applicable Indian laws.' },
  { title: '3. User Responsibilities',  body: 'You are responsible for providing accurate, complete, and up-to-date information. Any errors arising from incorrect or incomplete information provided by the client will not be the liability of 1 Tax. You agree not to misuse the platform for unlawful purposes.' },
  { title: '4. Fees and Payment',       body: 'All fees are displayed on the respective service pages and are inclusive of GST unless stated otherwise. Payments are processed securely through our payment gateway partners. 1 Tax reserves the right to revise service fees at any time without prior notice.' },
  { title: '5. Intellectual Property',  body: 'All content on the 1 Tax platform including text, graphics, logos, and software is the exclusive property of 1 Tax Systems Pvt. Ltd. and is protected under applicable intellectual property laws. Reproduction without written consent is strictly prohibited.' },
  { title: '6. Limitation of Liability', body: '1 Tax shall not be liable for any indirect, incidental, or consequential damages arising from the use of our services. Our liability in any case shall not exceed the amount paid by the client for the specific service in question.' },
  { title: '7. Governing Law',          body: 'These Terms & Conditions are governed by the laws of India. Any disputes arising shall be subject to the exclusive jurisdiction of the courts in Ghaziabad, Uttar Pradesh.' },
  { title: '8. Amendments',             body: '1 Tax reserves the right to modify these Terms & Conditions at any time. Continued use of the platform following any changes constitutes your acceptance of the revised terms.' },
];

export default function TermsPage() {
  return <LegalPage tag="Legal" title="Terms & Conditions" sections={SECTIONS} email="legal@1tax.in" />;
}

function LegalPage({ tag, title, sections, email, notice }) {
  return (
    <div className="min-h-screen bg-background font-sans text-slate-900">
      <header className="bg-white sticky top-0 z-50 border-b border-gray-100 shadow-sm">
        <div className="max-w-4xl mx-auto px-6 h-16 flex items-center gap-3">
          <BackButton href="/" />
          <Link href="/">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="4 0 152 116" className="w-20 h-9" overflow="visible">
              <text x="10" y="82" fontFamily="Georgia,serif" fontWeight="900" fontSize="72" fill="#2b3e45">1</text>
              <path d="M 52 24 L 88 24 L 82 34 L 76 34 L 74 40 L 66 40 L 64 34 L 58 34 Z" fill="#e87a24"/>
              <path d="M 66 40 L 74 40 L 76 60 L 80 84 L 70 96 L 60 84 L 64 60 Z" fill="#e87a24"/>
              <text x="86" y="82" fontFamily="Arial,sans-serif" fontWeight="800" fontSize="42" fill="#2b3e45">a</text>
              <text x="110" y="82" fontFamily="Arial,sans-serif" fontWeight="800" fontSize="42" fill="#e87a24">x</text>
            </svg>
          </Link>
        </div>
      </header>
      <main className="max-w-3xl mx-auto px-6 py-16">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-bold border mb-4"
          style={{ background: 'rgba(43,62,69,0.06)', color: '#2b3e45', borderColor: 'rgba(43,62,69,0.12)' }}>
          {tag}
        </span>
        <h1 className="text-4xl font-black text-slate-900 mb-2">{title}</h1>
        <p className="text-sm text-slate-400 mb-8">Last updated: June 2026</p>
        {notice && (
          <div className="rounded-2xl p-5 mb-8 flex gap-3 border"
            style={{ background: 'rgba(232,122,36,0.06)', borderColor: 'rgba(232,122,36,0.18)' }}>
            <svg className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: '#c45e0e' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/>
            </svg>
            <p className="text-sm font-medium" style={{ color: '#8a4010' }}>{notice}</p>
          </div>
        )}
        <div className="space-y-4">
          {sections.map(s => (
            <div key={s.title} className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
              <h2 className="font-bold text-slate-900 mb-3">{s.title}</h2>
              <p className="text-sm text-slate-600 leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>
        <p className="mt-10 text-center text-xs text-slate-400">
          Questions?{' '}
          <a href={`mailto:${email}`} className="font-semibold hover:underline" style={{ color: '#e87a24' }}>
            {email}
          </a>
        </p>
      </main>
    </div>
  );
}
