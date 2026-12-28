const BUY_LINKS = {
  pack01: "https://app.lava.top/products/c4b82ff0-306c-4fd6-8c4e-518cc601db05",
  pack02: "https://app.lava.top/products/d65f2fd6-26bb-41e2-bc7b-92f1808b5979",
  pack03: "https://app.lava.top/products/f78ba754-b582-4b1e-b4dc-3033f36bbd8b",
  pack04: "https://app.lava.top/products/815bc81d-d5d0-40df-ac97-a4f5dda379a8",
  pack05: "https://app.lava.top/products/007e4a88-49ee-4e21-a3d5-fe06c79e7bc5",
  pack06: "https://app.lava.top/products/0e928daf-ed30-4e53-b81b-9e643e6540db",
  pack07: "https://app.lava.top/products/b03b3b55-ae14-4829-bdfb-bde103861bb3",
  pack08: "https://app.lava.top/products/c59eafc1-17b0-4ab2-b985-7105c9f3357c",
  pack09: "https://app.lava.top/products/0843c7c8-8c51-445e-918a-30588f3e0981"
};
document.querySelectorAll("[data-buy]").forEach(el => {
  const k = el.getAttribute("data-buy");
  if (BUY_LINKS[k]) el.setAttribute("href", BUY_LINKS[k]);
});
