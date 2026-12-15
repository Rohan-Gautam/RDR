"use client";
import { useEffect, useRef, useState } from "react";
import { catalog, estimate, picker } from "@/content/pricing";
import { track } from "@/lib/track";
import { wa } from "@/lib/whatsapp";
import "./contact-picker.css";

export default function ContactPicker() {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLAnchorElement | null>(null);
  const [form, setForm] = useState("/contact#quote");
  const [target, setTarget] = useState(wa());
  useEffect(() => {
    function open(e: MouseEvent) {
      const a = (e.target as Element).closest("a");
      if (!a || a.closest("dialog") || e.ctrlKey || e.metaKey || e.shiftKey)
        return;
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
      const description =
        group && tier
          ? estimate(group, {}, tier === "Expanded" ? "Standard" : "Basic")
              .summary
          : service;
      const local =
        document.getElementById("quote") &&
        !(quote && a.search && a.pathname !== location.pathname);
      setForm(local ? "#quote" : "/contact" + query + "#quote");
      setTarget(
        chat
          ? a.href
          : builder?.href ||
              (description ? wa(description) : active?.href || wa()),
      );
      dialog.current?.showModal();
      dialog.current
        ?.querySelector<HTMLElement>(".personChat")
        ?.focus({ preventScroll: true });
      if (dialog.current) dialog.current.scrollTop = 0;
    }
    document.addEventListener("click", open);
    return () => document.removeEventListener("click", open);
  }, []);
  function close() {
    dialog.current?.close();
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
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
      onKeyDown={(e) => {
        if (e.key !== "Tab") return;
        const controls =
          e.currentTarget.querySelectorAll<HTMLElement>("a,button");
        const first = controls[0],
          last = controls[controls.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }}
    >
      <div className="pickerPanel">
        <button
          className="pickerClose"
          aria-label={picker.close}
          onClick={close}
        >
          <span aria-hidden="true">&times;</span>
        </button>
        <div className="pickerPeople">
          {picker.people.map((person) => (
            <div className="pickerPerson" key={person.digits}>
              <a
                className="personChat"
                href={target.replace(/wa\.me\/\d+/, "wa.me/" + person.digits)}
                onClick={(e) => {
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
                <strong>{person.name}</strong>
                <span>{person.title}</span>
                <span>{person.phone}</span>
                <b>{picker.chat} &#8599;</b>
              </a>
              <a
                className="personCall"
                href={person.tel}
                aria-label={picker.call + " " + person.name}
                onClick={close}
              >
                {picker.call}
              </a>
            </div>
          ))}
        </div>
        <a className="pickerQuote" href={form} onClick={close}>
          {picker.quote}
        </a>
        <button className="pickerCancel" onClick={close}>
          {picker.cancel}
        </button>
      </div>
    </dialog>
  );
}
