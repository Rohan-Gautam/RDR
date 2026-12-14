"use client";
import { useEffect, useState, useRef } from "react";
import Wordmark from "../brand/Wordmark";
import { site } from "@/content/site";
import { nav } from "@/content/copy";
import { wa } from "@/lib/whatsapp";
export function Actions() {
  return (
    <div className="links">
      <a href={site.tel}>{site.phone}</a>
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
    function move(e: PointerEvent) {
      if (!dot || !q.matches || e.pointerType !== "mouse") return;
      const link = (e.target as Element).closest("a,button,summary");
      dot.textContent = link?.closest(".showcase") ? "View" : "";
      dot.style.transform =
        "translate(" +
        e.clientX +
        "px," +
        e.clientY +
        "px) translate(-50%,-50%) scale(" +
        (dot.textContent ? 1 : link ? 0.38 : 0.13) +
        ")";
    }
    document.addEventListener("pointermove", move);
    return () => document.removeEventListener("pointermove", move);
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
          onClick={() => toggle(false)}
          className={open ? "open" : ""}
        >
          {Object.entries(nav).map(([url, n]) => (
            <a key={url} href={url}>
              {n}
            </a>
          ))}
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
        <a href={site.tel}>Call</a>
        <a href={wa()}>WhatsApp ↗</a>
        <a href="/contact#quote">Quote</a>
      </aside>
    </>
  );
}
