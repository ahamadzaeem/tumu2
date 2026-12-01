"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PillButton from "@/components/PillButton";
import { fetchLocations, StoreLocation, DEFAULT_LOCATIONS } from "@/lib/supabase";
import { getSiteContent } from "@/lib/cms";
import {
  MapPin,
  Clock,
  Phone,
  Navigation,
  ExternalLink,
  Sparkles,
  Store,
  Compass,
  CheckCircle2,
  Snowflake,
  Flame,
  ShoppingBag
} from "lucide-react";

export default function LocationsClient() {
  const [locations, setLocations] = useState<StoreLocation[]>([]);
  const [selectedCountry, setSelectedCountry] = useState<string>("");
  const [activeLocationId, setActiveLocationId] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [content, setContent] = useState(getSiteContent());

  useEffect(() => {
    fetch("/api/cms")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.content) setContent(data.content);
      })
      .catch(() => {});
  }, []);

  const lp = (content as any)?.locationsPage || {};

  useEffect(() => {
    let isMounted = true;
    async function load() {
      try {
        const data = await fetchLocations();
        if (isMounted) {
          const valid = (data || []).filter((l) => !DEFAULT_LOCATIONS.some((d) => d.id === l.id));
          setLocations(valid);
          if (valid.length > 0) {
            setSelectedCountry(valid[0].country || "UAE");
            setActiveLocationId(valid[0].id);
          }
        }
      } catch (err) {
        console.error("Error loading locations:", err);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }
    load();
    return () => {
      isMounted = false;
    };
  }, []);

  const countries = Array.from(
    new Set(locations.map((l) => l.country || "UAE"))
  );

  const filteredLocations = locations.filter(
    (l) => (l.country || "UAE") === selectedCountry
  );

  const handleCountryChange = (country: string) => {
    setSelectedCountry(country);
    const firstInCountry = locations.find((l) => (l.country || "UAE") === country);
    if (firstInCountry) {
      setActiveLocationId(firstInCountry.id);
    }
  };

  const activeLocation =
    filteredLocations.find((l) => l.id === activeLocationId) ||
    filteredLocations[0] ||
    locations[0];

  const scrollToLocator = () => {
    const el = document.getElementById("store-locator-section");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <main className="min-h-screen bg-[#FAF4E7] flex flex-col selection:bg-[#DB3E59] selection:text-white overflow-x-hidden font-sans">
      {/* Navigation Header */}
      <Header />

      {/* ─── SECTION 1: HERO (COME FIND US IN PERSON) ─── */}
      <section className="relative w-full min-h-[660px] sm:min-h-[740px] lg:min-h-[820px] bg-[#FAF4E7] overflow-hidden flex items-center pt-24 sm:pt-28 lg:pt-32 border-b border-[#162B3A]/5">
        <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-16 xl:px-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center z-10 relative">
          
          {/* Left Text Overlay */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-6 flex flex-col items-start"
          >
            <div className="flex items-center gap-2 mb-3">
              <span className="font-black text-xs sm:text-sm uppercase tracking-[0.25em] text-[#DB3E59]">
                {lp.eyebrow || "STORE LOCATOR"}
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-[72px] font-black uppercase tracking-tight leading-[0.92] mb-5">
              <span className="block text-[#162B3A]">{lp.headingLine1 || "VISIT OUR"}</span>
              <span className="block text-[#DB3E59]">
                {lp.headingLine2 || "STORES"}
              </span>
            </h1>

            <div className="w-12 h-1 bg-[#DB3E59] mb-6" />

            <p className="text-[#162B3A]/85 font-semibold text-base sm:text-lg lg:text-[19px] leading-relaxed max-w-[480px] mb-8">
              {lp.description || "Your TUMU moment starts here. Find your nearest store"}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <PillButton variant="pink" showArrow onClick={scrollToLocator}>
                Find Nearest Outlet
              </PillButton>
              <Link href="/franchise#form">
                <PillButton variant="outline" showArrow>
                  Franchise In Your City
                </PillButton>
              </Link>
            </div>
          </motion.div>

          {/* Right Column: Cutout Kiosk Outlet with Lady + Brand Teal Capsule Backdrop */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, x: 30 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
            className="lg:col-span-6 relative flex items-center justify-center"
          >
            {/* Solid Brand Teal Finger/Capsule Shape Behind Outlet */}
            <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-[460px] sm:w-[620px] lg:w-[760px] h-[170px] sm:h-[220px] lg:h-[260px] bg-[#28B4AB] rounded-full rotate-[24deg] pointer-events-none z-0" />

            <div className="relative z-10 w-full aspect-[772/650] max-w-[620px]">
              <Image
                src="/images/tumu/formats/kiosk_hero_cutout.png"
                alt="TUMU Japanese Dessert Shop Storefront"
                fill
                className="object-contain object-center drop-shadow-[0_24px_40px_rgba(0,0,0,0.18)]"
                priority
              />
            </div>
          </motion.div>

        </div>
      </section>

      {/* ─── SECTION 2: INTERACTIVE STORE LOCATOR & GOOGLE MAPS ─── */}
      <section id="store-locator-section" className="relative w-full py-14 sm:py-20 bg-[#FAF4E7] border-b border-[#162B3A]/5">
        <div className="w-full max-w-[1280px] mx-auto px-6 sm:px-12 lg:px-16">
          
          {/* Header & Country Selector (PappaRoti-inspired clean layout) */}
          <div className="mb-8 sm:mb-10">
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-black text-[#162B3A] tracking-tight mb-5">
              Find a TUMU near you.
            </h2>

            {/* Country Selector Tabs with Bottom Divider */}
            <div className="flex flex-wrap items-center gap-6 border-b border-[#162B3A]/20 pb-3">
              {countries.map((country) => {
                const isActiveCountry = country === selectedCountry;
                const count = locations.filter((l) => (l.country || "UAE") === country).length;
                return (
                  <button
                    key={country}
                    type="button"
                    onClick={() => handleCountryChange(country)}
                    className={`relative pb-1 text-base sm:text-lg font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                      isActiveCountry
                        ? "text-[#DB3E59]"
                        : "text-[#162B3A]/60 hover:text-[#162B3A]"
                    }`}
                  >
                    <span>{country}</span>
                    <span className="ml-1.5 text-xs font-semibold opacity-70">({count})</span>
                    {isActiveCountry && (
                      <motion.div
                        layoutId="countryUnderline"
                        className="absolute left-0 right-0 -bottom-[13px] h-[3px] bg-[#DB3E59] rounded-full"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Two Column Layout: Scrollable Outlet List (Left) & Google Maps View (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            
            {/* Left Column: Clean Scrollable Outlet List */}
            <div className="lg:col-span-5">
              <div className="max-h-[420px] sm:max-h-[460px] overflow-y-auto pr-3 space-y-1.5">
                {filteredLocations.length === 0 ? (
                  <div className="p-8 text-center bg-white/70 rounded-2xl border border-[#162B3A]/10 text-[#162B3A]/70 font-semibold">
                    <Store className="w-8 h-8 text-[#DB3E59] mx-auto mb-2 opacity-60" />
                    <p className="text-sm font-bold text-[#162B3A]">No outlets available in {selectedCountry}</p>
                  </div>
                ) : (
                  filteredLocations.map((loc) => {
                    const isSelected = activeLocation?.id === loc.id;
                    return (
                      <button
                        key={loc.id}
                        type="button"
                        onClick={() => setActiveLocationId(loc.id)}
                        className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-200 flex items-start justify-between gap-3 cursor-pointer ${
                          isSelected
                            ? "bg-[#162B3A] text-white shadow-md"
                            : "bg-transparent text-[#162B3A]/80 hover:bg-white/80 hover:text-[#162B3A]"
                        }`}
                      >
                        <div className="min-w-0">
                          <span className={`block text-base sm:text-lg font-bold tracking-tight truncate ${isSelected ? "text-white" : "text-[#162B3A]"}`}>
                            {loc.name}
                          </span>
                          <p className={`text-xs mt-0.5 truncate ${isSelected ? "text-white/75" : "text-[#162B3A]/60"}`}>
                            {loc.city} &bull; {loc.address}
                          </p>
                        </div>
                        <MapPin className={`w-4 h-4 shrink-0 mt-1 ${isSelected ? "text-[#FF758F]" : "text-[#DB3E59]/70"}`} />
                      </button>
                    );
                  })
                )}
              </div>

              {/* Selected Outlet Quick Details */}
              {activeLocation && (
                <div className="mt-5 p-5 rounded-2xl bg-white border border-[#162B3A]/10 shadow-sm">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-black uppercase tracking-wider text-[#DB3E59]">
                      {activeLocation.city} &bull; {activeLocation.country || selectedCountry}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-600">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      Open Today
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm font-medium text-[#162B3A]/80 leading-relaxed mb-3">
                    {activeLocation.address}
                  </p>
                  <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[#162B3A]/70">
                    {(activeLocation.hours || activeLocation.opening_hours) && (
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#DB3E59]" />
                        {activeLocation.hours || activeLocation.opening_hours}
                      </span>
                    )}
                    {activeLocation.phone && (
                      <a href={`tel:${activeLocation.phone}`} className="inline-flex items-center gap-1.5 hover:text-[#DB3E59]">
                        <Phone className="w-3.5 h-3.5 text-[#DB3E59]" />
                        {activeLocation.phone}
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Google Maps Interactive View */}
            <div className="lg:col-span-7 sticky top-28">
              <div className="bg-white rounded-3xl sm:rounded-[36px] p-4 sm:p-6 border border-black/5 shadow-2xl overflow-hidden flex flex-col">
                
                {/* Active Store Bar */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-4 border-b border-[#162B3A]/10">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="w-2 h-2 rounded-full bg-emerald-500" />
                      <span className="text-[11px] font-black uppercase tracking-wider text-[#DB3E59]">
                        Selected Destination
                      </span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-black text-[#162B3A] uppercase tracking-tight">
                      {activeLocation?.name || "TUMU Japanese Dessert Shop"}
                    </h3>
                    <p className="text-xs sm:text-sm font-medium text-[#162B3A]/70">
                      {activeLocation?.address}
                    </p>
                  </div>

                  <a
                    href={activeLocation?.google_maps_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#DB3E59] text-white hover:bg-[#D81F51] text-xs font-black uppercase tracking-wider shadow-md hover:shadow-lg transition-all self-start sm:self-center shrink-0 cursor-pointer"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                {/* Embedded Map Frame */}
                <div className="relative w-full h-[380px] sm:h-[460px] lg:h-[500px] rounded-2xl sm:rounded-3xl overflow-hidden border border-black/5 bg-[#EFECE6]">
                  {activeLocation ? (
                    <iframe
                      title={`Google Maps - ${activeLocation.name}`}
                      src={
                        activeLocation.map_embed_url ||
                        `https://maps.google.com/maps?q=${encodeURIComponent(
                          activeLocation.name + " " + activeLocation.address
                        )}&t=&z=15&ie=UTF8&iwloc=&output=embed`
                      }
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="w-full h-full"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[#162B3A]/50 font-bold text-sm">
                      Select a store to view map
                    </div>
                  )}

                  {/* Floating GPS Directions Overlay */}
                  <div className="absolute bottom-4 left-4 right-4 sm:left-auto sm:right-4 sm:max-w-xs p-4 rounded-2xl bg-white/95 backdrop-blur-md border border-white/60 shadow-xl flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-[#DB3E59]/10 text-[#DB3E59] flex items-center justify-center shrink-0">
                        <Compass className="w-5 h-5 animate-spin-slow" />
                      </div>
                      <div>
                        <span className="block text-[11px] font-black uppercase tracking-wider text-[#162B3A]">
                          Turn-By-Turn
                        </span>
                        <span className="text-[11px] font-medium text-[#162B3A]/60">
                          Live mobile GPS available
                        </span>
                      </div>
                    </div>
                    <a
                      href={activeLocation?.google_maps_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-xl bg-[#162B3A] text-white hover:bg-[#DB3E59] transition-colors"
                      title="Navigate now"
                    >
                      <Navigation className="w-4 h-4 fill-current" />
                    </a>
                  </div>
                </div>

                {/* Bottom Quick Info */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-4 mt-2">
                  <div className="p-3 rounded-2xl bg-[#FAF4E7] border border-black/5">
                    <span className="block text-[10px] font-black uppercase tracking-wider text-[#162B3A]/50 mb-0.5">
                      Service
                    </span>
                    <span className="text-xs font-bold text-[#162B3A]">
                      Dine-in &amp; Takeaway
                    </span>
                  </div>
                  <div className="p-3 rounded-2xl bg-[#FAF4E7] border border-black/5">
                    <span className="block text-[10px] font-black uppercase tracking-wider text-[#162B3A]/50 mb-0.5">
                      Preparation
                    </span>
                    <span className="text-xs font-bold text-[#DB3E59]">
                      Freshly Piped
                    </span>
                  </div>
                  <div className="col-span-2 sm:col-span-1 p-3 rounded-2xl bg-[#FAF4E7] border border-black/5">
                    <span className="block text-[10px] font-black uppercase tracking-wider text-[#162B3A]/50 mb-0.5">
                      Format
                    </span>
                    <span className="text-xs font-bold text-[#162B3A]">
                      Boutique &amp; Kiosk
                    </span>
                  </div>
                </div>

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ─── SECTION 3: THE IN-STORE EXPERIENCE ─── */}
      <section className="relative w-full py-20 sm:py-28 bg-[#FAF4E7] border-b border-[#162B3A]/5">
        <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-16 xl:px-20">
          
          <div className="flex flex-col items-start mb-12 sm:mb-16">
            <span className="font-black text-xs sm:text-sm uppercase tracking-[0.25em] text-[#DB3E59] mb-3">
              WHAT TO EXPECT
            </span>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-[#162B3A]">
              THE TUMU IN STORE <span className="text-[#DB3E59]">EXPERIENCE</span>
            </h2>
            <div className="w-12 h-1 bg-[#DB3E59] mt-4 mb-4" />
            <p className="text-[#162B3A]/80 font-semibold text-base sm:text-lg max-w-2xl">
              From the irresistible aroma of freshly baked TUMU to the magic of chilled cream piped right before your eyes, every moment is a treat for the senses.
            </p>
          </div>

          {/* 3 Value Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            
            <div className="p-8 sm:p-10 rounded-3xl bg-white border border-black/5 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col items-start">
              <div className="w-14 h-14 rounded-2xl bg-[#DB3E59]/10 text-[#DB3E59] flex items-center justify-center mb-6">
                <Flame className="w-7 h-7" />
              </div>
              <span className="text-xs font-black uppercase tracking-[0.2em] text-[#DB3E59] mb-2">
                CRISP ON THE OUTSIDE
              </span>
              <h3 className="text-2xl font-black text-[#162B3A] uppercase tracking-tight mb-3">
                BAKED FRESH DAILY
              </h3>
              <p className="text-sm font-medium text-[#162B3A]/70 leading-relaxed">
                TUMU is freshly baked in small batches throughout the day in our open view ovens for that signature caramelized crunch at its very best.
              </p>
            </div>

            <div className="p-8 sm:p-10 rounded-3xl bg-white border border-black/5 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col items-start">
              <div className="w-14 h-14 rounded-2xl bg-[#79D2D9]/20 text-[#162B3A] flex items-center justify-center mb-6">
                <Snowflake className="w-7 h-7" />
              </div>
              <span className="text-xs font-black uppercase tracking-[0.2em] text-[#162B3A] mb-2">
                COLD &amp; VELVETY
              </span>
              <h3 className="text-2xl font-black text-[#162B3A] uppercase tracking-tight mb-3">
                PIPED TO ORDER
              </h3>
              <p className="text-sm font-medium text-[#162B3A]/70 leading-relaxed">
                TUMU is never pre filled. Every piece is filled fresh to order right in front of you for the perfect crunch outside and a creamy cold delight inside.
              </p>
            </div>

            <div className="p-8 sm:p-10 rounded-3xl bg-white border border-black/5 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col items-start">
              <div className="w-14 h-14 rounded-2xl bg-[#162B3A]/10 text-[#162B3A] flex items-center justify-center mb-6">
                <ShoppingBag className="w-7 h-7" />
              </div>
              <span className="text-xs font-black uppercase tracking-[0.2em] text-[#DB3E59] mb-2">
                DESSERT ON THE GO
              </span>
              <h3 className="text-2xl font-black text-[#162B3A] uppercase tracking-tight mb-3">
                SWEET. SIMPLE. MADE TO MOVE WITH YOU
              </h3>
              <p className="text-sm font-medium text-[#162B3A]/70 leading-relaxed">
                TUMU’s custom designed packaging makes every bite mess free and easy to enjoy on the go
              </p>
            </div>

          </div>

          {/* Store Gallery Visuals */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
            <div className="relative aspect-[16/10] rounded-3xl sm:rounded-[32px] overflow-hidden shadow-lg border border-black/10 group">
              <Image
                src="/images/tumu/formats/kiosk_elevation.jpg"
                alt="TUMU Mall Kiosk Elevation Dubai"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <span className="text-xs font-black uppercase tracking-wider text-[#FF758F] mb-1 block">
                  Store Concept
                </span>
                <h4 className="text-xl font-black text-white uppercase tracking-tight">
                  High-Impact Mall Kiosks
                </h4>
              </div>
            </div>

            <div className="relative aspect-[16/10] rounded-3xl sm:rounded-[32px] overflow-hidden shadow-lg border border-black/10 group">
              <Image
                src="/images/tumu/formats/outlet_counter.jpg"
                alt="TUMU Boutique Barista Counter Dubai"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <span className="text-xs font-black uppercase tracking-wider text-[#FF758F] mb-1 block">
                  Aesthetic Design
                </span>
                <h4 className="text-xl font-black text-white uppercase tracking-tight">
                  Minimalist Japanese Architecture
                </h4>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ─── SECTION 4: CALL TO ACTION BANNER ─── */}
      <section className="relative w-full py-20 sm:py-24 bg-[#162B3A] text-white overflow-hidden">
        
        {/* Soft Background Glows */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#DB3E59]/25 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[#79D2D9]/20 rounded-full blur-3xl pointer-events-none" />

        <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-16 xl:px-20 relative z-10 text-center flex flex-col items-center">
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight leading-[0.95] mb-6 max-w-3xl">
            CAN&apos;T FIND A STORE IN YOUR CITY YET?
          </h2>

          <p className="text-white/80 font-medium text-base sm:text-lg max-w-xl mx-auto mb-10 leading-relaxed uppercase">
            BRING TUMU TO YOUR REGION OR MAKE YOUR CELEBRATIONS SWEETER WITH OUR CATERING EXPERIENCE
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/franchise#form">
              <PillButton variant="pink" showArrow>
                Franchise Opportunity
              </PillButton>
            </Link>
            <Link href="/catering">
              <PillButton variant="white" showArrow>
                Catering &amp; Events
              </PillButton>
            </Link>
            <Link href="/contact">
              <PillButton variant="outline" className="border-white text-white hover:bg-white hover:text-[#162B3A]" showArrow>
                Contact Team
              </PillButton>
            </Link>
          </div>

        </div>
      </section>

      {/* Footer */}
      <Footer />
    </main>
  );
}

