import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plane, Globe, Shield, User, Briefcase, ChevronLeft, RefreshCw, Download, Upload, Menu, X } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Types ---
type Platform = 'B2B' | 'B2C' | null;

// --- Constants ---
const B2B_URL = 'https://b2b.alamintourntravels.com/login/';
const B2C_URL = 'https://alamintourntravels.com/';

// --- Components ---

const SplashScreen = ({ onComplete }: { onComplete: () => void }) => {
  useEffect(() => {
    const timer = setTimeout(onComplete, 2500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-emerald-900 text-white"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="flex flex-col items-center"
      >
        <div className="relative mb-6 flex h-24 w-24 items-center justify-center rounded-3xl bg-white p-4 shadow-2xl">
          <Plane className="h-12 w-12 text-emerald-600" />
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 rounded-3xl border-4 border-emerald-200 border-t-emerald-600"
          />
        </div>
        <h1 className="text-2xl font-bold tracking-tight">Al-Amin Tour & Travels</h1>
        <p className="mt-2 text-emerald-200/80">Your Journey, Our Priority</p>
      </motion.div>
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: 200 }}
        transition={{ duration: 2, ease: "easeInOut" }}
        className="absolute bottom-20 h-1 bg-emerald-400 rounded-full"
      />
    </motion.div>
  );
};

const PortalCard = ({ 
  title, 
  description, 
  icon: Icon, 
  onClick, 
  color 
}: { 
  title: string; 
  description: string; 
  icon: any; 
  onClick: () => void;
  color: string;
}) => (
  <motion.button
    whileHover={{ scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
    onClick={onClick}
    className={cn(
      "flex w-full flex-col items-start rounded-2xl p-6 text-left transition-all shadow-sm border border-black/5",
      color
    )}
  >
    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
      <Icon className="h-6 w-6 text-white" />
    </div>
    <h3 className="text-xl font-bold text-white">{title}</h3>
    <p className="mt-2 text-sm text-white/80">{description}</p>
  </motion.button>
);

const WebView = ({ url, onBack }: { url: string; onBack: () => void }) => {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (loading) {
      const interval = setInterval(() => {
        setProgress(prev => (prev >= 90 ? 90 : prev + 10));
      }, 200);
      return () => clearInterval(interval);
    } else {
      setProgress(100);
      const timer = setTimeout(() => setProgress(0), 500);
      return () => clearTimeout(timer);
    }
  }, [loading]);

  return (
    <div className="fixed inset-0 z-40 flex flex-col bg-white">
      {/* App Bar */}
      <div className="flex h-16 items-center justify-between border-b bg-white px-4 shadow-sm">
        <div className="flex items-center gap-3">
          <button 
            onClick={onBack}
            className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-gray-100"
          >
            <ChevronLeft className="h-6 w-6 text-gray-700" />
          </button>
          <span className="font-semibold text-gray-800">
            {url.includes('b2b') ? 'B2B Portal' : 'Main Website'}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-2 hover:bg-gray-100 rounded-full">
            <RefreshCw className="h-5 w-5 text-gray-600" onClick={() => setLoading(true)} />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-full">
            <Menu className="h-5 w-5 text-gray-600" />
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      {progress > 0 && (
        <div className="h-1 w-full bg-gray-100">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            className="h-full bg-emerald-600"
          />
        </div>
      )}

      {/* WebView Content */}
      <div className="relative flex-1 overflow-hidden">
        <iframe
          src={url}
          className="h-full w-full border-none"
          onLoad={() => setLoading(false)}
          title="WebView Content"
          sandbox="allow-same-origin allow-scripts allow-forms allow-popups allow-modals"
        />
        
        {/* Fallback for iframe blocking */}
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-50 p-8 text-center pointer-events-none opacity-0 hover:opacity-100 transition-opacity">
          <Globe className="mb-4 h-12 w-12 text-gray-400" />
          <p className="text-gray-600">If the page doesn't load, it might be restricted by the provider.</p>
          <a 
            href={url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="mt-4 rounded-full bg-emerald-600 px-6 py-2 text-white pointer-events-auto"
          >
            Open in Browser
          </a>
        </div>
      </div>

      {/* Bottom Actions (Simulated Native Controls) */}
      <div className="flex h-14 items-center justify-around border-t bg-white px-4">
        <button className="flex flex-col items-center gap-1 text-gray-500 hover:text-emerald-600">
          <Upload className="h-5 w-5" />
          <span className="text-[10px] font-medium uppercase tracking-wider">Upload</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-gray-500 hover:text-emerald-600">
          <Download className="h-5 w-5" />
          <span className="text-[10px] font-medium uppercase tracking-wider">Download</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-gray-500 hover:text-emerald-600">
          <Shield className="h-5 w-5" />
          <span className="text-[10px] font-medium uppercase tracking-wider">Secure</span>
        </button>
      </div>
    </div>
  );
};

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [platform, setPlatform] = useState<Platform>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 selection:bg-emerald-100">
      <AnimatePresence>
        {showSplash && (
          <SplashScreen onComplete={() => setShowSplash(false)} />
        )}
      </AnimatePresence>

      {!showSplash && (
        <div className="mx-auto max-w-md bg-white min-h-screen shadow-xl">
          {/* Header */}
          <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-white/80 px-4 backdrop-blur-md">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-white">
                <Plane className="h-5 w-5" />
              </div>
              <span className="text-lg font-bold tracking-tight text-emerald-900">Al-Amin</span>
            </div>
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 hover:bg-gray-100 rounded-full"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </header>

          {/* Sidebar Menu */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                className="fixed inset-0 z-40 bg-white pt-16"
              >
                <div className="flex flex-col p-6 gap-4">
                  <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400">Navigation</h2>
                  <button 
                    onClick={() => { setPlatform('B2B'); setIsMenuOpen(false); }}
                    className="flex items-center gap-4 p-4 rounded-xl hover:bg-emerald-50 text-gray-700 hover:text-emerald-700"
                  >
                    <Briefcase className="h-6 w-6" />
                    <span className="text-lg font-medium">B2B Portal</span>
                  </button>
                  <button 
                    onClick={() => { setPlatform('B2C'); setIsMenuOpen(false); }}
                    className="flex items-center gap-4 p-4 rounded-xl hover:bg-emerald-50 text-gray-700 hover:text-emerald-700"
                  >
                    <Globe className="h-6 w-6" />
                    <span className="text-lg font-medium">Main Website (B2C)</span>
                  </button>
                  <div className="mt-8 border-t pt-8">
                    <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400">Support</h2>
                    <button className="flex items-center gap-4 p-4 text-gray-600">
                      <User className="h-5 w-5" />
                      <span>Contact Support</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Main Content */}
          <main className="p-6">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900">Welcome back,</h2>
              <p className="text-gray-500">Choose your platform to continue.</p>
            </div>

            <div className="space-y-4">
              <PortalCard
                title="B2B Portal"
                description="Dedicated portal for travel agents and corporate partners. Manage bookings and invoices."
                icon={Briefcase}
                onClick={() => setPlatform('B2B')}
                color="bg-emerald-600"
              />
              <PortalCard
                title="Main Website (B2C)"
                description="Explore tour packages, flight tickets, and visa services for individual travelers."
                icon={Globe}
                onClick={() => setPlatform('B2C')}
                color="bg-indigo-600"
              />
            </div>

            {/* Quick Stats / Info */}
            <div className="mt-12 grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-gray-50 p-4 border border-gray-100">
                <span className="text-xs font-bold uppercase tracking-wider text-gray-400">Secure</span>
                <p className="mt-1 text-sm font-medium text-gray-700">SSL Encrypted</p>
              </div>
              <div className="rounded-2xl bg-gray-50 p-4 border border-gray-100">
                <span className="text-xs font-bold uppercase tracking-wider text-gray-400">Support</span>
                <p className="mt-1 text-sm font-medium text-gray-700">24/7 Assistance</p>
              </div>
            </div>

            <div className="mt-8 rounded-3xl bg-emerald-50 p-6">
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  <Shield className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold text-emerald-900">Verified Service</h4>
                  <p className="text-xs text-emerald-700">Al-Amin Tour & Travels is a registered agency.</p>
                </div>
              </div>
            </div>
          </main>

          {/* Footer */}
          <footer className="p-8 text-center text-xs text-gray-400">
            <p>© 2026 Al-Amin Tour & Travels. All rights reserved.</p>
            <p className="mt-1">Version 1.0.0 (PWA)</p>
          </footer>
        </div>
      )}

      {/* WebView Overlay */}
      <AnimatePresence>
        {platform && (
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-50"
          >
            <WebView 
              url={platform === 'B2B' ? B2B_URL : B2C_URL} 
              onBack={() => setPlatform(null)} 
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
