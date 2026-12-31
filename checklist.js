// Saved data can be missing or damaged; keep only valid items.
function parseItems(raw) {
  try {
    return JSON.parse(raw).filter(i => typeof i?.text === 'string')
      .map(i => ({ text: i.text, done: i.done === true }));
  } catch {
    return [];
  }
}

if (typeof module !== 'undefined') module.exports = { parseItems };
