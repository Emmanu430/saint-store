    export async function withRetry<T>(fn: () => Promise<T>, tries = 3): Promise<T> {
    let lastErr: unknown;
    for (let i = 0; i < tries; i++) {
        try {
        return await fn();
        } catch (err) {
        lastErr = err;
        if (i < tries - 1) await new Promise((r) => setTimeout(r, 1500 * (i + 1)));
        }
    }
    throw lastErr;
}