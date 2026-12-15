export function validateQuote(input: unknown) {
 if (!input || typeof input !== "object") return null;
 const x = input as Record<string, unknown>;
 if (typeof x.email !== "string" || x.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x.email)) return null;
 if (typeof x.message !== "string" || x.message.trim().length < 10 || x.message.length > 2000) return null;
 if (x.consent !== true) return null;
 return {email:x.email.trim(), message:x.message.trim()};
}
