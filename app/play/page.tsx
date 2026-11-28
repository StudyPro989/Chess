'use client';

import { Sidebar, MobileNav } from '@/components/navigation/Sidebar';
import { ChessPractice } from '@/components/chessboard/ChessPractice';

export default function PlayPage() {
  return <div className="min-h-screen bg-[#0b0e11]"><Sidebar /><MobileNav /><main className="pb-24 lg:ml-64 lg:pb-8"><header className="flex h-20 items-center border-b border-white/[0.07] px-6 lg:px-8"><div><p class="text-xs font-bold uppercase tracking-[.2em] text-emerald-400">Practice</p><h1 className="mt-1 text-xl font-bold">Play chess</h1></div></header><div className="p-4 sm:p-6 lg:p-8"><ChessPractice /></div></main></div>;
}
