import { Router } from "express";
import {
  getListEmployees,
  postCreateEmployee,
  putUpdateEmployee,
  deleteEmployee,
} from "../controllers/user.controller";

const router = Router();

router.get("/employee", getListEmployees);
router.post("/employee", postCreateEmployee);
router.put("/employee/:user_id", putUpdateEmployee);
router.delete("/employee/:user_id", deleteEmployee);

export default router;
