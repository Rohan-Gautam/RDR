"use client";
import { useEffect, useRef, useState } from "react";
import { catalog } from "@/content/pricing";
import ServiceIcon from "./ServiceIcon";
import "./catalog-menu.css";
export default function CatalogMenu({ label }: { label: string }) {
  const [shown, show] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const timer = useRef<number>(0);
  function close() {
    clearTimeout(timer.current);
    show(false);
  }
  function delay(value: boolean) {
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => show(value), 130);
  }
  useEffect(() => {
    function outside(e: Event) {
      if (!root.current?.contains(e.target as Node)) close();
    }
    document.addEventListener("pointerdown", outside);
    window.addEventListener("popstate", close);
    return () => {
      clearTimeout(timer.current);
      document.removeEventListener("pointerdown", outside);
      window.removeEventListener("popstate", close);
    };
  }, []);
  return (
    <div
      ref={root}
      className="catalogMenu"
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse" && innerWidth > 900) delay(true);
      }}
      onPointerLeave={() => {
        if (!root.current?.contains(document.activeElement)) delay(false);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) close();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && shown) {
          e.stopPropagation();
          close();
          trigger.current?.focus();
          return;
        }
        if (
          !["ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight"].includes(e.key)
        )
          return;
        e.preventDefault();
        clearTimeout(timer.current);
        show(true);
        const links = Array.from(
          e.currentTarget.querySelectorAll<HTMLAnchorElement>(
            ".catalogPanel a",
          ),
        );
        const index = links.indexOf(
          document.activeElement as HTMLAnchorElement,
        );
        const forward = ["ArrowRight", "ArrowDown"].includes(e.key);
        requestAnimationFrame(() =>
          links[
            index < 0
              ? forward
                ? 0
                : links.length - 1
              : (index + (forward ? 1 : -1) + links.length) % links.length
          ]?.focus(),
        );
      }}
    >
      <a
        href="/catalog"
        onFocus={() => {
          if (innerWidth > 900) show(true);
        }}
      >
        {label}
      </a>
      <button
        ref={trigger}
        type="button"
        aria-expanded={shown}
        aria-controls="catalog-panel"
        aria-label="Catalog services"
        onClick={() => {
          clearTimeout(timer.current);
          show(!shown);
        }}
      >
        {shown ? "−" : "+"}
      </button>
      <div id="catalog-panel" className="catalogPanel" hidden={!shown}>
        {catalog.map((g) => (
          <a key={g.id} href={"/catalog?service=" + g.id} onClick={close}>
            <ServiceIcon id={g.id} />
            <span>
              <b>{g.name}</b>
              {g.audience}
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
