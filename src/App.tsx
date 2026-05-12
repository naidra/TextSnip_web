import { useState, useEffect } from 'react';
import {
  Command,
  Clipboard,
  QrCode,
  Volume2,
  Clock,
  Zap,
  Shield,
  Download,
  Moon,
  Sun,
  ChevronRight,
  ScanText,
  Globe,
  LayoutDashboard,
} from 'lucide-react';
import appLogo from './assets/Screenshot_2026-05-12_at_16.38.07.png';
import textSnipDmg from './assets/TextSnip.dmg?url';

function App() {
  const [dark, setDark] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);

  const features = [
    {
      icon: <Command size={28} />,
      title: 'Global Shortcut',
      desc: "Press Cmd+Shift+T from anywhere on your Mac to instantly capture text — no app switching required.",
      color: 'text-sky-500',
      bg: 'bg-sky-50 dark:bg-sky-950',
      border: 'border-sky-200 dark:border-sky-800',
    },
    {
      icon: <ScanText size={28} />,
      title: 'Apple Vision OCR',
      desc: "Powered by Apple's on-device Vision framework for fast, accurate text recognition with language correction.",
      color: 'text-emerald-500',
      bg: 'bg-emerald-50 dark:bg-emerald-950',
      border: 'border-emerald-200 dark:border-emerald-800',
    },
    {
      icon: <Clipboard size={28} />,
      title: 'Auto Clipboard Copy',
      desc: 'Detected text is instantly copied to your clipboard as plain text — ready to paste wherever you need it.',
      color: 'text-orange-500',
      bg: 'bg-orange-50 dark:bg-orange-950',
      border: 'border-orange-200 dark:border-orange-800',
    },
    {
      icon: <QrCode size={28} />,
      title: 'QR & Barcode Capture',
      desc: 'Decode QR codes and barcodes from any visible screen area just by dragging a selection over them.',
      color: 'text-rose-500',
      bg: 'bg-rose-50 dark:bg-rose-950',
      border: 'border-rose-200 dark:border-rose-800',
    },
    {
      icon: <Volume2 size={28} />,
      title: 'Text to Speech',
      desc: 'Listen to your most recent capture read aloud with macOS native TTS — great for accessibility.',
      color: 'text-amber-500',
      bg: 'bg-amber-50 dark:bg-amber-950',
      border: 'border-amber-200 dark:border-amber-800',
    },
    {
      icon: <Clock size={28} />,
      title: 'Capture History',
      desc: "Access your recent captures anytime from the menu bar, so nothing you've scanned is ever lost.",
      color: 'text-teal-500',
      bg: 'bg-teal-50 dark:bg-teal-950',
      border: 'border-teal-200 dark:border-teal-800',
    },
    {
      icon: <LayoutDashboard size={28} />,
      title: 'Menu-Bar Only',
      desc: 'Lives quietly in your menu bar with no Dock icon, keeping your workspace clean and distraction-free.',
      color: 'text-blue-500',
      bg: 'bg-blue-50 dark:bg-blue-950',
      border: 'border-blue-200 dark:border-blue-800',
    },
    {
      icon: <Globe size={28} />,
      title: 'Works Everywhere',
      desc: 'Capture text from apps, images, videos, PDFs, documents, web pages — anything visible on your screen.',
      color: 'text-cyan-500',
      bg: 'bg-cyan-50 dark:bg-cyan-950',
      border: 'border-cyan-200 dark:border-cyan-800',
    },
  ];

  const steps = [
    {
      num: '01',
      title: 'Download & Install',
      desc: 'Open TextSnip.dmg and drag TextSnip into your Applications folder.',
      color: 'text-sky-500',
    },
    {
      num: '02',
      title: 'Grant Permission',
      desc: 'On first launch, allow Screen Recording in System Settings, then restart TextSnip.',
      color: 'text-emerald-500',
    },
    {
      num: '03',
      title: 'Press & Capture',
      desc: "Hit Cmd+Shift+T, drag over any text on screen, and it's on your clipboard instantly.",
      color: 'text-orange-500',
    },
  ];

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 ${dark ? 'bg-gray-950 text-gray-100' : 'bg-white text-gray-900'}`}>

      {/* NAV */}
      <nav className={`fixed top-0 left-0 right-0 z-50 border-b backdrop-blur-md ${dark ? 'bg-gray-950/80 border-gray-800' : 'bg-white/80 border-gray-200'}`}>
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={appLogo} alt="TextSnip" className="w-9 h-9 rounded-xl" />
            <span className="text-lg font-bold tracking-tight">TextSnip</span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="#features"
              className={`text-sm font-medium hidden sm:block transition-colors ${dark ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-gray-900'}`}
            >
              Features
            </a>
            <a
              href="#how-it-works"
              className={`text-sm font-medium hidden sm:block transition-colors ${dark ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-gray-900'}`}
            >
              How it works
            </a>
            <button
              onClick={() => setDark(!dark)}
              className={`p-2 rounded-lg transition-colors ${dark ? 'bg-gray-800 text-gray-300 hover:bg-gray-700' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
              aria-label="Toggle theme"
            >
              {dark ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <a
              href={textSnipDmg}
              download="TextSnip.dmg"
              className="flex items-center gap-2 bg-sky-500 hover:bg-sky-600 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
            >
              <Download size={15} />
              Download
            </a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="pt-32 pb-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center mb-8">
            <img
              src={appLogo}
              alt="TextSnip App Icon"
              className="w-28 h-28 rounded-[28px] shadow-2xl shadow-sky-500/20"
            />
          </div>

          <div className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest px-4 py-2 rounded-full mb-6 ${dark ? 'bg-sky-950 text-sky-400 border border-sky-800' : 'bg-sky-50 text-sky-600 border border-sky-200'}`}>
            <Zap size={12} />
            Native macOS Menu-Bar Utility
          </div>

          <h1 className="text-5xl sm:text-7xl font-extrabold leading-tight tracking-tight mb-6">
            Copy text from{' '}
            <span className="text-sky-500">anywhere</span>{' '}
            on your Mac
          </h1>

          <p className={`text-xl sm:text-2xl leading-relaxed mb-10 max-w-2xl mx-auto ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
            One keyboard shortcut. Drag a region. Text is on your clipboard.
            Powered by Apple Vision — works on images, videos, PDFs, and more.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={textSnipDmg}
              download="TextSnip.dmg"
              className="group flex items-center gap-3 bg-sky-500 hover:bg-sky-600 text-white text-lg font-bold px-8 py-4 rounded-2xl transition-all shadow-lg shadow-sky-500/30 hover:shadow-sky-500/50 hover:scale-105 active:scale-100"
            >
              <Download size={22} />
              Download TextSnip
              <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <span className={`text-sm ${dark ? 'text-gray-500' : 'text-gray-400'}`}>
              Free &bull; macOS 13+ &bull; Apple Silicon &amp; Intel
            </span>
          </div>
        </div>
      </section>

      {/* SHORTCUT HIGHLIGHT */}
      <section className={`py-16 px-6 border-y ${dark ? 'bg-gray-900 border-gray-800' : 'bg-gray-50 border-gray-100'}`}>
        <div className="max-w-3xl mx-auto text-center">
          <p className={`text-sm font-semibold uppercase tracking-widest mb-6 ${dark ? 'text-gray-500' : 'text-gray-400'}`}>Global Shortcut</p>
          <div className="flex items-center justify-center gap-2 flex-wrap">
            {['⌘', 'Shift', 'T'].map((key, i) => (
              <span key={i} className="flex items-center gap-2">
                <kbd className={`inline-flex items-center justify-center text-2xl font-bold px-6 py-4 rounded-xl border-2 shadow-md ${dark ? 'bg-gray-800 border-gray-700 text-white shadow-black/40' : 'bg-white border-gray-300 text-gray-800 shadow-gray-200'}`}>
                  {key}
                </kbd>
                {i < 2 && <span className={`text-xl font-light ${dark ? 'text-gray-600' : 'text-gray-300'}`}>+</span>}
              </span>
            ))}
          </div>
          <p className={`mt-6 text-lg ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
            Works system-wide — in any app, any window, any screen.
          </p>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className={`text-sm font-semibold uppercase tracking-widest mb-3 ${dark ? 'text-gray-500' : 'text-gray-400'}`}>Everything you need</p>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight">Packed with powerful features</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {features.map((f, i) => (
              <div
                key={i}
                className={`p-6 rounded-2xl border transition-all hover:-translate-y-1 hover:shadow-lg ${f.bg} ${f.border} ${dark ? 'hover:shadow-black/30' : 'hover:shadow-gray-200'}`}
              >
                <div className={`mb-4 ${f.color}`}>{f.icon}</div>
                <h3 className="font-bold text-base mb-2">{f.title}</h3>
                <p className={`text-sm leading-relaxed ${dark ? 'text-gray-400' : 'text-gray-600'}`}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className={`py-24 px-6 border-t ${dark ? 'bg-gray-900 border-gray-800' : 'bg-gray-50 border-gray-100'}`}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className={`text-sm font-semibold uppercase tracking-widest mb-3 ${dark ? 'text-gray-500' : 'text-gray-400'}`}>Get started in minutes</p>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight">Up and running in 3 steps</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((s, i) => (
              <div key={i} className={`relative p-8 rounded-2xl border ${dark ? 'bg-gray-950 border-gray-800' : 'bg-white border-gray-200'} shadow-sm`}>
                <div className={`text-6xl font-black mb-4 leading-none ${s.color} opacity-20`}>{s.num}</div>
                <h3 className="text-xl font-bold mb-3">{s.title}</h3>
                <p className={`text-sm leading-relaxed ${dark ? 'text-gray-400' : 'text-gray-500'}`}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PERMISSION NOTE */}
      <section className="py-16 px-6">
        <div className="max-w-3xl mx-auto">
          <div className={`flex gap-5 p-6 rounded-2xl border ${dark ? 'bg-amber-950/30 border-amber-800/50' : 'bg-amber-50 border-amber-200'}`}>
            <div className="text-amber-500 mt-0.5 flex-shrink-0">
              <Shield size={24} />
            </div>
            <div>
              <h3 className={`font-bold mb-1 ${dark ? 'text-amber-400' : 'text-amber-700'}`}>Screen Recording Permission Required</h3>
              <p className={`text-sm leading-relaxed ${dark ? 'text-amber-300/70' : 'text-amber-700/80'}`}>
                On first launch, macOS will ask for Screen Recording permission. Enable it in{' '}
                <strong>System Settings &rarr; Privacy &amp; Security &rarr; Screen Recording</strong>,
                then restart TextSnip. Your screen data is processed entirely on-device by Apple Vision — never uploaded anywhere.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={`py-24 px-6 border-t ${dark ? 'bg-gray-900 border-gray-800' : 'bg-gray-50 border-gray-100'}`}>
        <div className="max-w-2xl mx-auto text-center">
          <img src={appLogo} alt="TextSnip" className="w-20 h-20 rounded-[20px] mx-auto mb-6 shadow-xl shadow-sky-500/20" />
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4">
            Ready to capture text anywhere?
          </h2>
          <p className={`text-lg mb-10 ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
            Free to download. No account needed. Works instantly after install.
          </p>
          <a
            href={textSnipDmg}
            download="TextSnip.dmg"
            className="group inline-flex items-center gap-3 bg-sky-500 hover:bg-sky-600 text-white text-xl font-bold px-10 py-5 rounded-2xl transition-all shadow-xl shadow-sky-500/30 hover:shadow-sky-500/50 hover:scale-105 active:scale-100"
          >
            <Download size={26} />
            Download TextSnip for Free
            <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <p className={`mt-4 text-sm ${dark ? 'text-gray-600' : 'text-gray-400'}`}>
            macOS 13 Ventura or later &bull; Apple Silicon &amp; Intel
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className={`py-8 px-6 border-t text-center text-sm ${dark ? 'border-gray-800 text-gray-600' : 'border-gray-100 text-gray-400'}`}>
        <div className="flex items-center justify-center gap-2 mb-2">
          <img src={appLogo} alt="TextSnip" className="w-5 h-5 rounded-md" />
          <span className="font-semibold">TextSnip</span>
        </div>
        <p>Native macOS OCR utility. Built for speed and simplicity.</p>
      </footer>
    </div>
  );
}

export default App;
