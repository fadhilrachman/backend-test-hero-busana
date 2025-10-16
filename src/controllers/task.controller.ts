import { ActivityAction, PrismaClient } from "@prisma/client";
import { Request, Response } from "express";
import moment from "moment";

const prisma = new PrismaClient();

export const getListTask = async (req: Request, res: Response) => {
  const { user_id, status } = req.query;
  try {
    const filter: any = { deleted_at: null };
    if (user_id) filter.user_id = user_id;

    if (status) filter.status = status;

    const data = await prisma.tasks.findMany({
      where: filter,
      orderBy: {
        position: "desc",
      },
      select: {
        id: true,
        name: true,
        status: true,
        due_date: true,
        description: true,
        user: {
          select: {
            id: true,
            email: true,
            username: true,
          },
        },
      },
    });

    res.status(200).json({ message: "Success get task", data });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const postCreateTask = async (req: Request, res: Response) => {
  const { name, description, status, user_id, due_date } = req.body;
  try {
    const countTask = await prisma.tasks.count({ where: { deleted_at: null } });
    await prisma.$transaction(async (pm) => {
      const task = await pm.tasks.create({
        data: {
          name,
          description,
          position: countTask + 1,
          status,
          user_id,
          due_date,
        },
      });
      await pm.task_logs.create({
        data: {
          action: "create",
          task_id: task.id,
          user_id,
        },
      });
    });

    res.status(201).json({ message: "Success create task" });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const patchUpdateTask = async (req: Request, res: Response) => {
  const { task_id } = req.params;
  const { name, description, status, user_id, due_date, manager_id, position } =
    req.body;
  const actionList = {
    status: "change_status",
    user_id: "change_assign",
    due_date: "change_due_date",
  };

  try {
    await prisma.$transaction(async (pm) => {
      const task = await pm.tasks.update({
        where: {
          id: task_id,
        },
        data: {
          name,
          description,
          user_id,
          due_date,
          position,
        },
      });
      if (due_date || status || user_id) {
        await pm.task_logs.create({
          data: {
            action: actionList[
              due_date ? "due_date" : status ? "status" : "user_id"
            ] as ActivityAction,
            task_id: task.id,
            from_value: due_date || status || user_id,
            after_value: String(
              task[due_date ? "due_date" : status ? "status" : "user_id"]
            ),
            user_id: manager_id,
          },
        });
      }
    });
    res.status(200).json({ message: "Success update task" });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const deleteTask = async (req: Request, res: Response) => {
  const { task_id } = req.params;
  try {
    await prisma.tasks.update({
      where: {
        id: task_id,
      },
      data: {
        deleted_at: new Date(),
      },
    });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};
