import type { Request, Response } from "express";
import { prisma } from "../../db";
import { BlogSchema } from "../utils/type";
import { number } from "zod";
interface cusReq extends Request{
    userId : string
}




export const AllBlog = async (req : Request,res : Response) => {
    const blogs = await prisma.blog.findMany();
    if(!blogs){
        return res.status(400).json({
            message : "Something went wrong"
        })
    }
    return res.status(200).json({
        data : blogs
    })
} 

export const BlogById = async ( req : Request, res : Response) => {
    const blogid = req.params.blogid;
    const blogId = Number(blogid);
    if(!blogid){
        return res.status(400).json({
            message : "something went Wrong"
        })
    }
    const blog = await prisma.blog.findFirst({where : {id : blogId}})
    return res.status(200).json({
        data : blog
    })
}

export const CreateBlog = async (req : cusReq , res : Response) => {
    const {data,success,error} = BlogSchema.safeParse(req.body);
    if(!success){
        return res.status(400).json({message : error.message});
    }
    const {title , content} = data;
    const userId = Number(req.userId);
    const blog = await prisma.blog.create({
        data : { title, content,userId}
    })
    return res.status(200).json({
        message : "Created Successful",
        data : blog
    })
    
}