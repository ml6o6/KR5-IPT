let items = [];
let idCounter = 1;

export function addPasswordRecord(record) {
  const newItem = { id: String(idCounter++), ...record };
  items.unshift(newItem);
  return newItem;
}

export function getAllRecords() {
  return items;
}

export function getRecordById(id) {
  return items.find((x) => x.id === id);
}

export function deleteRecordById(id) {
  const idx = items.findIndex((x) => x.id === id);
  if (idx === -1) return false;
  items.splice(idx, 1);
  return true;
}

export function clearAll() {
  items = [];
}
