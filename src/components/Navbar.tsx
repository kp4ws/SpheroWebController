import { Link } from "react-router-dom";

export default function NavBar() {
    return (
        <nav className="flex-col gap-4 bg-background-secondary p-6"> 
            <div className="font-bold text-xl">Sphero Web Controller</div>
            <div className="flex justify-start gap-2">
                <Link to="/">Home</Link>
                <Link to="/dashboard">Dashboard</Link>
            </div>
        </nav>
    );
}