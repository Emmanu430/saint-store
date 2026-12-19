export const USERNAME_RE = /^[a-zA-Z0-9_]{3,20}$/;

// Keeps the casing the user typed; only trims spaces
export function normalizeUsername(value: string) {
    return value.trim();
}

export function isValidUsername(value: string) {
    return USERNAME_RE.test(value);
}