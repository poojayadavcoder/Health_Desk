import "@fontsource/inter";          // Default weight
import "@fontsource/inter/400.css";  // Regular
import "@fontsource/inter/600.css";  // Semi-bold
import "@fontsource/inter/700.css";  // Bold

import "@fontsource/sora";        // Default weight
import "@fontsource/sora/400.css";
import "@fontsource/sora/600.css";

import "@fontsource/poppins";     // Default weight
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/600.css";
import { Outlet } from "react-router-dom";
import Header from "./components/Header";



export default function App() {
  return (
    <div>
      <Header/>
       <Outlet />
    </div>
  )
}

