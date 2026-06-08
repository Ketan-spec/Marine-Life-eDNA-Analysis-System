import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { fetchProfile, type UserProfile } from "../services/api";

// Utility for tailwind classes
export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export default function Layout() {
    const location = useLocation();
    const navigate = useNavigate();
    const { logout } = useAuth();
    const [profile, setProfile] = useState<UserProfile | null>(null);

    useEffect(() => {
        fetchProfile().then(setProfile).catch(console.error);
    }, []);

    // Theme state
    const [isDarkMode, setIsDarkMode] = useState(() => {
        const stored = localStorage.getItem("darkMode");
        return stored !== null ? JSON.parse(stored) : true;
    });

    useEffect(() => {
        if (isDarkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
        localStorage.setItem("darkMode", JSON.stringify(isDarkMode));
    }, [isDarkMode]);

    const navItems = [
        { name: "Dashboard", path: "/", icon: "dashboard" },
        { name: "Population Health", path: "/population-health", icon: "groups" },
        { name: "Air Quality Map", path: "/air-quality-map", icon: "map" },
        { name: "Analytics", path: "/analytics", icon: "analytics" },
        { name: "Alerts", path: "/alerts", icon: "notifications" },
        { name: "Settings", path: "/settings", icon: "settings" },
    ];

    return (
        <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-[#1a1d29] font-display text-slate-900 dark:text-slate-100 antialiased transition-colors duration-300">
            {/* Sidebar */}
            <aside className="w-64 flex-shrink-0 border-r border-slate-200 dark:border-white/5 bg-white dark:bg-[#1a1d29] flex flex-col justify-between transition-colors duration-300">
                <div className="p-6">
                    <div className="flex flex-col mb-8">
                        <h1 className="text-primary text-xl font-bold tracking-tight">LungGuard AI</h1>
                        <p className="text-slate-500 dark:text-slate-400 text-xs font-medium uppercase tracking-wider">Med-Tech SaaS</p>
                    </div>
                    <nav className="space-y-1">
                        {navItems.map((item) => {
                            const isActive = location.pathname === item.path;
                            return (
                                <Link
                                    key={item.name}
                                    to={item.path}
                                    className={cn(
                                        "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all font-medium",
                                        isActive
                                            ? "bg-primary/10 dark:bg-primary/20 text-primary dark:text-blue-400 font-semibold"
                                            : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-slate-200"
                                    )}
                                >
                                    <span className="material-symbols-outlined">{item.icon}</span>
                                    <span className="text-sm">{item.name}</span>
                                </Link>
                            );
                        })}
                    </nav>
                </div>
                <div className="p-4 border-t border-slate-100 dark:border-white/5 space-y-4">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary/10 dark:bg-primary/20 border border-primary/20 flex flex-shrink-0 items-center justify-center overflow-hidden">
                            <img className="w-full h-full object-cover" alt="Profile portrait" src={profile?.avatar || profile?.avatar_url || "https://lh3.googleusercontent.com/aida-public/AB6AXuAjy0gbkjfYRlcH9RPxq-M4RziDx6oTlvSxZ3A7qQAeFx_WbUvKPMh8fO63l5mMCVmMJ2gy6tvy1RlZfkeafdX4-bmv9wX4H_EjnyJLEGHjMK8LBiuVHAdX5I4ivaARWNXXy3vqnL71_MqtNYCVj7LSH7pJ7J5UTvh015pu2uHlAnOgPnKo12GqQeMTIbJ6Qdnr5YytBNklQ_34R_QFPo3UT8uob350dqtaL5m4c29OxqHx8e2HSmaSt1JKxeVdK9YJ9xfIPtX5BtI"} />
                        </div>
                        <div className="min-w-0 flex-1">
                            <p className="text-sm font-semibold truncate text-slate-800 dark:text-slate-100">{profile?.name || "Loading..."}</p>
                            <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{profile?.role || "..."}</p>
                        </div>
                        <button
                            onClick={() => { logout(); navigate('/login'); }}
                            className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg transition-colors"
                            title="Sign Out"
                        >
                            <span className="material-symbols-outlined text-[20px]">logout</span>
                        </button>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto relative bg-slate-50/50 dark:bg-[#1a1d29] transition-colors duration-300">
                {/* Top Header */}
                <header className="sticky top-0 z-10 flex items-center justify-between px-8 py-4 bg-white/80 dark:bg-[#1a1d29]/80 backdrop-blur-md border-b border-slate-200 dark:border-white/5 transition-colors duration-300">
                    <div className="flex items-center gap-4 flex-1 max-w-xl">
                        <div className="relative w-full group">
                            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors text-lg">search</span>
                            <input
                                className="w-full bg-slate-100 dark:bg-slate-800/50 border border-transparent dark:border-white/5 focus:border-primary/30 rounded-lg pl-10 pr-4 py-2.5 text-sm ring-offset-background focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-slate-500 text-slate-800 dark:text-slate-100 outline-none shadow-sm dark:shadow-none"
                                placeholder="Search analytics, trends, or patient segments..."
                                type="text"
                            />
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => setIsDarkMode(!isDarkMode)}
                            className="p-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-all focus:outline-none focus:ring-2 focus:ring-primary/50"
                            aria-label="Toggle Dark Mode"
                            title="Toggle Dark Mode"
                        >
                            <span className="material-symbols-outlined">
                                {isDarkMode ? 'light_mode' : 'dark_mode'}
                            </span>
                        </button>

                        <button className="p-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-all focus:outline-none focus:ring-2 focus:ring-primary/50 text-center">
                            <span className="material-symbols-outlined block">help</span>
                        </button>

                        <div className="h-6 w-px bg-slate-200 dark:bg-white/10 mx-1 border-r"></div>

                        <button className="p-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-all relative focus:outline-none focus:ring-2 focus:ring-primary/50 text-center">
                            <span className="material-symbols-outlined block">notifications</span>
                            <span className="absolute top-2.5 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-[#1a1d29] shadow-sm"></span>
                        </button>
                    </div>
                </header>

                {/* Page Content */}
                <div className="mx-auto w-full transition-opacity duration-300">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}
