"use client";

import React, { useState, useEffect } from "react";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const consent = localStorage.getItem("tumu_cookie_consent");
      if (!consent) {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  const acceptAll = () => {
    try {
      localStorage.setItem("tumu_cookie_consent", "accepted");
    } catch {}
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 sm:left-6 sm:right-auto sm:max-w-md z-[90] bg-[#162B3A] text-white p-5 rounded-2xl shadow-2xl border border-white/10">
      <p className="text-xs font-black uppercase tracking-wider text-[#FF758F] mb-1">
        COOKIE POLICY
      </p>
      <p className="text-sm font-bold text-white mb-1">
        Your privacy matters.
      </p>
      <p className="text-xs text-white/80 leading-relaxed mb-4">
        We use cookies to enhance your browsing experience, analyse website traffic and personalise content. You can manage your preferences at any time.
      </p>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={acceptAll}
          className="px-4 py-2 rounded-full bg-[#DB3E59] hover:bg-[#D81F51] text-white text-xs font-black uppercase tracking-wider transition-colors cursor-pointer"
        >
          Accept All Cookies
        </button>
      </div>
    </div>
  );
}

