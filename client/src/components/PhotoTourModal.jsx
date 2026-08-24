import { useEffect, useMemo, useRef, useState } from "react";
import LightboxModal from "./LightboxModal";

const sections = [
  ["Living room 1", "Sofa · Air conditioning · Ceiling fan · TV", ["Living room 1"]],
  ["Living room 2", "Sofa · Fireplace · TV", ["Living room 2", "Living room seating", "Living room fireplace"]],
  ["Full kitchen", "Refrigerator · Coffee maker · Dishwasher", ["Full kitchen", "Kitchen island", "Kitchen dining nook"]],
  ["Bedroom", "King bed · Blackout shades · Air conditioning", ["Main bedroom", "Main bedroom window", "Second bedroom", "Third bedroom", "Bunk room", "Bedroom detail"]],
  ["Pool", "Private pool · Sun loungers · Hot tub", ["Pool", "Hot tub"]]
];

const Close = () => <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 6 12 12M18 6 6 18" /></svg>;

export default function PhotoTourModal({ listing, onClose, returnFocusRef }) {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const modalRef = useRef(null);
  const closeRef = useRef(null);
  const photoOpenerRef = useRef(null);
  const categorized = useMemo(() => {
    const used = new Set();
    const named = sections.map(([title, tags, captions]) => ({ title, tags, photos: listing.photos.filter((photo) => captions.includes(photo.caption) && (used.add(photo.id) || true)) }));
    named.push({ title: "Additional photos", tags: "Outdoor spaces · Details · Around the home", photos: listing.photos.filter((photo) => !used.has(photo.id)) });
    return named.filter((section) => section.photos.length);
  }, [listing.photos]);
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const trapFocus = (event) => {
      if (event.key !== "Tab") return;
      if (modalRef.current?.querySelector('[role="dialog"][aria-label="Photo lightbox"]')) return;
      const controls = modalRef.current?.querySelectorAll('button:not([disabled]), a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
      if (!controls?.length) return;
      const first = controls[0]; const last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    window.addEventListener("keydown", trapFocus);
    return () => { document.body.style.overflow = previousOverflow; window.removeEventListener("keydown", trapFocus); returnFocusRef?.current?.focus(); };
  }, [returnFocusRef]);
  useEffect(() => {
    const closeOnEscape = (event) => { if (event.key === "Escape" && selectedIndex === null) onClose(); };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [onClose, selectedIndex]);
  return <div ref={modalRef} className="fixed inset-0 z-50 overflow-y-auto bg-white text-airbnb-black animate-[fadeIn_180ms_ease-out]" role="dialog" aria-modal="true" aria-label="Photo tour"><header className="sticky top-0 z-10 flex h-20 items-center justify-between border-b border-airbnb-border bg-white px-6"><button ref={closeRef} onClick={onClose} className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-semibold hover:bg-airbnb-light" aria-label="Close photo tour"><Close /> Close</button><h1 className="absolute left-1/2 -translate-x-1/2 font-semibold">Photo tour</h1><div className="flex gap-2"><button className="rounded-full p-3 hover:bg-airbnb-light" aria-label="Share photo tour">↗</button><button className="rounded-full p-3 text-xl hover:bg-airbnb-light" aria-label="Save listing">♡</button></div></header><main className="mx-auto max-w-[960px] px-6 pb-20 pt-10">{categorized.map((section) => <section className="mb-14" key={section.title}><h2 className="text-[26px] font-semibold">{section.title}</h2><p className="mt-2 text-sm text-airbnb-gray">{section.tags}</p><div className="mt-6 grid grid-cols-2 gap-3">{section.photos.map((photo, index) => <button onClick={(event) => { photoOpenerRef.current = event.currentTarget; setSelectedIndex(listing.photos.findIndex((item) => item.id === photo.id)); }} className={`group relative overflow-hidden rounded-xl text-left ${index === 0 && section.photos.length > 1 ? "col-span-2" : ""}`} key={photo.id} aria-label={`Open ${photo.caption} in lightbox`}><img className={`w-full object-cover transition duration-300 group-hover:scale-[1.025] ${index === 0 && section.photos.length > 1 ? "h-[430px]" : "h-[270px]"}`} src={photo.url} alt={photo.alt || photo.caption} /><span className="absolute bottom-3 left-3 rounded-md bg-white/90 px-2.5 py-1 text-xs font-medium opacity-0 transition group-hover:opacity-100">{photo.caption}</span></button>)}</div></section>)}</main>{selectedIndex !== null && <LightboxModal photos={listing.photos} selectedIndex={selectedIndex} returnFocusRef={photoOpenerRef} onClose={() => setSelectedIndex(null)} onChange={setSelectedIndex} />}</div>;
}
