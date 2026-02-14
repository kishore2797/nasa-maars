let state = { dataQueue: [], paths: [] };

export function addData(item) {
  const impact = 30 + Math.floor(Math.random() * 70);
  const entry = { id: `DBS-${Date.now()}`, type: item?.type || 'spectrum', impact, timestamp: new Date().toISOString() };
  state.dataQueue.unshift(entry);
  state.dataQueue.sort((a, b) => b.impact - a.impact);
  return entry;
}

export function getDataQueue() { return state.dataQueue; }

export function planPath(goal) {
  const energy = 50 + Math.floor(Math.random() * 50);
  const path = { id: `EOA-${Date.now()}`, goal: goal || { x: 10, y: 10 }, energy, cells: Math.floor(10 + Math.random() * 20) };
  state.paths.unshift(path);
  return path;
}

export function getPaths() { return state.paths; }
