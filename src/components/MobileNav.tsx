"use client";

import { Home, Activity, Users, Settings } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const menuItems = [
  { icon: Home, label: "Home", href: "/" },
  { icon: Activity, label: "Record", href: "/record" },
  { icon: Users, label: "Community", href: "/community" },
  { icon: Settings, label: "Settings", href: "/settings" },
];

export default function MobileNav() {
  const pathname = usePathname();

  return (
    <nav style={{
      position: 'fixed',
      bottom: 0,
      left: 0,
      right: 0,
      height: '70px',
      background: 'var(--surface)',
      borderTop: '1px solid var(--border)',
      display: 'none',
      alignItems: 'center',
      justifyContent: 'space-around',
      zIndex: 1000,
      padding: '0 10px',
      backdropFilter: 'blur(10px)'
    }} className="mobile-nav">
      {menuItems.map((item) => {
        const isActive = pathname === item.href;
        return (
          <Link 
            key={item.label} 
            href={item.href}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '4px',
              color: isActive ? 'var(--primary)' : 'var(--text-secondary)',
              transition: 'var(--transition)',
              flex: 1
            }}
          >
            <item.icon size={22} strokeWidth={isActive ? 3 : 2} />
            <span style={{ fontSize: '10px', fontWeight: isActive ? '700' : '500' }}>{item.label}</span>
          </Link>
        );
      })}

      <style jsx>{`
        @media (max-width: 768px) {
          .mobile-nav {
            display: flex !important;
          }
        }
      `}</style>
    </nav>
  );
}
