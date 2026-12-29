"use client";

import { useSyncExternalStore } from "react";
import { getStoreHoursStatus, type StoreHoursStatus } from "@/lib/hours";
import { STORE_HOURS } from "@/lib/site-config";

type StoreHoursStatusProps = {
  className?: string;
  staticLabel?: string;
  live?: boolean;
};

const SERVER_STATUS: StoreHoursStatus = {
  open: false,
  label: STORE_HOURS.short,
};

let cachedStatus: StoreHoursStatus = SERVER_STATUS;
let cachedMinute = -1;

function subscribe(onStoreChange: () => void) {
  const timer = window.setInterval(onStoreChange, 30_000);
  return () => window.clearInterval(timer);
}

function getClientStatus() {
  const minute = Math.floor(Date.now() / 60_000);
  if (minute !== cachedMinute) {
    cachedStatus = getStoreHoursStatus();
    cachedMinute = minute;
  }
  return cachedStatus;
}

function getServerStatus() {
  return SERVER_STATUS;
}

export function StoreHoursStatus({
  className = "",
  staticLabel = STORE_HOURS.short,
  live = true,
}: StoreHoursStatusProps) {
  const status = useSyncExternalStore(subscribe, getClientStatus, getServerStatus);
  const showLive = live && status.label !== SERVER_STATUS.label;
  const open = showLive && status.open;
  const label = showLive ? status.label : staticLabel;
  const dotClass = !showLive ? "is-static" : open ? "is-open" : "is-closed";

  return (
    <p className={`hero-hours-live ${className}`.trim()}>
      <span aria-hidden="true" className={`hero-hours-dot ${dotClass}`} />
      <span>{label}</span>
    </p>
  );
}
