"use client";
import { useEffect, useRef, useState } from "react";
import { catalog, estimate, picker } from "@/content/pricing";
import { track } from "@/lib/track";
import { wa } from "@/lib/whatsapp";
import "./contact-picker.css";

function PickerWaves({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 360 260" fill="none" aria-hidden="true" focusable="false">
      <path d="M0 0H360C302 90 245 82 185 99C105 122 82 211 0 260V0Z" fill="currentColor" fillOpacity=".075" />
      <path d="M0 0H260C212 58 184 90 121 103C62 115 42 155 0 185V0Z" fill="currentColor" fillOpacity=".095" />
      <path d="M0 0H160C126 50 84 56 51 83C26 103 14 116 0 122V0Z" fill="currentColor" fillOpacity=".10" />
    </svg>
  );
}

function ChatIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path d="M20.8 11.8a8.8 8.8 0 0 1-13 7.7L3 21l1.4-4.6a8.8 8.8 0 1 1 16.4-4.6Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M8.1 7.5c-.8.3-1.2 1.2-1 2.1.6 3 3.2 5.5 6.2 6.2.9.2 1.8-.3 2.1-1.1l.3-.8-2.6-1.2-.9 1c-1.7-.7-2.7-1.7-3.3-3.3l.9-.9-1.2-2.4-.5.4Z" fill="currentColor" />
    </svg>
  );
}

function CallIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path d="m7 3 3.2 4.7-2.1 2.1c1.4 2.7 3.4 4.7 6.1 6.1l2.1-2.1L21 17c.5.4.6 1 .2 1.6l-1.3 1.8c-.5.7-1.4 1-2.3.8C10.1 19.5 4.5 13.9 2.8 6.4c-.2-.9.1-1.8.8-2.3l1.8-1.3c.6-.4 1.2-.3 1.6.2Z" fill="currentColor" />
    </svg>
  );
}

export default function ContactPicker() {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLAnchorElement | null>(null);
  const backdropPress = useRef(false);
  const [form, setForm] = useState("/contact#quote");
  const [target, setTarget] = useState(wa());
  useEffect(() => {
    function open(e: MouseEvent) {
      if (
        e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey ||
        e.shiftKey || e.altKey || !(e.target instanceof Element)
      ) return;
      const a = e.target.closest("a");
      const modal = dialog.current;
      if (!a || !modal || modal.open || a.closest("dialog") || a.hasAttribute("download")) return;
      const chat = a.hostname === "wa.me";
      const quote =
        a.origin === location.origin &&
        ((a.pathname === "/contact" &&
          a.getAttribute("href")?.startsWith("/")) ||
          a.hash === "#quote");
      if (!chat && !quote && a.protocol !== "tel:") return;
      e.preventDefault();
      opener.current = a;
      const builder =
        document.querySelector<HTMLAnchorElement>("#catalog-send");
      const active = document.querySelector<HTMLAnchorElement>(
        ".bar a[href^='https://wa.me/']",
      );
      const selected = document.querySelector<HTMLAnchorElement>(
        "#estimate a[href*='tier=']",
      );
      const serviceLink = a
        .closest("article,section")
        ?.querySelector<HTMLAnchorElement>("a[href*='/contact?service=']");
      const query =
        quote && a.search
          ? a.search
          : (a.closest(".showcase") ? serviceLink?.search : selected?.search) ||
            "";
      const params = new URLSearchParams(query);
      const service = params.get("service");
      const tier = params.get("tier");
      const group = catalog.find((g) => g.service === service);
      const plan = tier === "Full" ? "Full"
        : tier === "Standard" || tier === "Expanded" ? "Standard" : "Basic";
      const description = group && tier ? estimate(group, {}, plan).summary : service;
      // Never discard a different service/tier query just because a quote form
      // is already mounted on this page.
      const local = document.getElementById("quote") &&
        (!query || query === location.search) &&
        (!quote || !a.search || a.pathname === location.pathname);
      setForm(local ? "#quote" : "/contact" + query + "#quote");
      // An explicit package or showcase enquiry must not use a stale builder message.
      const explicitIntent = (quote && !!a.search) || (a.closest(".showcase") && !!serviceLink?.search);
      setTarget(chat ? a.href
        : explicitIntent && description ? wa(description)
        : builder?.href || (description ? wa(description) : active?.href || wa()));
      backdropPress.current = false;
      modal.showModal();

      document.dispatchEvent(new Event("rdr:cursor-reset"));
      modal.querySelector<HTMLElement>(".pickerHeading")?.focus({ preventScroll: true });
      modal.scrollTop = 0;
    }
    document.addEventListener("click", open);
    return () => {
      document.removeEventListener("click", open);
      document.dispatchEvent(new Event("rdr:cursor-reset"));
    };
  }, []);
  function close() {
    if (!dialog.current?.open) return;
    backdropPress.current = false;
    dialog.current.close();
    document.dispatchEvent(new Event("rdr:cursor-reset"));
    const trigger = opener.current;
    if (trigger?.getClientRects().length)
      trigger.focus({ preventScroll: true });
    else
      document
        .querySelector<HTMLElement>("header .menu")
        ?.focus({ preventScroll: true });
  }
  return (
    <dialog
      ref={dialog}
      className="picker"
      role="dialog"
      aria-modal="true"
      aria-label={picker.title}
      onClose={(e) => {
        // Native close events are queued; do not reset an already-restored page cursor.
        const cursor = e.currentTarget.querySelector<HTMLElement>(".pickerCursor");
        if (!e.currentTarget.open && cursor?.style.transform && cursor.style.transform !== "scale(0)") {
          document.dispatchEvent(new Event("rdr:cursor-reset"));
        }
      }}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onPointerDown={(e) => {
        backdropPress.current = e.target === e.currentTarget && e.button === 0;
      }}
      onPointerCancel={() => { backdropPress.current = false; }}
      onClick={(e) => {
        const dismiss = backdropPress.current && e.target === e.currentTarget;
        backdropPress.current = false;
        if (dismiss) close();
      }}
      onKeyDown={(e) => {
        if (e.key !== "Tab") return;
        const controls =
          e.currentTarget.querySelectorAll<HTMLElement>("a,button");
        const first = controls[0],
          last = controls[controls.length - 1];
        if (!first || !last) return;
        if (document.activeElement === e.currentTarget.querySelector(".pickerHeading")) {
          e.preventDefault();
          (e.shiftKey ? last : first).focus();
        } else if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }}
    >
      <div className="pickerPanel">
        <PickerWaves className="pickerWave pickerWaveTop" />
        <PickerWaves className="pickerWave pickerWaveBottom" />
        <button
          type="button"
          className="pickerClose"
          aria-label={picker.close}
          onClick={close}
        >
          <span aria-hidden="true">&times;</span>
        </button>
        <h2 className="pickerHeading" tabIndex={-1}>We&apos;re here to help,<br />text or call anytime!</h2>
        <div className="pickerPeople">
          {picker.people.map((person) => (
            <div className="pickerPerson" key={person.digits}>
              <a
                className="personChat"
                href={target.replace(/wa\.me\/\d+/, "wa.me/" + person.digits)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
                  const tab = window.open("about:blank", "_blank");
                  if (tab) {
                    e.preventDefault();
                    tab.opener = null;
                    tab.location.href = e.currentTarget.href;
                    track("whatsapp_opened", { contact: person.title });
                  } else
                    track("whatsapp_open_requested", { contact: person.title });
                  close();
                }}
              >
                <span className="pickerPersonInfo">
                  <span className="pickerAvatar" aria-hidden="true">
                    {person.name.split(/\s+/).map((part) => part[0]).slice(0, 2).join("")}
                  </span>
                  <span className="pickerPersonText">
                    <strong>{person.name}</strong>
                    <span className="pickerRole">{person.title}</span>
                    <span className="pickerPhone">{person.phone}</span>
                  </span>
                </span>
                <span className="pickerChatAction">
                  <ChatIcon /> Text on {picker.chat}
                </span>
              </a>
              <a
                className="personCall"
                href={person.tel}
                aria-label={picker.call + " " + person.name}
                onClick={close}
              >
                <CallIcon /> {picker.call}
              </a>
            </div>
          ))}
        </div>
        <a className="pickerQuote" href={form} onClick={close}>
          {picker.quote} <span aria-hidden="true">&#8599;</span>
        </a>
        <button type="button" className="pickerCancel" onClick={close}>
          {picker.cancel}
        </button>
      </div>
      <span className="pickerCursor" aria-hidden="true" />
    </dialog>
  );
}
