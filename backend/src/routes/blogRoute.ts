import { Router } from "express";
import { register, login } from "../controller/authController";
import { AllBlog,CreateBlog,BlogById } from "../controller/blogController";
import { AuthMidd } from "../utils/midd";
interface cusReq extends Request{
    userId : string
}


const router = Router();

router.get("/",AllBlog);
router.get("/blog/:blogid",BlogById);
router.post("/create",AuthMidd,CreateBlog)

export default router;