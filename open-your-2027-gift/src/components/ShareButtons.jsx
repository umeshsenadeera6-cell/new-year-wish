import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Copy, MessageCircle, Share2 } from 'lucide-react';

function getCurrentUrl() {
  if (typeof window !== 'undefined' && window.location?.href) {
    return window.location.href;
  }
  return '';
}

async function copyTextToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy method
    }
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export default function ShareButtons() {
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState('');
  const toastTimerRef = useRef(null);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const showToast = (message) => {
    setToast(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(''), 2800);
  };

  const handleCopyLink = async () => {
    const url = getCurrentUrl();
    const ok = await copyTextToClipboard(url);
    if (ok) {
      setCopied(true);
      showToast('Gift link copied to clipboard!');
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2600);
    } else {
      showToast('Please copy the URL from your browser bar.');
    }
  };

  const handleShareGift = async () => {
    const url = getCurrentUrl();
    const shareData = {
      title: 'OPEN YOUR 2027 GIFT — Happy New Year 2027',
      text: 'Hey! I have a little New Year surprise for you! 🎁✨ Open your 2027 gift here:',
      url,
    };

    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share(shareData);
        showToast('Thank you for sharing the joy!');
        return;
      } catch (err) {
        // Ignore user cancelling the native share sheet
        if (err && err.name === 'AbortError') return;
      }
    }

    // Fallback to clipboard copy
    await handleCopyLink();
  };

  const handleWhatsAppShare = () => {
    const url = getCurrentUrl();
    const message = `Hey! I have a little New Year surprise for you! 🎁✨ Open your 2027 gift here: ${url}`;
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="relative flex w-full flex-col items-center">
      <div className="flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
        <motion.button
          type="button"
          onClick={handleShareGift}
          whileHover={{ y: -2, scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          className="btn-gold-outline flex min-h-[48px] cursor-pointer items-center justify-center gap-2.5 rounded-full px-5 py-3 text-[11px] font-semibold tracking-[0.16em] uppercase sm:text-xs"
        >
          <Share2 className="h-4 w-4 shrink-0 text-[#f3d274]" aria-hidden="true" />
          <span>Share This Gift</span>
        </motion.button>

        <motion.button
          type="button"
          onClick={handleWhatsAppShare}
          whileHover={{ y: -2, scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          className="btn-gold-outline flex min-h-[48px] cursor-pointer items-center justify-center gap-2.5 rounded-full px-5 py-3 text-[11px] font-semibold tracking-[0.16em] uppercase sm:text-xs"
        >
          <MessageCircle className="h-4 w-4 shrink-0 text-[#e7ca74]" aria-hidden="true" />
          <span>Share on WhatsApp</span>
        </motion.button>

        <motion.button
          type="button"
          onClick={handleCopyLink}
          whileHover={{ y: -2, scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          className="btn-gold-outline flex min-h-[48px] cursor-pointer items-center justify-center gap-2.5 rounded-full px-5 py-3 text-[11px] font-semibold tracking-[0.16em] uppercase sm:text-xs"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4 shrink-0 text-[#f8df89]" aria-hidden="true" />
              <span className="text-[#fff3c4]">Link Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4 shrink-0 text-[#f3d274]" aria-hidden="true" />
              <span>Copy Link</span>
            </>
          )}
        </motion.button>
      </div>

      {/* Accessible toast feedback */}
      <div aria-live="polite" className="mt-3 min-h-[24px]">
        <AnimatePresence mode="wait">
          {toast && (
            <motion.p
              key={toast}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="rounded-full border border-[#e8c260]/35 bg-[#120e09]/90 px-4 py-1 text-[11px] font-medium tracking-[0.1em] text-[#f8e6b4] shadow-lg"
            >
              {toast}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
