import { Router } from "express";
import {
  getCountStatusTask,
  getCountTaskEveryUser,
} from "../controllers/dashboard.controller";

const router = Router();

router.get("/dashboard/count", getCountStatusTask);
router.get("/dashboard/count/user", getCountTaskEveryUser);

export default router;
