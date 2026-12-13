import { BrowserRouter } from "react-router-dom";
import AppRoutes from "@/AppRoutes";
import NavBar from "@/components/Navbar";

function App() {
  

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-background text-foreground">
        <header>
          <NavBar />
        </header>
        <main>
          <AppRoutes />
        </main>
        <footer></footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
