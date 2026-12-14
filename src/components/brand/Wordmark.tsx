import Link from "next/link";
import { site } from "@/content/site";
export default function Wordmark() {
  const [first, ...rest] = site.name.split(" ");
  return (
    <Link className="brand" href="/">
      <span>
        {first}
        <b>.</b>
      </span>
      <small>{rest.join(" ")}</small>
    </Link>
  );
}
