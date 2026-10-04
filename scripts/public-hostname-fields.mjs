// Owner-approved pre-auth field names (#1419), preserving the existing preview
// container. Shared by the Admin provision plan and the Rules read tests; Rules
// carry the same literals because their runtime cannot import a JS module.
export const PUBLIC_HOSTNAME_FIELDS = Object.freeze({
  routing: Object.freeze(['eventId', 'canonicalHost', 'edition', 'status', 'adultContent', 'slug', 'isCanonical']),
  preview: Object.freeze(['eventName', 'dateRange', 'days', 'hostedBy']),
});

const record = value => value !== null && typeof value === 'object' && !Array.isArray(value);

/** Field admission only; existing routing/preview consumers own value coercion.
 * No redaction: a document with any unexpected key is not a public document. */
export function hasOnlyPublicHostnameFields(data) {
  if (!record(data) || !Object.keys(data).every(key => key === 'preview' || PUBLIC_HOSTNAME_FIELDS.routing.includes(key))) return false;
  if (!Object.hasOwn(data, 'preview')) return true;
  return record(data.preview) && Object.keys(data.preview).every(key => PUBLIC_HOSTNAME_FIELDS.preview.includes(key));
}
