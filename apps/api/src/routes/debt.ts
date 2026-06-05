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

// Get debt items for a team
router.get("/team/:teamId", async (req: AuthRequest, res) => {
  let { teamId } = req.params;
  if (Array.isArray(teamId)) {
    teamId = teamId[0]; // or handle as needed
  }

  const items = await prisma.debtItem.findMany({
    where: { teamId },
    orderBy: { createdAt: "desc" },
  });

  res.json(items);
});

// Create debt item
router.post("/team/:teamId", async (req: AuthRequest, res) => {
  let { teamId } = req.params;
  if (Array.isArray(teamId)) {
    teamId = teamId[0]; // Use the first value if it's an array
  }
  const { title, description, impact, effort, area } = req.body;

  const item = await prisma.debtItem.create({
    data: {
      teamId,
      title,
      description,
      impact,
      effort,
      area,
    },
  });

  res.json(item);
});

// Update status / fields
router.patch("/:id", async (req: AuthRequest, res) => {
  let { id } = req.params;
  if (Array.isArray(id)) {
    id = id[0]; // Use the first value if it's an array
  }
  const { status, title, description, impact, effort, area } = req.body;

  const item = await prisma.debtItem.update({
    where: { id },
    data: { status, title, description, impact, effort, area },
  });

  res.json(item);
});

router.delete("/:id", async (req: AuthRequest, res) => {
  let { id } = req.params;
  if (Array.isArray(id)) {
    id = id[0]; // Use the first value if it's an array
  }

  await prisma.debtItem.delete({
    where: { id },
  });

  res.json({ success: true });
});


export default router;