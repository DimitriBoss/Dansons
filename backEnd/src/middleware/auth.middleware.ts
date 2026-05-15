import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

declare global {
  namespace Express {
    interface Request {
      user: {
        userId: string;
        role: string;
      };
    }
  }
}

const JWT_SECRET_KEY = process.env.JWT_SECRET!;

export const authMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Token manquant ou format invalide",
      });
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
      return res
        .status(401)
        .json({ message: "Token d'authentification manquant" });
    }

    // Ici, vous pouvez ajouter la logique pour vérifier le token d'authentification
    // vérifier le JWT
    const decoded = jwt.verify(token, JWT_SECRET_KEY) as {
      userId: string;
      role: string;
    };

    // ajouter l'utilisateur dans la requête
    req.user = decoded;

    next();
  } catch (error) {
    return res
      .status(401)
      .json({ message: "Token d'authentification invalide" });
  }
};
