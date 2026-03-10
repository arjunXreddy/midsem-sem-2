import "./index.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Signin } from "./components/pages/Signin";
import { Signup } from "./components/pages/Signup";
import { Home } from "./components/pages/Home";
import { CreateBlog } from "./components/pages/CreateBlog";
import { BlogId } from "./components/pages/GetBlog";


export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/auth/login" element={<Signin />} />
        <Route path="/auth/signup" element={<Signup />} />
        <Route path = "/" element={<Home/>}/>
        <Route path = "/create" element = {<CreateBlog/>}/>
        <Route path = "blog/:userId" element = {<BlogId/>}/>

        {/* Enter other Routes in here */}
        
        <Route path="*" element={<div className="p-6">Page not found</div>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
