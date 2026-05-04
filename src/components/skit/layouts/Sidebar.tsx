"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Package, 
  Database, 
  Wallet, 
  Calendar, 
  StickyNote,
  Settings,
  Menu,
  X
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

const navigation = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Products', href: '/products', icon: Package },
  { name: 'Inventory', href: '/inventory', icon: Database },
  { name: 'Finance', href: '/finance', icon: Wallet },
  { name: 'Events', href: '/events', icon: Calendar },
  { name: 'Notes', href: '/notes', icon: StickyNote },
];

export function Sidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = React.useState(true);

  return (
    <>
      {/* Mobile Toggle */}
      <button 
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-zinc-900 rounded-xl border border-white/10"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      <motion.aside 
        initial={false}
        animate={{ width: isOpen ? '280px' : '0px', x: isOpen ? 0 : -280 }}
        className={cn(
          "fixed inset-y-0 left-0 z-40 bg-zinc-950 border-r border-white/10 flex flex-col transition-all duration-300 ease-in-out lg:relative lg:translate-x-0 lg:w-[280px]",
          !isOpen && "lg:w-0 overflow-hidden border-none"
        )}
      >
        <div className="p-8">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
              <span className="text-black font-bold text-xs">SKIT</span>
            </div>
            <h1 className="text-xl font-bold tracking-tight text-white">Central</h1>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-1">
          {navigation.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-200 group",
                  isActive 
                    ? "bg-white/10 text-white" 
                    : "text-zinc-400 hover:text-white hover:bg-white/5"
                )}
              >
                <item.icon size={20} className={cn(
                  "transition-colors",
                  isActive ? "text-white" : "text-zinc-500 group-hover:text-zinc-300"
                )} />
                <span className="font-medium text-sm">{item.name}</span>
                {isActive && (
                  <motion.div 
                    layoutId="active-pill"
                    className="ml-auto w-1.5 h-1.5 bg-white rounded-full"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 mt-auto">
          <button className="flex items-center gap-3 w-full px-4 py-3 rounded-2xl text-zinc-400 hover:text-white hover:bg-white/5 transition-all">
            <Settings size={20} />
            <span className="font-medium text-sm">Settings</span>
          </button>
        </div>
      </motion.aside>
    </>
  );
}
