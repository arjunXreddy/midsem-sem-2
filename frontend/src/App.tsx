import "./index.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Signin } from "./components/pages/Signin";
import { Signup } from "./components/pages/Signup";
import { Home } from "./components/pages/Home";


export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/auth/login" element={<Signin />} />
        <Route path="/auth/signup" element={<Signup />} />
        <Route path = "/" element={<Home/>}/>

        {/* Enter other Routes in here */}
        
        <Route path="*" element={<div className="p-6">Page not found</div>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
