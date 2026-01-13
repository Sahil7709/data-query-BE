const ALLOWED_COLLECTIONS = ["customers", "products", "invoices"];

export function validateDSL(dsl) {
  if (!ALLOWED_COLLECTIONS.includes(dsl.collection)) {
    throw new Error("Collection not allowed");
  }

  dsl.where?.forEach(({ field }) => {
    if (!/^[a-zA-Z0-9_.]+$/.test(field)) {
      throw new Error("Invalid field name");
    }
  });
}
