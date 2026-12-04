// Legacy prototype compatibility only. Replace name-derived keys with immutable server IDs during domain cutover.
export function clientSlug(name) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function documentVersion(doc) {
  return doc.version || doc.updatedAt || doc.title.match(/\bv\d+(?:\.\d+)?\b/i)?.[0]?.toLowerCase() || "v1";
}

export function documentIdentity(doc) {
  const owner = doc.client ? clientSlug(doc.client) : "general";
  const title = doc.title
    .replace(/\.pdf$/i, "")
    .replace(/\bv\d+(?:\.\d+)?\b/gi, "")
    .trim();
  return `${owner}:${clientSlug(title || doc.id || "document")}`;
}

export function documentAckKey(doc) {
  return `${documentIdentity(doc)}:${documentVersion(doc)}`;
}

