import { NavLink } from "./NavLink";
import { FileCheck, Shield } from "lucide-react";

const Navigation = () => {
  return (
    <nav className="glass-card px-2 py-1.5 rounded-2xl inline-flex gap-2 animate-fade-in">
      <NavLink
        to="/"
        className="flex items-center gap-2 px-6 py-2.5 rounded-xl transition-all duration-300 text-muted-foreground hover:text-foreground"
        activeClassName="bg-primary text-primary-foreground shadow-lg shadow-primary/30"
      >
        <FileCheck className="w-4 h-4" />
        <span className="font-medium">Issue Certificate</span>
      </NavLink>
      <NavLink
        to="/verify"
        className="flex items-center gap-2 px-6 py-2.5 rounded-xl transition-all duration-300 text-muted-foreground hover:text-foreground"
        activeClassName="bg-primary text-primary-foreground shadow-lg shadow-primary/30"
      >
        <Shield className="w-4 h-4" />
        <span className="font-medium">Verify Certificate</span>
      </NavLink>
    </nav>
  );
};

export default Navigation;
