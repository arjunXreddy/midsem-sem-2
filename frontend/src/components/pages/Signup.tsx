// url : http://localhost:3000/signup
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiClient } from "@/lib/axios-instance";
import { Section } from "lucide-react";

interface SignupResponse {
  message: string;
  user: {
    id: number;
    email: string;
  };
}


export const Signup =  () => {
    const navigate = useNavigate();

    const [name,setName] = useState("");
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");


    async function handleClick() {
        setIsLoading(true);
        setErrorMessage("");
    
        try {
          const response = await apiClient.post<SignupResponse>("/auth/signup", {
            name,
            email,
            password,
          });
          navigate("/auth/login");
        } catch {
          setErrorMessage("Signup failed. Please check your credentials.");
        } finally {
          setIsLoading(false);
        }
    }

    return (
        <div className="mx-auto max-w-md space-y-4">   
            <h1 className="text-2xl font-semibold">SignUp</h1>
            <input 
            type="name"
            value={name}
            onChange={event => setName(event.target.value)}
            placeholder="name"
            className="w-full rounded border p-2"/>
            
            
            <input type="email" 
            value={email}
            onChange={event => setEmail(event.target.value)}
            placeholder="Email"
            className="w-full rounded border p-2"/>

            <input type="password" 
            value = {password}
            onChange={event => setPassword(event.target.value)}
            placeholder="password"
            className="w-full rounded border p-2"/>


            <button
            type="button"
            onClick={handleClick}
            disabled={isLoading}
            className="rounded bg-black px-4 py-2 text-white disabled:opacity-60 cursor-pointer"
            >
            {isLoading ? "Signing in..." : "Sign up"}
            </button>

            {errorMessage ? <p className="text-sm text-red-600">{errorMessage}</p> : null}
        </div>
    )
}