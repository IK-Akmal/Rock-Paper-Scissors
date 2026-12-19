const requests = new Map<string, number>();
let resetAt = 0;

export function retryAfterSeconds(address: string) {
  const now = Date.now();
  if (now >= resetAt) {
    requests.clear();
    resetAt = now + 60_000;
  }

  const count = requests.get(address) ?? 0;
  if (count >= 12) return Math.ceil((resetAt - now) / 1000);

  requests.set(address, count + 1);
  return 0;
}
