import { useState } from 'react';
import { Download, Smartphone, WifiOff, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export function PWAInstallButton({ compact = false }: { compact?: boolean }) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) return null;

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className={`inline-flex items-center gap-1.5 border border-[#0D4023] text-[#0D4023] hover:bg-[#0D4023] hover:text-white transition-colors rounded-md font-medium whitespace-nowrap cursor-pointer ${
          compact ? 'px-2.5 py-1.5 text-[11px]' : 'px-3.5 py-2 text-xs'
        }`}
      >
        <Download className="w-3.5 h-3.5 shrink-0" />
        <span>Install App</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className={`inline-flex items-center gap-1.5 border border-[#0D4023] text-[#0D4023] hover:bg-[#ECF1EB] transition-colors rounded-md font-medium whitespace-nowrap cursor-pointer ${
            compact ? 'px-2.5 py-1.5 text-[11px]' : 'px-3.5 py-2 text-xs'
          }`}
        >
          <Smartphone className="w-3.5 h-3.5 shrink-0" />
          <span>Install App</span>
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-sm rounded-xl bg-white border border-[#D6E0D5] p-6 shadow-xl text-[#0D2B1B]">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-serif text-xl font-semibold text-[#0D4023]">
                  ফোনে অ্যাপ হিসেবে ইনস্টল করুন
                </h3>
                <button
                  type="button"
                  aria-label="Close install guide"
                  onClick={() => setShowIOSGuide(false)}
                  className="p-1 text-[#495E51] hover:text-[#0D2B1B] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="mt-3 text-sm text-[#2C4235] leading-relaxed">
                ১. Safari ব্রাউজারের নিচের <strong>Share</strong> বাটনে ট্যাপ করুন।
                <br />
                ২. স্ক্রল করে <strong>Add to Home Screen</strong> নির্বাচন করুন।
                <br />
                ৩. উপরে ডানে <strong>Add</strong> চাপুন — সাথে সাথে অ্যাপ আইকন চলে আসবে।
              </p>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-5 w-full rounded-md bg-[#0D4023] py-2.5 text-xs font-semibold text-white hover:bg-[#082B17] cursor-pointer"
              >
                বুঝেছি
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div className="fixed bottom-4 left-4 z-50 inline-flex items-center gap-2 rounded-lg bg-[#0D4023] border border-[#D4AF37]/60 px-3.5 py-2 text-xs font-medium text-white shadow-lg">
      <WifiOff className="w-3.5 h-3.5 text-[#F3E6C3]" />
      <span>অফলাইন মোড — ক্যাশ করা ডেটা দেখানো হচ্ছে</span>
    </div>
  );
}
