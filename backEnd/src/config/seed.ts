import type { RegisterType } from "../module/auth/auth.validation";
import { prisma } from "./prisma";
import bcrypt from "bcrypt";

// seed.ts
const users: RegisterType[] = [
  {
    email: "dimitricrepin2@gmail.com",
    password: "Leplusriche1@",
    firstName: "Dimitri",
    lastName: "AGOSSOU",
    role: "PROFESSOR",
  },
  {
    email: "marie.danseuse@gmail.com",
    password: "Danse123@!",
    firstName: "Marie",
    lastName: "KOFFI",
    role: "CLIENT",
  },
  {
    email: "prof.amine@yahoo.fr",
    password: "Prof2026@!",
    firstName: "Amine",
    lastName: "TOUATI",
    role: "PROFESSOR",
  },
  {
    email: "sophie.bouger@gmail.com",
    password: "Salsa45@!",
    firstName: "Sophie",
    lastName: "DABO",
    role: "CLIENT",
  },
  {
    email: "kader.chore@gmail.com",
    password: "Choreo1@!",
    firstName: "Kader",
    lastName: "ZANOU",
    role: "PROFESSOR",
  },
  {
    email: "fatou.dance@gmail.com",
    password: "AfroBeat2@",
    firstName: "Fatou",
    lastName: "TRAORE",
    role: "CLIENT",
  },
  {
    email: "lucas.profdanse@gmail.com",
    password: "HipHop3@!",
    firstName: "Lucas",
    lastName: "MEWO",
    role: "PROFESSOR",
  },
  {
    email: "ina.client@gmail.com",
    password: "InaDance4@",
    firstName: "Ina",
    lastName: "GNANHI",
    role: "CLIENT",
  },
];

for (const user of users) {
  await prisma.user.create({
    data: {
      email: user.email,
      password: await bcrypt.hash(user.password, 12),
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
    },
  });
}
