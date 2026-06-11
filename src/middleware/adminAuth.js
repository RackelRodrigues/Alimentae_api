import crypto from "crypto";

export const adminAuth = (req, res, next) => {
  const secret = req.headers["x-admin-secret"];

  if (!secret) {
    return res.status(401).json({ error: "Senha não enviada" });
  }

  const isMatch = crypto.timingSafeEqual(
    Buffer.from(secret),
    Buffer.from(process.env.ADMIN_SECRET),
  );

  if (!isMatch) {
    return res.status(403).json({ error: "Senha inválida" });
  }

  next();
};
