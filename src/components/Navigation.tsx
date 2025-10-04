import { NavLink } from "react-router-dom";
import { Home, BarChart3, GitBranch, BookOpen, Calculator, Gamepad2, Users } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { to: "/home", label: "Mission Hub", icon: Home },
  { to: "/dashboard", label: "Analytics", icon: BarChart3 },
  { to: "/process", label: "Process Flow", icon: GitBranch },
  { to: "/library", label: "Library", icon: BookOpen },
  { to: "/calculator", label: "Calculator", icon: Calculator },
  { to: "/game", label: "Recycling Game", icon: Gamepad2 },
  { to: "/contact", label: "Contact", icon: Users },
];

export const Navigation = () => {
  return (
    <nav className="glass-panel fixed top-4 left-1/2 -translate-x-1/2 z-50 px-6 py-3 animate-fade-in w-auto">
      <ul className="flex gap-6">
        {navItems.map((item) => (
          <li key={item.to}>
            <NavLink
              to={item.to}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-2 text-sm font-medium transition-colors duration-300 hover:text-secondary whitespace-nowrap",
                  isActive ? "text-secondary" : "text-foreground/70"
                )
              }
            >
              <item.icon className="w-4 h-4 flex-shrink-0" />
              <span className="hidden md:inline">{item.label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};

