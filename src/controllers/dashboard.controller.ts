import { ActivityAction, PrismaClient } from "@prisma/client";
import { Request, Response } from "express";
import moment from "moment";

const prisma = new PrismaClient();

export const getCountStatusTask = async (req: Request, res: Response) => {
  try {
    const onProgress = await prisma.tasks.count({
      where: {
        deleted_at: null,
        status: "on_progress",
      },
    });
    const toDo = await prisma.tasks.count({
      where: {
        deleted_at: null,
        status: "to_do",
      },
    });
    const success = await prisma.tasks.count({
      where: {
        deleted_at: null,
        status: "success",
      },
    });
    res.status(2000).json({
      message: "Succes get data",
      data: {
        to_do: toDo,
        on_progress: onProgress,
        success: success,
      },
    });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const getCountTaskEveryUser = async (req: Request, res: Response) => {
  try {
    const data = await prisma.users.findMany({
      where: {
        deleted_at: null,
        is_manager: false,
      },
      select: {
        id: true,
        username: true,
        _count: {
          select: {
            tasks: {
              where: {
                deleted_at: null,
              },
            },
          },
        },
      },
    });

    res.status(2000).json({
      message: "Succes get data",
      data: data,
    });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};
