import { Router } from "express";
import { PrismaClient } from "@prisma/client";
import { requireAuth, AuthRequest } from "../middleware/auth";
import { PrismaPg } from "@prisma/adapter-pg";

const router = Router();
const prisma = new PrismaClient({
  adapter: new PrismaPg({
    connectionString: process.env.DATABASE_URL!,
  }),
});

router.use(requireAuth);

router.get("/", async (req: AuthRequest, res) => {
  const teams = await prisma.teamMember.findMany({
    where: { userId: req.userId },
    include: { team: true },
  });

  res.json(teams.map((tm) => tm.team));
});

router.post("/", async (req: AuthRequest, res) => {
  const { name } = req.body;

  const team = await prisma.team.create({
    data: {
      name,
      members: {
        create: {
          userId: req.userId!,
          role: "owner",
        },
      },
    },
  });

  res.json(team);
});

export default router;