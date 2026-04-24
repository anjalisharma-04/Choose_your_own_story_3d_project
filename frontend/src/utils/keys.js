const KEYS = {
  forward: ["w", "arrowup"],
  backward: ["s", "arrowdown"],
  left: ["a", "arrowleft"],
  right: ["d", "arrowright"],
  run: ["shift"],
  stop: [" "], // space
};

// 🔥 SAFE KEY CHECK (case insensitive)
export function checkKey(e, list) {
  if (!e || !e.key) return false;
  return list.includes(e.key.toLowerCase());
}

export default KEYS;