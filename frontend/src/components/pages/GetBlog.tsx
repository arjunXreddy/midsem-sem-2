//url : http://localhost:3000/blog/1
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiClient } from "@/lib/axios-instance";
import { Blog } from "../comp/blog"

interface blog {
    title : string,
    content : string
} 

export const BlogId = () => {
    const navigate = useNavigate();
    const [blog,setBlog] = useState({});
    const [errorMessage,setErrorMessage] = useState("");
    const [isloading,setIsLoading] = useState(false)


    useEffect(()=> {
        const ShowBlog = async () => {
            try {
              const response = await apiClient.get(`/blog`)
              setBlog(response.data.blog);
            } catch {
              setErrorMessage("Login failed. Please check your credentials.");
            } finally {
              setIsLoading(false);
            }
        }
        ShowBlog();
    },[])
    return(
        <div>
            <Blog title = {blog.title} content = {blog.content}/>
        </div>
    )
} 