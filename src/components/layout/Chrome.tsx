"use client";
import { useEffect, useState, useRef } from "react";
import { contacts } from "@/content/pricing";
import CatalogMenu from "./CatalogMenu";
import Wordmark from "../brand/Wordmark";
import { site } from "@/content/site";
import { nav } from "@/content/copy";
import { wa } from "@/lib/whatsapp";
export function Actions() {
  return (
    <div className="links">
      {contacts.map((c) => (
        <a key={c.name} href={c.tel}>
          {c.name} · {c.phone}
        </a>
      ))}
      {site.email && <a href={"mailto:" + site.email}>{site.email}</a>}
      {site.address.show && <address>{site.address.display}</address>}
    </div>
  );
}
export function Chrome() {
  const [open, toggle] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const navigation = useRef<HTMLElement>(null);
  useEffect(() => {
    if (open) navigation.current?.querySelector("a")?.focus();
  }, [open]);
  useEffect(() => {
    const update = () => document.body.classList.toggle("past", scrollY > 200);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  useEffect(() => {
    const dot = document.getElementById("dot");
    const q = matchMedia(
      "(min-width:901px) and (pointer:fine) and (prefers-reduced-motion:no-preference)",
    );
    let activeCursor: HTMLElement | null = null;
    let lastMouse: { x: number; y: number } | null = null;

    function deactivateCursor() {
      document.documentElement.classList.remove("custom-cursor-active");
      if (activeCursor) activeCursor.style.transform = "scale(0)";
      if (dot) dot.style.transform = "scale(0)";
      activeCursor = null;
      lastMouse = null;
    }

    function paint(target: Element | null, x: number, y: number) {
      if (!dot || !q.matches || !target) {
        deactivateCursor();
        return;
      }

      // A native modal is in the top layer. Render the same cursor there
      // without moving a React-owned DOM node between components.
      const modal = document.querySelector<HTMLDialogElement>(".picker[open]");
      let cursor = dot;
      if (modal) {
        const panel = target.closest(".pickerPanel");
        const modalCursor = modal.querySelector<HTMLElement>(".pickerCursor");
        if (!panel || !modal.contains(panel) || !modalCursor) {
          deactivateCursor();
          return;
        }
        cursor = modalCursor;
      } else if (document.querySelector("dialog[open]")) {
        // Other native dialogs retain their existing native cursor behavior.
        deactivateCursor();
        return;
      }

      if (activeCursor && activeCursor !== cursor) {
        activeCursor.style.transform = "scale(0)";
      }
      activeCursor = cursor;
      const link = target.closest("a,button,summary");
      cursor.textContent = link?.closest(".showcase") ? "View" : "";
      cursor.style.transform =
        "translate(" +
        x +
        "px," +
        y +
        "px) translate(-50%,-50%) scale(" +
        (cursor.textContent ? 1 : link ? 0.38 : 0.13) +
        ")";
      document.documentElement.classList.add("custom-cursor-active");
    }
    function move(e: PointerEvent) {
      if (e.pointerType !== "mouse" || !(e.target instanceof Element)) {
        deactivateCursor();
        return;
      }
      lastMouse = { x: e.clientX, y: e.clientY };
      paint(e.target, lastMouse.x, lastMouse.y);
    }

    function refresh() {
      if (!lastMouse) return;
      const { x, y } = lastMouse;
      paint(document.elementFromPoint(x, y), x, y);
    }

    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointercancel", deactivateCursor);
    document.addEventListener("scroll", refresh, { capture: true, passive: true });
    document.addEventListener("visibilitychange", deactivateCursor);
    document.addEventListener("rdr:cursor-reset", deactivateCursor);
    document.documentElement.addEventListener("pointerleave", deactivateCursor);
    window.addEventListener("blur", deactivateCursor);
    q.addEventListener("change", deactivateCursor);
    return () => {
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointercancel", deactivateCursor);
      document.removeEventListener("scroll", refresh, true);
      document.removeEventListener("visibilitychange", deactivateCursor);
      document.removeEventListener("rdr:cursor-reset", deactivateCursor);
      document.documentElement.removeEventListener(
        "pointerleave",
        deactivateCursor,
      );
      window.removeEventListener("blur", deactivateCursor);
      q.removeEventListener("change", deactivateCursor);
      deactivateCursor();
    };
  }, []);
  return (
    <>
      <span aria-hidden id="dot" />
      <header
        onKeyDown={(e) => {
          if (e.key === "Escape" && open) {
            toggle(false);
            trigger.current?.focus();
          }
        }}
      >
        <Wordmark />
        <nav
          ref={navigation}
          id="navigation"
          onClick={(e) => {
            if ((e.target as Element).closest("a")) toggle(false);
          }}
          className={open ? "open" : ""}
        >
          {Object.entries(nav).map(([url, n]) =>
            url === "/catalog" ? (
              <CatalogMenu key={url} label={n} />
            ) : (
              <a key={url} href={url}>
                {n}
              </a>
            ),
          )}
        </nav>
        <a className="btn" href="/contact#quote">
          Get a free quote ↗
        </a>
        <button
          className="menu"
          ref={trigger}
          aria-controls="navigation"
          aria-expanded={open}
          aria-label="Menu"
          onClick={() => toggle(!open)}
        >
          {open ? "×" : "☰"}
        </button>
      </header>
      <aside className="bar">
        <a data-call href={site.tel}>
          Call
        </a>
        <a href={wa()}>WhatsApp ↗</a>
        <a href="/contact#quote">Quote</a>
      </aside>
    </>
  );
}
