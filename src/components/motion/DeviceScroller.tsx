import Image from "next/image";
import { projects } from "@/content/projects";

export function Device({
  project: p,
  mobile = false,
}: {
  project: (typeof projects)[number];
  mobile?: boolean;
}) {
  return (
    <div className={mobile ? "phone" : p.scroll ? "device tall" : "device"}>
      <small>● ● ●　 {new URL(p.url).hostname}</small>
      <div>
        <Image
          unoptimized
          width={mobile ? 390 : 1440}
          height={mobile ? 844 : 900}
          src={
            "/work/" + p.slug + "/" + (mobile ? "mobile" : "desktop") + ".webp"
          }
          alt={(mobile ? "Mobile view of " : "Desktop view of ") + p.screen}
        />
      </div>
    </div>
  );
}
