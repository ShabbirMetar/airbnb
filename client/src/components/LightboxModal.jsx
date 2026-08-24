import { useEffect, useRef, useState } from "react";

const CloseIcon = () => <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 6 12 12M18 6 6 18" /></svg>;
const ShareIcon = () => <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 16V3m0 0L7 8m5-5 5 5M5 13v6h14v-6" /></svg>;

export default function LightboxModal({ photos, selectedIndex, onClose, onChange, returnFocusRef }) {
  const [direction, setDirection] = useState(1);
  const modalRef = useRef(null);
  const closeRef = useRef(null);
  const photo = photos[selectedIndex];
  const move = (step) => { setDirection(step); onChange((selectedIndex + step + photos.length) % photos.length); };
  useEffect(() => {
    const onKeyDown = (event) => { if (event.key === "Escape") onClose(); if (event.key === "ArrowLeft") move(-1); if (event.key === "ArrowRight") move(1); };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });
  useEffect(() => {
    const trapFocus = (event) => {
      if (event.key !== "Tab") return;
      const controls = modalRef.current?.querySelectorAll('button:not([disabled]), [tabindex]:not([tabindex="-1"])');
      if (!controls?.length) return;
      const first = controls[0]; const last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    closeRef.current?.focus();
    window.addEventListener("keydown", trapFocus);
    return () => { window.removeEventListener("keydown", trapFocus); returnFocusRef?.current?.focus(); };
  }, [returnFocusRef]);
  if (!photo) return null;
  return <div ref={modalRef} className="fixed inset-0 z-[60] flex flex-col bg-black/95 text-white animate-[fadeIn_180ms_ease-out]" role="dialog" aria-modal="true" aria-label="Photo lightbox">
    <header className="flex h-20 shrink-0 items-center justify-between px-6"><div className="flex items-center gap-5"><button ref={closeRef} onClick={onClose} className="rounded-full bg-white p-3 text-airbnb-black transition hover:scale-105" aria-label="Close photo"><CloseIcon /></button><div><p className="text-sm font-semibold">{photo.caption}</p><p className="mt-0.5 text-sm text-white/70" aria-live="polite">{selectedIndex + 1} of {photos.length}</p></div></div><div className="flex gap-2"><button className="rounded-full p-3 transition hover:bg-white/15" aria-label="Share photo"><ShareIcon /></button><button className="rounded-full p-3 text-xl transition hover:bg-white/15" aria-label="Save photo">♡</button></div></header>
    <div className="relative flex min-h-0 flex-1 items-center justify-center px-16 pb-8"><button onClick={() => move(-1)} className="absolute left-5 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white p-3 text-3xl leading-none text-airbnb-black shadow-lg transition hover:scale-105" aria-label="Previous photo">‹</button><img key={`${photo.id}-${direction}`} className={`max-h-full max-w-full rounded-sm object-contain shadow-2xl ${direction > 0 ? "animate-[photoInRight_240ms_ease-out]" : "animate-[photoInLeft_240ms_ease-out]"}`} src={photo.url} alt={photo.alt || photo.caption} /><button onClick={() => move(1)} className="absolute right-5 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white p-3 text-3xl leading-none text-airbnb-black shadow-lg transition hover:scale-105" aria-label="Next photo">›</button></div>
  </div>;
}
