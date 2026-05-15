import { prisma } from "../../config/prisma";
import type { loginType, RegisterType } from "./auth.validation";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const JWT_SECRET_KEY = process.env.JWT_SECRET!;
const REFRESH_SECRET_KEY = process.env.REFRESH_SECRET!;
const ACCESS_EXPIRATION = "15m";
const REFRESH_EXPIRATION = "7d";

export const registerUser = async (userInformation: RegisterType) => {
  const { firstName, lastName, email, password, role } = userInformation;

  //on verifie si l'utilisateur existe deja dans la base de données

  const userExists = await prisma.user.findUnique({
    where: {
      email: email,
    },
  });

  if (userExists) {
    throw new Error("L'utilisateur existe déjà");
  }

  //si l'utilisteur n'existe pas alors on hash le mot de passe et on enregistre l'utilisateur dans la base de données

  const hashedPassword = await bcrypt.hash(password, 12);

  const user = await prisma.user.create({
    data: {
      firstName,
      lastName,
      email,
      password: hashedPassword,
      role,
    },
  });

  const userResponse = {
    id: user.id,
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    role: user.role,
  };

  return userResponse;
};

export const loginUser = async (userInformation: loginType) => {
  const { email, password } = userInformation;

  //on verifie si l'utilisateur existe dans la base de données

  const user = await prisma.user.findUnique({
    where: {
      email: email,
    },
  });

  if (!user) {
    throw new Error("Identifiants invalides");
  }

  //si l'utilisateur existe alors on compare le mot de passe hashé avec le mot de passe fourni

  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid) {
    throw new Error("Identifiants invalides");
  }

  //on creer le token d'authentification et on le retourne à l'utilisateur

  const accessToken = jwt.sign(
    { userId: user.id, role: user.role },
    JWT_SECRET_KEY,
    { expiresIn: ACCESS_EXPIRATION },
  );

  const refreshToken = jwt.sign({ userId: user.id }, REFRESH_SECRET_KEY, {
    expiresIn: REFRESH_EXPIRATION,
  });

  //on peut aussi stocker le refresh token dans la base de données pour pouvoir le révoquer si besoin
  await prisma.refreshToken.create({
    data: {
      token: refreshToken,
      userId: user.id,
      expiresAt: new Date(
        Date.now() + parseInt(REFRESH_EXPIRATION) * 24 * 60 * 60 * 1000,
      ),
    },
  });

  const userResponse = {
    accessToken,
    refreshToken,
  };

  return userResponse;
};

export const validateRefreshToken = async (token: string) => {
  try {
    //on verifie si le token de rafraichissement est valide
    const decoded = jwt.verify(token, REFRESH_SECRET_KEY) as { userId: string };
    const userId = decoded.userId;

    //on verifie si le token de rafraichissement existe dans la base de données
    const storedToken = await prisma.refreshToken.findUnique({
      where: {
        token,
      },
    });

    if (!storedToken) {
      throw new Error("Token de rafraîchissement invalide");
    }

    //si le token est valide alors on genere un nouveau token d'accès
    const user = await prisma.user.findUnique({
      where: {
        id: userId,
      },
    });

    if (!user) {
      throw new Error("Utilisateur non trouvé");
    } else {
      const accessToken = jwt.sign(
        { userId: user.id, role: user.role },
        JWT_SECRET_KEY,
        { expiresIn: ACCESS_EXPIRATION },
      );
      return { accessToken, user: { id: user.id, role: user.role } };
    }
  } catch (error) {
    throw new Error("Token de rafraîchissement invalide");
  }
};

export const logoutUser = async (token: string) => {
  try {
    //supprime le token de rafraichissement de la base de données pour révoquer l'accès
    await prisma.refreshToken.delete({
      where: {
        token,
      },
    });
  } catch (error) {
    throw new Error("Erreur lors de la déconnexion");
  }
};
