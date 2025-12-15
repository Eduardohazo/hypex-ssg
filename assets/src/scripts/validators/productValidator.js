export function isValidProduct(p) {
  if (typeof p !== "object" || p === null) return false;

  // Required fields & types
  const requiredChecks = {
    id_product: "string",
    title: "string",
    description: "string",
    price: "number",
    stock_total: "number",
    stock_reserved: "number",
    size: "number",
    id_model: "string",
    id_color: "string",
    category: "string",
    image: "string",
  };

  for (const key in requiredChecks) {
    if (!(key in p)) return false;
    if (typeof p[key] !== requiredChecks[key]) return false;
  }

  // Additional logic checks
  if (p.price < 0) return false;
  if (p.stock < 0) return false;
  if (p.size <= 0) return false;
  if (!p.image.startsWith("./")) return false;

  return true;
}
