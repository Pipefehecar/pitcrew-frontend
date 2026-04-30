import { NavLink } from "react-router-dom";
import ProviderSelector from "./ProviderSelector";

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `px-4 py-2 rounded-md text-sm font-medium transition-colors ${
    isActive
      ? "bg-pit-red text-white"
      : "text-pit-text-dim hover:text-pit-text hover:bg-pit-panel-hover"
  }`;

export default function TopBar() {
  return (
    <header className="border-b border-pit-border bg-pit-panel/80 backdrop-blur-sm">
      <div className="flex items-center justify-between px-6 py-3">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-pit-red animate-pulse" />
            <span className="font-bold tracking-wide text-pit-text">
              PIT<span className="text-pit-red">CREW</span>
            </span>
            <span className="text-xs text-pit-text-dim ml-1">/ GT7</span>
          </div>
          <nav className="flex items-center gap-2">
            <NavLink to="/" className={navLinkClass} end>
              Chat
            </NavLink>
            <NavLink to="/feed" className={navLinkClass}>
              Feed
            </NavLink>
            <NavLink to="/library" className={navLinkClass}>
              Biblioteca
            </NavLink>
          </nav>
        </div>
        <ProviderSelector />
      </div>
    </header>
  );
}
