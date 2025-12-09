import { generatePassword } from "../services/password.service.js";
import {
  addPasswordRecord,
  getAllRecords,
  getRecordById,
  deleteRecordById,
  clearAll,
} from "../data/password.store.js";

export function generateViaGet(req, res) {
  const config = req.passwordConfig;
  const value = generatePassword(config);

  const saved = addPasswordRecord({
    value,
    config,
    createdAt: new Date().toISOString(),
    source: "GET",
  });

  res.json(saved);
}

export function generateViaPost(req, res) {
  const config = req.passwordConfig;
  const value = generatePassword(config);

  const saved = addPasswordRecord({
    value,
    config,
    createdAt: new Date().toISOString(),
    source: "POST",
  });

  res.status(201).json(saved);
}

export function getHistory(req, res) {
  const limit = Number(req.query.limit ?? 20);
  const items = getAllRecords();

  if (Number.isInteger(limit) && limit > 0) {
    return res.json(items.slice(0, limit));
  }

  res.json(items);
}

export function getById(req, res) {
  const { id } = req.params;
  const item = getRecordById(id);

  if (!item) {
    return res.status(404).json({ error: "Password record not found" });
  }

  res.json(item);
}

export function deleteById(req, res) {
  const { id } = req.params;
  const ok = deleteRecordById(id);

  if (!ok) {
    return res.status(404).json({ error: "Password record not found" });
  }

  res.status(204).send();
}

export function clearHistory(req, res) {
  clearAll();
  res.status(204).send();
}
