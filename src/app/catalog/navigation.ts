import type { Group } from "../../content/pricing";
export const steps = ["service", "package", "features", "review"];
export function initialChoice(search: string, groups: Group[]) {
  const params = new URLSearchParams(search);
  const group = groups.find((g) => g.id === params.get("service"));
  const requested = params.get("package");
  const plan = Object.keys(groups[0].presets).find(
    (name) => name.toLowerCase() === requested?.toLowerCase(),
  );
  if (!group || (requested !== null && !plan))
    return { group: groups[0], step: 0, plan: "Basic" };
  return { group, step: plan ? 2 : 1, plan: plan || "Basic" };
}
