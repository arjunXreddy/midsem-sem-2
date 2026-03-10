//url : http://localhost:3000/
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiClient } from "@/lib/axios-instance";
import { Blog } from "../comp/blog"

interface blog {
    title : string,
    content : string
} 

export const Home = () => {
    const navigate = useNavigate();
    const [blogs,setBlogs] = useState([]);
    const [errorMessage,setErrorMessage] = useState("");
    const [isloading,setIsLoading] = useState(false)


    useEffect(()=> {
        const ShowBlog = async () => {
            try {
              const response = await apiClient.get("/")
              setBlogs(response.data.blogs);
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
            {
                blogs.map((blog : blog) => <Blog title = {blog.title} content = {blog.content}/>)
            }
        </div>
    )
} 