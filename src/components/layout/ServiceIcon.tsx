const paths: Record<string, string> = {
  web: "M4 8h40v32H4z M4 16h40 M10 12h1m4 0h1 M10 23h14v11H10z M30 24h8m-8 6h6",
  store:
    "M4 8h6l6 24h22l6-17H13 M19 40a2 2 0 1 0 0-.1 M36 40a2 2 0 1 0 0-.1 M22 20v7m10-7v7",
  dashboard: "M5 5v37h38 M12 35V24h5v11z M23 35V16h5v19z M34 35V8h5v27z",
  crm: "M18 9a7 7 0 1 0 .1 0 M4 39q0-12 14-12t14 12 M32 11a6 6 0 0 1 0 12m1 5q10 1 10 11",
  erp: "M5 14l19-10 19 10v21L24 45 5 35z M5 14l19 10 19-10M24 24v21M14 9l19 10v9",
  ai: "M5 10h38v24H19L9 42v-8H5z M23 13q0 9-9 9 9 0 9 9 0-9 9-9-9 0-9-9",
  security: "M24 4L6 11v10q0 15 18 23 18-8 18-23V11z M15 24l6 6 12-13",
};
export default function ServiceIcon({ id }: { id: string }) {
  return (
    <svg
      width="40"
      height="40"
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[id]} />
      <circle cx="40" cy="8" r="5" fill="var(--signal)" stroke="none" />
    </svg>
  );
}
