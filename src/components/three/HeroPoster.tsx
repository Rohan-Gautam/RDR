"use client";
import dynamic from "next/dynamic";
import { Component, useState, useEffect } from "react";
import { projects } from "@/content/projects";
const Scene = dynamic(() => import("./HeroScene"), { ssr: false });
class Boundary extends Component<{ children: React.ReactNode }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
export default function Poster() {
  const [active, set] = useState(false);
  useEffect(() => {
    const q = matchMedia(
      "(min-width:901px) and (pointer:fine) and (prefers-reduced-motion:no-preference)",
    );
    function test() {
      try {
        set(
          q.matches &&
            !navigator.maxTouchPoints &&
            navigator.hardwareConcurrency >= 4 &&
            ((navigator as Navigator & { deviceMemory?: number })
              .deviceMemory ?? 4) >= 4 &&
            !!document.createElement("canvas").getContext("webgl2"),
        );
      } catch {
        set(false);
      }
    }
    test();
    q.addEventListener("change", test);
    return () => q.removeEventListener("change", test);
  }, []);
  return (
    <div className="poster col-span-5" aria-hidden>
      {projects.map((p) => (
        <div
          key={p.slug}
          className="pane"
          style={{
            backgroundImage: "url(/work/" + p.slug + "/cover.webp)",
            backgroundSize: "cover",
          }}
        />
      ))}
      {active && (
        <Boundary>
          <div className="absolute inset-0">
            <Scene fail={() => set(false)} />
          </div>
        </Boundary>
      )}
      <small>FIG. 01　 /　 Selected builds</small>
    </div>
  );
}
