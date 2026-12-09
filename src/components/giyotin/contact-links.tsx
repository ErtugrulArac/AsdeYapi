"use client";
import { useState } from "react";
import { FaWhatsapp, FaPhoneAlt } from "react-icons/fa";
import { CONTACT } from "@/lib/contact";
import ConversionLink from "./conversion-link";
import { GIYOTIN_WHATSAPP_URL } from "./data";
export { GIYOTIN_WHATSAPP_URL } from "./data";

export default function GiyotinContactLinks() {
  const [showTooltip, setShowTooltip] = useState(true);
  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end space-y-3 sm:bottom-6 sm:right-6">
      {showTooltip && (
        <div className="flex min-h-10 items-center gap-1 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-black shadow-lg sm:gap-2 sm:px-4 sm:py-2 sm:text-sm">
          <span className="sm:hidden">Bize ulaşın</span><span className="hidden sm:inline">Bize mesaj gönderin</span>
          <button type="button" onClick={() => setShowTooltip(false)} aria-label="Bize ulaşın mesajını kapat"
            className="ml-1 inline-flex size-8 items-center justify-center rounded-full text-xs text-gray-500 transition hover:bg-gray-100 hover:text-red-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 sm:ml-2">×</button>
        </div>
      )}
      <ConversionLink href={GIYOTIN_WHATSAPP_URL} conversion="giyotin-whatsapp-click" target="_blank" rel="noopener noreferrer"
        className="bg-green-500 hover:bg-green-600 text-white p-3 sm:p-4 rounded-full shadow-lg flex items-center justify-center" aria-label="WhatsApp ile mesaj gönder">
        <FaWhatsapp className="text-xl" />
      </ConversionLink>
      <ConversionLink href={CONTACT.tel} conversion="giyotin-phone-click"
        className="bg-[#e07e22] hover:bg-[#ff7a00] text-white p-3 sm:p-4 rounded-full shadow-lg flex items-center justify-center" aria-label="Telefonla ara">
        <FaPhoneAlt className="text-xl" />
      </ConversionLink>
    </div>
  );
}
