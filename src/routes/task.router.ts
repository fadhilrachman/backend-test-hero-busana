import { Router } from "express";
import {
  deleteTask,
  getListTask,
  patchUpdateTask,
  postCreateTask,
} from "../controllers/task.controller";

const router = Router();

router.post("/manager/task", postCreateTask);
router.get("/manager/task", getListTask);
router.patch("/manager/task/:task_id", patchUpdateTask);
router.delete("/manager/task/:task_id", deleteTask);

export default router;
