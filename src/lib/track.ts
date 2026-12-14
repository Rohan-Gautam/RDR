"use client";
import { useEffect } from "react";
import { wa } from "./whatsapp";
export function track(event: string, props: Record<string, string> = {}) {
  const w = window as Window & {
    gtag?: (...args: unknown[]) => void;
    va?: (...args: unknown[]) => void;
  };
  w.gtag?.("event", event, props);
  w.va?.("event", { name: event, data: props });
  window.dispatchEvent(new CustomEvent("rdr", { detail: { event, props } }));
}
export function selectService(s: string) {
  document
    .querySelectorAll<HTMLAnchorElement>('a[href^="https://wa.me/"]')
    .forEach((a) => (a.href = wa(s)));
}
export function Tracking() {
  useEffect(() => {
    const path = location.pathname;
    if (path.startsWith("/work/")) track("project_view", { path });
    function click(e: MouseEvent) {
      const a = (e.target as Element)?.closest("a");
      if (!a) return;
      if (
        a.protocol !== "tel:" &&
        a.hostname !== "wa.me" &&
        a.pathname !== "/contact" &&
        !a.classList.contains("btn")
      )
        return;
      const event =
        a.protocol === "tel:"
          ? "call_click"
          : a.hostname === "wa.me"
            ? "whatsapp_click"
            : "cta_click";
      track(event, {
        location:
          path +
          " " +
          (a.closest("section")?.id || "") +
          " " +
          (a.closest("aside,header,footer,section")?.tagName || "main"),
      });
    }
    document.addEventListener("click", click);
    return () => document.removeEventListener("click", click);
  }, []);
  return null;
}
