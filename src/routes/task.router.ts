import { Router } from "express";
import {
  deleteTask,
  getListTask,
  patchUpdateTask,
  postCreateTask,
} from "../controllers/task.controller";

const router = Router();

router.post("/task", postCreateTask);
router.get("/task", getListTask);
router.patch("/task/:task_id", patchUpdateTask);
router.delete("/task/:task_id", deleteTask);

export default router;
