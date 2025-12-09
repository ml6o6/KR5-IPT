export default function validatePasswordConfig(req, res, next) {
  const config = req.method === "GET" ? req.query : req.body;

  const length = Number(config.length ?? 12);

  if (!Number.isInteger(length) || length < 4 || length > 64) {
    return res.status(400).json({
      error: "length must be an integer between 4 and 64",
    });
  }

  const normalizeBool = (v, def = false) => {
    if (v === undefined) return def;
    if (typeof v === "boolean") return v;
    return String(v).toLowerCase() === "true";
  };

  const useUpper = normalizeBool(config.upper, true);
  const useLower = normalizeBool(config.lower, true);
  const useDigits = normalizeBool(config.digits, true);
  const useSymbols = normalizeBool(config.symbols, false);

  if (!useUpper && !useLower && !useDigits && !useSymbols) {
    return res.status(400).json({
      error: "At least one character group must be enabled",
    });
  }

  req.passwordConfig = { length, useUpper, useLower, useDigits, useSymbols };

  next();
}
