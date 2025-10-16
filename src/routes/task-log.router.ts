import { Router } from "express";
import { getListTaskLog } from "../controllers/task-log.controller";

const router = Router();

router.get("/manager/task-log", getListTaskLog);

export default router;
