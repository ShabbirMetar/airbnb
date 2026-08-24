import { useEffect, useMemo, useRef, useState } from "react";
import PhotoTourModal from "./PhotoTourModal";
import { LocationSection, ReviewsSection } from "./ReviewsLocationSections";

const FALLBACK_LISTING = {
  title: "Desert retreat with saltwater pool and mountain views", location: { city: "Palm Springs", state: "California" }, guests: 8, bedrooms: 4, beds: 5, baths: 3.5, rating: 4.96, reviewCount: 128, pricing: { nightly: 5699, currency: "INR", cleaningFee: 1400, serviceFee: 830, taxes: 465 }, host: { name: "Maya", joined: "2017", avatar: "https://i.pravatar.cc/300?img=47", isSuperhost: true }, photos: [], highlights: [], amenities: [], reviews: [], houseRules: [], safety: []
};

const Icon = ({ children, className = "" }) => <svg className={`h-6 w-6 stroke-current ${className}`} fill="none" viewBox="0 0 24 24" strokeWidth="1.8">{children}</svg>;
const Star = () => <Icon className="h-4 w-4 fill-current"><path stroke="none" d="m12 2.7 2.85 5.78 6.38.93-4.62 4.5 1.09 6.36L12 17.28l-5.7 3 1.09-6.36-4.62-4.5 6.38-.93L12 2.7Z" /></Icon>;

function BookingCard({ pricing }) {
  const [guests, setGuests] = useState(2);
  const [dates, setDates] = useState({ checkIn: "2026-09-16", checkOut: "2026-09-21" });
  const nights = Math.max(1, Math.round((new Date(dates.checkOut) - new Date(dates.checkIn)) / 86400000) || 5);
  const currency = pricing.currency === "INR" ? "₹" : "$";
  const nightly = pricing.nightly;
  const stayTotal = nightly * nights;
  const total = stayTotal + pricing.cleaningFee + pricing.serviceFee + pricing.taxes;
  const format = (amount) => `${currency}${new Intl.NumberFormat("en-IN").format(amount)}`;

  return <aside className="sticky top-28 rounded-xl border border-airbnb-border bg-white p-6 shadow-card">
    <div className="mb-6 flex items-end justify-between"><div><span className="text-[22px] font-semibold">{format(stayTotal)}</span><span className="ml-1 text-base">for {nights} nights</span></div><div className="flex items-center gap-1 text-sm font-medium"><Star /> {pricing.rating || "4.96"} <span className="text-airbnb-gray">·</span> <a href="#reviews" className="underline">128 reviews</a></div></div>
    <div className="overflow-hidden rounded-lg border border-airbnb-black text-[10px] font-semibold uppercase tracking-wide">
      <div className="grid grid-cols-2 divide-x border-b border-airbnb-black"><label className="p-3">Check-in<input aria-label="Check-in" className="mt-1 block w-full bg-transparent text-sm font-normal normal-case outline-none" type="date" value={dates.checkIn} onChange={(e) => setDates({ ...dates, checkIn: e.target.value })} /></label><label className="p-3">Checkout<input aria-label="Checkout" className="mt-1 block w-full bg-transparent text-sm font-normal normal-case outline-none" type="date" value={dates.checkOut} onChange={(e) => setDates({ ...dates, checkOut: e.target.value })} /></label></div>
      <label className="block p-3">Guests<select aria-label="Guests" className="mt-1 block w-full appearance-none bg-transparent text-sm font-normal normal-case outline-none" value={guests} onChange={(e) => setGuests(Number(e.target.value))}>{[1, 2, 3, 4, 5, 6, 7, 8].map((value) => <option key={value} value={value}>{value} guest{value > 1 ? "s" : ""}</option>)}</select></label>
    </div>
    <button className="mt-4 w-full rounded-lg bg-airbnb-primary py-3.5 text-base font-semibold text-white transition hover:bg-airbnb-dark">Reserve</button>
    <p className="my-4 text-center text-sm">You won't be charged yet</p>
    <div className="space-y-3 text-sm"><div className="flex justify-between"><span className="underline">{format(nightly)} × {nights} nights</span><span>{format(stayTotal)}</span></div><div className="flex justify-between"><span className="underline">Cleaning fee</span><span>{format(pricing.cleaningFee)}</span></div><div className="flex justify-between"><span className="underline">Service fee</span><span>{format(pricing.serviceFee)}</span></div><div className="flex justify-between"><span className="underline">Taxes</span><span>{format(pricing.taxes)}</span></div><div className="flex justify-between border-t pt-4 text-base font-semibold"><span>Total</span><span>{format(total)}</span></div></div>
  </aside>;
}

export default function ListingPage() {
  const [listing, setListing] = useState(FALLBACK_LISTING);
  const [isPhotoTourOpen, setIsPhotoTourOpen] = useState(false);
  const photoTriggerRef = useRef(null);
  useEffect(() => { fetch("/api/listing").then((res) => res.ok ? res.json() : Promise.reject()).then((data) => setListing(data)).catch(() => {}); }, []);
  const photoUrl = (index) => listing.photos[index]?.url || `https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=90&sig=${index}`;
  const pricing = useMemo(() => ({ ...listing.pricing, currency: "INR", nightly: 5699, rating: listing.rating }), [listing]);
  const specs = `${listing.guests} guests · ${listing.bedrooms} bedrooms · ${listing.beds} beds · ${listing.baths} baths`;

  return <div className="min-h-screen bg-white text-airbnb-black">
    <header className="sticky top-0 z-20 border-b border-airbnb-border bg-white/95 backdrop-blur"><div className="mx-auto flex h-20 max-w-[1120px] items-center justify-between"><a className="text-[26px] font-bold tracking-tight text-airbnb-primary" href="#top">airbnb</a><nav className="flex h-full items-center gap-8 text-sm font-medium">{[["Photos", "photos"], ["Amenities", "amenities"], ["Reviews", "reviews"], ["Location", "location"]].map(([label, id]) => <a className="border-b-2 border-transparent py-7 hover:border-airbnb-black" href={`#${id}`} key={id}>{label}</a>)}</nav><button aria-label="Share listing" className="rounded-full p-3 hover:bg-airbnb-light"><Icon><path d="M12 16V4m0 0L7 9m5-5 5 5M5 14v5h14v-5" /></Icon></button></div></header>
    <main id="top" className="mx-auto max-w-[1120px] pb-16">
      <section className="pt-7"><div className="mb-6 flex items-center justify-between"><div><h1 className="text-[26px] font-semibold leading-8">{listing.title}</h1><div className="mt-2 flex gap-1 text-sm font-medium"><Star /> {listing.rating} <span>·</span> <a className="underline" href="#reviews">{listing.reviewCount} reviews</a><span>·</span><a className="underline" href="#location">{listing.location.city}, {listing.location.state}</a></div></div><button className="text-sm font-semibold underline">♡ Save</button></div>
        <div id="photos" className="relative grid h-[430px] grid-cols-4 grid-rows-2 gap-2 overflow-hidden rounded-xl"><button onClick={(event) => { photoTriggerRef.current = event.currentTarget; setIsPhotoTourOpen(true); }} className="col-span-2 row-span-2 overflow-hidden" aria-label="Open photo tour, main view"><img className="h-full w-full object-cover transition hover:brightness-90" src={photoUrl(0)} alt="Main view" /></button>{[1, 2, 3, 4].map((index) => <button onClick={(event) => { photoTriggerRef.current = event.currentTarget; setIsPhotoTourOpen(true); }} key={index} className="overflow-hidden" aria-label={`Open photo tour, photo ${index + 1}`}><img className="h-full w-full object-cover transition hover:brightness-90" src={photoUrl(index)} alt={listing.photos[index]?.caption || "Home view"} /></button>)}<button onClick={(event) => { photoTriggerRef.current = event.currentTarget; setIsPhotoTourOpen(true); }} className="absolute bottom-5 right-5 rounded-lg border border-airbnb-black bg-white px-4 py-2 text-sm font-semibold shadow-sm" aria-haspopup="dialog" aria-label="Show all 43 photos">▦ Show all photos</button></div>
      </section>
      <div className="mt-12 grid grid-cols-[minmax(0,1fr)_372px] gap-20"><article className="min-w-0"><section className="border-b border-airbnb-border pb-6"><div className="flex justify-between"><div><h2 className="text-[22px] font-semibold">Entire home hosted by {listing.host.name}</h2><p className="mt-1">{specs}</p></div><img className="h-14 w-14 rounded-full object-cover" src={listing.host.avatar} alt={listing.host.name} /></div></section>
        <section className="space-y-6 border-b border-airbnb-border py-8">{listing.highlights.map((highlight) => <div className="flex gap-4" key={highlight.title}><span className="text-xl">✦</span><div><h3 className="font-semibold">{highlight.title}</h3><p className="mt-1 text-sm text-airbnb-gray">{highlight.description}</p></div></div>)}</section>
        <section className="border-b border-airbnb-border py-8"><h2 className="mb-4 text-[22px] font-semibold">About this place</h2><p className="leading-6">{listing.description}</p><button className="mt-5 font-semibold underline">Show more ›</button></section>
        <section id="amenities" className="border-b border-airbnb-border py-8"><h2 className="mb-6 text-[22px] font-semibold">What this place offers</h2><div className="grid grid-cols-2 gap-x-8 gap-y-5">{listing.amenities.slice(0, 10).map((amenity) => <div className="flex items-center gap-4" key={amenity}><span>✓</span><span>{amenity}</span></div>)}</div><button className="mt-8 rounded-lg border border-airbnb-black px-6 py-3 font-semibold">Show all {listing.amenities.length} amenities</button></section>
        <ReviewsSection listing={listing} />
        <LocationSection listing={listing} />
      </article><BookingCard pricing={pricing} /></div>
    </main>
    {isPhotoTourOpen && <PhotoTourModal listing={listing} returnFocusRef={photoTriggerRef} onClose={() => setIsPhotoTourOpen(false)} />}
  </div>;
}
