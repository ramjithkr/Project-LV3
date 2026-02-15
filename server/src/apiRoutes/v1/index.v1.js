import express from "express";
import userAuthRouter from "./userRouters/user.auth.routers.js";
import adminAuthRouter from "./adminRouters/admin.auth.routers.js";
import { authLimiter } from "../../middlewares/rateLimit.middleware.js";
import AdminRouter from "./adminRouters/admin.routers.js";

const v1Router = express.Router();

v1Router.use("/user", authLimiter, userAuthRouter);
v1Router.use("/admin", adminAuthRouter);
v1Router.use("/admin", AdminRouter);

export default v1Router;
