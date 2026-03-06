"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, PackageSearch, ClipboardList, LogOut } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();
    const router = useRouter();

    const handleLogout = async () => {
        await authClient.signOut();
        router.push("/login");
    };

    return (
        <div className="flex h-screen bg-[#F9FAFB] text-[#111111]">
            {/* Sidebar */}
            <aside className="w-64 bg-[#111111] text-white flex flex-col hidden md:flex shrink-0">
                <div className="h-16 flex items-center px-6 border-b border-gray-800">
                    <span className="text-xl font-bold tracking-tight">
                        EmyFlix <span className="text-xs ml-2 bg-white text-black px-2 py-0.5 rounded-full font-bold uppercase tracking-widest">Admin</span>
                    </span>
                </div>

                <nav className="flex-1 py-6 px-4 space-y-2">
                    <Link
                        href="/admin"
                        className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ${pathname === "/admin" ? "bg-white/10 text-white" : "text-gray-400 hover:text-white hover:bg-white/5"
                            }`}
                    >
                        <LayoutDashboard className="w-5 h-5" />
                        Dashboard
                    </Link>
                    <Link
                        href="/admin/produtos"
                        className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ${pathname.includes("/admin/produtos") ? "bg-white/10 text-white" : "text-gray-400 hover:text-white hover:bg-white/5"
                            }`}
                    >
                        <PackageSearch className="w-5 h-5" />
                        Produtos
                    </Link>
                    <Link
                        href="/admin/pedidos"
                        className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ${pathname.includes("/admin/pedidos") ? "bg-white/10 text-white" : "text-gray-400 hover:text-white hover:bg-white/5"
                            }`}
                    >
                        <ClipboardList className="w-5 h-5" />
                        Pedidos
                    </Link>
                </nav>

                <div className="p-4 border-t border-gray-800 space-y-2">
                    <Link href="/" className="flex items-center justify-center w-full rounded-lg bg-white/10 px-4 py-2 font-medium text-white hover:bg-white/20 transition-colors">
                        Ver Loja
                    </Link>
                    <button onClick={handleLogout} className="flex grid-cols-1 items-center justify-center w-full rounded-lg px-4 py-2 font-medium text-gray-400 hover:text-red-400 transition-colors">
                        <LogOut className="w-4 h-4 mr-2" /> Sair
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col overflow-hidden">
                {/* Mobile Header */}
                <header className="h-16 bg-[#111111] text-white flex md:hidden items-center justify-between px-4">
                    <span className="text-lg font-bold tracking-tight">EmyFlix Admin</span>
                    <button className="p-2 -mr-2"><span className="sr-only">Menu</span>🍔</button>
                </header>

                {/* Content Box */}
                <div className="flex-1 overflow-auto p-4 md:p-8">
                    {children}
                </div>
            </main>
        </div>
    );
}
