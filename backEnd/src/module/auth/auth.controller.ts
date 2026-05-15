import type { Request, Response } from "express";
import {
  loginUser,
  registerUser,
  validateRefreshToken,
  logoutUser,
} from "./auth.service";

export const register = async (req: Request, res: Response) => {
  try {
    const user = await registerUser(req.body);
    res.status(201).json({
      message: "Utilisateur enregistré avec succès",
      user,
    });
  } catch (error) {
    res.status(400).json({ message: (error as Error).message });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const userLogged = await loginUser(req.body);
    // on stocke le refresh token dans un cookie httpOnly pour une meilleure sécurité
    res.cookie("refreshToken", userLogged.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    // on retourne uniquement le token d'accès au client, le refresh token est stocké dans le cookie
    res.status(200).json({
      message: "Utilisateur connecté avec succès",
      user: userLogged.accessToken,
    });
  } catch (error) {
    res.status(400).json({ message: (error as Error).message });
  }
};

export const refresh = async (req: Request, res: Response) => {
  try {
    // on récupère le refresh token depuis le cookie
    const refreshToken = req.cookies.refreshToken;

    // si le refresh token n'existe pas, on retourne une erreur
    if (!refreshToken) {
      return res
        .status(401)
        .json({ message: "Token de rafraîchissement manquant" });
    }

    // on génère un nouveau token d'accès en utilisant le refresh token
    const newTokens = await validateRefreshToken(refreshToken);

    // on retourne le nouveau token d'accès au client
    res.status(200).json({
      message: "Token d'accès rafraîchi avec succès",
      user: newTokens.accessToken,
    });
  } catch (error) {
    res.status(401).json({ message: (error as Error).message });
  }
};

export const logout = async (req: Request, res: Response) => {
  try {
    const refreshToken = req.cookies.refreshToken;
    await logoutUser(refreshToken);
    if (refreshToken === undefined) {
      return res
        .status(400)
        .json({ message: "Token de rafraîchissement manquant" });
    }
    res.clearCookie("refreshToken");
    res.status(200).json({ message: "Déconnexion réussie" });
  } catch (error) {
    res.status(401).json({ message: (error as Error).message });
  }
};
