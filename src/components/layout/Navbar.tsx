"use client";

import { signIn, signOut, useSession } from "next-auth/react";
import { Wallet, LogOut, LogIn } from "lucide-react";
import Image from "next/image";

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <nav className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-xl sticky top-0 z-50">
      <div className="container mx-auto px-4 max-w-6xl h-16 flex items-center justify-between">
        <div className="flex items-center gap-2 text-xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
          <Wallet className="w-6 h-6 text-emerald-400" />
          Spendr
        </div>

        <div>
          {session ? (
            <div className="flex items-center gap-4">
              <div className="hidden sm:flex items-center gap-2 text-sm text-slate-300">
                {session.user?.image && (
                  <Image 
                    src={session.user.image} 
                    alt="User Avatar" 
                    width={32} 
                    height={32} 
                    className="rounded-full ring-2 ring-emerald-500/20"
                  />
                )}
                <span>{session.user?.name}</span>
              </div>
              <button
                onClick={() => signOut()}
                className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 px-4 py-2 rounded-xl transition-all font-medium text-sm border border-slate-700 hover:border-slate-600"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          ) : (
            <button
              onClick={() => signIn("google")}
              className="flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-white px-5 py-2.5 rounded-xl transition-all shadow-lg shadow-emerald-500/20 font-medium text-sm"
            >
              <LogIn className="w-4 h-4" />
              Sign in with Google
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
