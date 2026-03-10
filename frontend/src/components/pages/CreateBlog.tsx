// url : http://localhost:3000/Create
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiClient } from "@/lib/axios-instance";
import { Blog } from "../comp/blog"


export const CreateBlog = () => {
    const [title,setTitel] = useState("");
    const [content,setContent] = useState("");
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
        </div>
    )
} 

