import { meta, Schema } from "@/lib/seo";
import Builder from "./Builder";
import "./catalog.css";
export const metadata = meta("/catalog");
export default function Page() {
  return (
    <>
      <Schema path="/catalog" />
      <Builder />
    </>
  );
}
