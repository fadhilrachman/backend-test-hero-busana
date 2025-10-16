import { Router } from "express";
import { getListTaskLog } from "../controllers/task-log.controller";

const router = Router();

router.get("/task-log", getListTaskLog);

export default router;
