import { Router } from "express";
import authRoute from "./authRoute";
import blogRoute from "./blogRoute";

const router = Router();

router.use("/auth", authRoute);
router.use("/", blogRoute);

export default router;