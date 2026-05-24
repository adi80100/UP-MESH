const seen = new Map();

export const claim = (hash) => {
  if (seen.has(hash)) return false;
  seen.set(hash, Date.now());
  return true;
};

export const resetIdempotency = () => {
  seen.clear();
};