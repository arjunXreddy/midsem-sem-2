// url : http://localhost:3000/Create
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiClient } from "@/lib/axios-instance";
import { Blog } from "../comp/blog"


export const CreateBlog = () => {
    const [title,setTitel] = useState("");
    const [content,setContent] = useState("");
    const [done,setDone] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    async function handleClick() {
        const token = localStorage.token;
        try {
          const response = await apiClient.post("/create", {
            Headers : {
                token : `Beare ${token}`
            }
        })
        setDone(true);
        } catch {
          setErrorMessage("failed");
        } finally {
          setIsLoading(false);
        }
      }


    return (
        <div className="mx-auto max-w-md space-y-4">   
            <h1 className="text-2xl font-semibold">SignUp</h1>
            <input 
            type="titel"
            value={title}
            onChange={event => setTitel(event.target.value)}
            placeholder="name"
            className="w-full rounded border p-2"/>
            
            
            <input type="email" 
            value={content}
            onChange={event => setContent(event.target.value)}
            placeholder="Email"
            className="w-full rounded border p-2"/>
            <button
            type="button"
            onClick={handleClick}
            className="rounded bg-black px-4 py-2 text-white disabled:opacity-60 cursor-pointer"
            ></button>
            {done ? <div>
            <Blog title = {blog.title} content = {blog.content}/>
        </div> : null}
        </div>
    )
} 

