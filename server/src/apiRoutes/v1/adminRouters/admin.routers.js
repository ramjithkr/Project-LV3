import e from "express";
import { pendingUsers } from "../../../controllers/adminControllers/admin.controller.js";

const router = e.Router();

router.get("/pending-users", pendingUsers);

export default router;
