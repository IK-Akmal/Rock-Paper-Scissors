export function randomIndex(length: number) {
  const range = 2 ** 32;
  if (!Number.isInteger(length) || length < 1 || length > range) {
    throw new RangeError("Invalid collection length");
  }

  const limit = range - (range % length);
  const sample = new Uint32Array(1);
  do {
    crypto.getRandomValues(sample);
  } while (sample[0] >= limit);

  return sample[0] % length;
}
