import { ActivityAction, PrismaClient } from "@prisma/client";
import { Request, Response } from "express";
import moment from "moment";

const prisma = new PrismaClient();

export const getListTaskLog = async (req: Request, res: Response) => {
  const { task_id } = req.params;
  try {
    const data = await prisma.task_logs.findMany({
      where: {
        deleted_at: null,
        task_id,
      },
      orderBy: {
        action_date: "desc",
      },
      include: {
        user: true,
      },
    });

    return res.status(200).json({ message: "Success get task log", data });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};
