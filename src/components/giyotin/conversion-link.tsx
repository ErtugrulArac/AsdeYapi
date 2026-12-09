"use client";
import type { ComponentProps } from "react";
import SharedConversionLink from "@/components/cambalkon/conversion-link";

export default function ConversionLink({ href, conversion, googleAdsConversion, ...props }: ComponentProps<typeof SharedConversionLink>) {
  if (href.startsWith("#")) return <a href={href} {...props} />;
  return <SharedConversionLink {...props} href={href}
    conversion={conversion.startsWith("giyotin-") ? conversion : href.startsWith("tel:") ? "giyotin-phone-click" : "giyotin-whatsapp-click"} googleAdsConversion={googleAdsConversion ?? true} />;
}
