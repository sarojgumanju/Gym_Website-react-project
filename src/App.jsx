import { BrowserRouter, Route, Routes } from "react-router-dom"
import "./App.css";
import { Footer,  Navbar} from "./components";
import Home from "./Home/Home";



function App() {
  
  return (
    
    <BrowserRouter >
      <Navbar />
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="*" element={<p>404- Page Not found</p>} />
      </Routes>
       
      <Footer /> 
    </BrowserRouter>
       
     
   
  );
}

export default App;
