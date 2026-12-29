"use client";

import { useEffect, useState } from "react";
import { isHolidayBannerActive } from "@/lib/holiday-banner";

export function HolidayBannerGate({ children }: { children: React.ReactNode }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const sync = () => setVisible(isHolidayBannerActive());
    sync();
    const timer = window.setInterval(sync, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  if (!visible) return null;
  return children;
}
