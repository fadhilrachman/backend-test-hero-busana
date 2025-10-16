import { ActivityAction, PrismaClient } from "@prisma/client";
import { Request, Response } from "express";
import { createPagination } from "../lib/helper";

const prisma = new PrismaClient();

export const getListEmployees = async (req: Request, res: Response) => {
  try {
    const { page, per_page, skip, take } = req.query;

    const count = await prisma.users.count({
      where: {
        deleted_at: null,
      },
    });
    const data = await prisma.users.findMany({
      where: {
        deleted_at: null,
      },
      orderBy: { created_at: "desc" },
      skip: Number(skip),
      take: Number(take),
    });
    const pagination = createPagination({
      page: Number(page),
      per_page: Number(per_page),
      total_data: count,
    });
    return res
      .status(200)
      .json({ message: "Success get employee", data, pagination });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};
export const postCreateEmployee = async (req: Request, res: Response) => {
  const { username, email } = req.body;
  try {
    await prisma.users.create({
      data: {
        username,
        email,
        is_manager: false,
      },
    });
    res.status(201).json({ message: "Success create employee" });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const putUpdateEmployee = async (req: Request, res: Response) => {
  const { user_id } = req.params;
  const { username, email } = req.body;
  try {
    await prisma.users.update({
      where: {
        id: user_id,
      },
      data: {
        username,
        email,
      },
    });
    res.status(201).json({ message: "Success update employee" });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const deleteEmployee = async (req: Request, res: Response) => {
  const { user_id } = req.params;
  const { username, email } = req.body;
  try {
    await prisma.users.update({
      where: {
        id: user_id,
      },
      data: {
        deleted_at: new Date(),
      },
    });
    res.status(201).json({ message: "Success delete employee" });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};
