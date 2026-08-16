import { type FC } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "@/context/AuthContext/useAuth";
import { FileText, Archive, PlusCircle, User, Tags } from "lucide-react";

export const Navbar: FC = () => {
  const { currentUser } = useAuth();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      {/* NAVBAR ESCRITORIO */}
      <header className="hidden md:flex items-center justify-between bg-slate-900 text-white px-6 py-4 shadow-md sticky top-0 z-40 w-full border-b border-slate-800">
        <Link to="/" className="flex items-center gap-2">
          <div className="bg-indigo-600 p-2 rounded-lg">
            <FileText className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-xl font-bold tracking-wide">Ensolvers Notes</h1>
        </Link>

        {/* Links de navegación principales */}
        <nav className="flex items-center gap-2 bg-slate-800/80 p-1.5 rounded-xl border border-slate-700">
          <Link
            to="/"
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              isActive("/")
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-slate-400 hover:text-white hover:bg-slate-700/50"
            }`}
          >
            <FileText className="w-4 h-4" />
            Active Notes
          </Link>

          <Link
            to="/archived"
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              isActive("/archived")
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-slate-400 hover:text-white hover:bg-slate-700/50"
            }`}
          >
            <Archive className="w-4 h-4" />
            Archived
          </Link>

          <Link
            to="/categories"
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              isActive("/categories")
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-slate-400 hover:text-white hover:bg-slate-700/50"
            }`}
          >
            <Tags className="w-4 h-4" />
            Categories
          </Link>
        </nav>

        {/* Acciones del lado derecho */}
        <div className="flex items-center gap-4">
          {/* BOTÓN DESKTOP CONVERTIDO EN LINK */}
          <Link
            to="/create-note"
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg font-medium text-sm transition-colors shadow-sm"
          >
            <PlusCircle className="w-4 h-4" />
            New Note
          </Link>

          <Link
            to="/profile"
            className={`flex items-center gap-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 px-3 py-2 rounded-lg text-sm transition-colors ${
              isActive("/profile") ? "border-indigo-500 bg-slate-800" : ""
            }`}
          >
            <User className="w-4 h-4 text-indigo-400" />
            <span className="font-medium">
              {currentUser
                ? `${currentUser.name} ${currentUser.lastName}`
                : "Perfil"}
            </span>
          </Link>
        </div>
      </header>

      {/* NAVBAR MÓVIL */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-slate-900 border-t border-slate-800 px-4 py-2 z-40 flex items-center justify-around shadow-lg">
        <Link
          to="/"
          className={`flex flex-col items-center gap-1 text-xs font-medium transition-colors ${
            isActive("/") ? "text-indigo-400" : "text-slate-400"
          }`}
        >
          <FileText className="w-5 h-5" />
           Actives
        </Link>

        <Link
          to="/archived"
          className={`flex flex-col items-center gap-1 text-xs font-medium transition-colors ${
            isActive("/archived") ? "text-indigo-400" : "text-slate-400"
          }`}
        >
          <Archive className="w-5 h-5" />
          Archived
        </Link>

        {/* BOTÓN MÓVIL CONVERTIDO EN LINK */}
        <Link
          to="/notes/create"
          className="bg-indigo-600 text-white p-3 rounded-full -mt-6 shadow-lg hover:bg-indigo-500 transition-all border-4 border-slate-950 flex items-center justify-center"
        >
          <PlusCircle className="w-6 h-6" />
        </Link>

        <Link
          to="/categories"
          className={`flex flex-col items-center gap-1 text-xs font-medium transition-colors ${
            isActive("/categories") ? "text-indigo-400" : "text-slate-400"
          }`}
        >
          <Tags className="w-5 h-5" />
          Categories
        </Link>

        <Link
          to="/profile"
          className={`flex flex-col items-center gap-1 text-xs font-medium transition-colors ${
            isActive("/profile") ? "text-indigo-400" : "text-slate-400"
          }`}
        >
          <User className="w-5 h-5" />
          Profile
        </Link>
      </nav>
    </>
  );
};
