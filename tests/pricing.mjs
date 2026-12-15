import test from "node:test";
import assert from "node:assert/strict";
import {
  catalog,
  volume,
  bands,
  nudges,
  nudgeText,
  offer,
  offerActive,
  estimate,
  removeFeature,
  rates,
  starters,
  inr,
} from "../src/content/pricing.ts";
for (const g of catalog)
  test(g.name, () => {
    const basic = estimate(g, {});
    assert.equal(basic.once, g.base.price);
    for (const f of g.extras) {
      const result = estimate(g, { [f.id]: f.max });
      const required = new Set();
      function add(item) {
        required.add(item);
        for (const id of item.needs) add(g.extras.find((x) => x.id === id));
      }
      add(f);
      const cost = (monthly) =>
        [...required]
          .filter((x) => x.monthly === monthly)
          .reduce(
            (sum, x) =>
              sum +
              (x === f && bands[x.id] ? volume(x.id, f.max).amount : x.price),
            0,
          );
      assert.equal(result.once, g.base.price + cost(false));
      assert.equal(result.monthly, cost(true));
      for (const dep of required) {
        if (dep === f) continue;
        const next = removeFeature(g, result.selected, dep.id);
        assert.ok(!next[f.id]);
        assert.ok(!estimate(g, next).selected[dep.id]);
      }
    }
    for (const items of Object.values(g.presets)) {
      const result = estimate(g, items);
      assert.ok(result.summary.includes(inr(result.once)));
      assert.ok(result.rows.every((x) => x.amount >= 0));
    }
    if (rates[g.service]) {
      assert.equal(basic.once, starters[g.service][0]);
      assert.equal(estimate(g, {}, "Standard").once, rates[g.service][0]);
    }
  });

import { initialChoice } from "../src/app/catalog/navigation.ts";
test("all catalog links and invalid parameters", () => {
  for (const g of catalog) {
    const query = "?service=" + g.id;
    assert.equal(initialChoice(query, catalog).group, g);
    assert.equal(initialChoice(query, catalog).step, 1);
    for (const plan of Object.keys(g.presets)) {
      const state = initialChoice(
        query + "&package=" + plan.toLowerCase(),
        catalog,
      );
      assert.equal(state.plan, plan);
      assert.equal(state.step, 2);
    }
  }
  for (const query of [
    "",
    "?service=missing",
    "?service=web&package=bad",
    "?package=basic",
  ])
    assert.equal(initialChoice(query, catalog).step, 0);
});

test("marginal bands, exact edges and unit prices", () => {
  for (const [id, tiers] of Object.entries({
    pages: [
      [2, 1250],
      [5, 1000],
      [12, 850],
    ],
    products: [
      [2, 2000],
      [5, 1500],
      [10, 1200],
    ],
    views: [
      [2, 2000],
      [5, 1600],
      [10, 1250],
    ],
    users: [
      [5, 500],
      [10, 400],
      [25, 300],
    ],
  })) {
    let total = 0;
    assert.equal(volume(id, 0).amount, 0);
    for (let n = 1; n <= tiers.at(-1)[0]; n++) {
      const price = tiers.find(([end]) => n <= end)[1];
      total += price;
      assert.equal(volume(id, n).amount, total);
      assert.equal(volume(id, n).current, price);
    }
  }
});
test("package floors, inclusions and actual sums", () => {
  for (const g of catalog)
    for (const plan of Object.keys(g.presets)) {
      const quote = estimate(g, {}, plan);
      for (const f of g.extras) {
        const q = estimate(g, { [f.id]: 1 }, plan);
        const row = q.rows.find((x) => x.id === f.id);
        assert.equal(row.price, f.prices[plan]);
        if (!row.price) assert.equal(quote.required[f.id], 1);
        assert.equal(
          q.once,
          q.rows.reduce((s, x) => s + (x.monthly ? 0 : x.amount), 0),
        );
        assert.equal(
          q.monthly,
          q.rows.reduce((s, x) => s + (x.monthly ? x.amount : 0), 0),
        );
        assert.ok(q.summary.includes(plan));
      }
    }
  const web = catalog[0];
  assert.equal(estimate(web, {}, "Standard").once, 9500);
  assert.equal(estimate(web, { pages: 4, form: 1 }).once, 10000);
  assert.equal(estimate(web, { pages: 6 }, "Standard").once, 11350);
  assert.equal(estimate(web, {}, "Full").required.seo, 1);
});
test("quote and offer switches", () => {
  for (const key of Object.keys(nudges)) {
    const item = nudges[key];
    assert.ok(nudgeText(key, 3));
    item.enabled = false;
    assert.equal(nudgeText(key, 3), "");
    item.enabled = true;
  }
  assert.equal(nudgeText("several", 1), "");
  assert.equal(nudgeText("bulk", 1), "");
  assert.equal(offerActive(), true);
  offer.enabled = false;
  assert.equal(offerActive(), false);
  offer.enabled = true;
  offer.endsAt = "2000-01-01";
  assert.equal(offerActive(), false);
  offer.endsAt = "";
});
