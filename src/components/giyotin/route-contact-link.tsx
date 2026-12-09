"use client";

import type { ComponentProps } from "react";
import { usePathname } from "next/navigation";
import ConversionLink from "@/components/cambalkon/conversion-link";
import { GIYOTIN_WHATSAPP_URL } from "./contact-links";
import { CONTACT } from "@/lib/contact";

// Only the new service route opts in; other pages keep their current links.
export default function RouteContactLink({ channel, ...props }: ComponentProps<"a"> & { channel: "phone" | "whatsapp" }) {
  const pathname = usePathname();
  if (pathname !== "/giyotin") return <a {...props} />;
  return <ConversionLink {...props} href={channel === "phone" ? CONTACT.tel : GIYOTIN_WHATSAPP_URL}
    conversion={channel === "phone" ? "giyotin-phone-click" : "giyotin-whatsapp-click"} googleAdsConversion />;
}
