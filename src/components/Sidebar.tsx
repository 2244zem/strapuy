"use client";

import { Home, Activity, Users, Settings, LogOut, Plus } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const menuItems = [
  { icon: Home, label: "Dashboard", href: "/" },
  { icon: Activity, label: "Record", href: "/record" },
  { icon: Users, label: "Community", href: "/community" },
  { icon: Settings, label: "Settings", href: "/settings" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside style={{
      width: '260px',
      height: '100vh',
      position: 'fixed',
      left: 0,
      top: 0,
      background: 'var(--surface)',
      borderRight: '1px solid var(--border)',
      padding: '40px 24px',
      display: 'flex',
      flexDirection: 'column',
      zIndex: 100
    }}>
      <div style={{ marginBottom: '56px', display: 'flex', alignItems: 'center', gap: '14px' }}>
        <div style={{ 
          width: '36px', 
          height: '36px', 
          background: 'linear-gradient(45deg, var(--primary), #00A3FF)', 
          borderRadius: '8px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontSize: '20px',
          fontWeight: '900'
        }}>V</div>
        <h1 style={{ fontSize: '22px', fontWeight: '800', letterSpacing: '-1px', color: 'var(--text)' }}>Velocity</h1>
      </div>

      <nav style={{ flex: 1 }}>
        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.label}>
                <Link href={item.href} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '14px 16px',
                  borderRadius: '14px',
                  color: isActive ? 'var(--text)' : 'var(--text-secondary)',
                  background: isActive ? 'var(--primary)' : 'transparent',
                  fontWeight: isActive ? '700' : '500',
                  transition: 'var(--transition)',
                  boxShadow: isActive ? '0 4px 20px rgba(0, 112, 243, 0.3)' : 'none'
                }}>
                  <item.icon size={20} />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div style={{ marginTop: 'auto' }}>
        <Link href="/record" className="btn-primary" style={{ width: '100%', justifyContent: 'center', marginBottom: '24px' }}>
          <Plus size={20} />
          Record Activity
        </Link>
        <button style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          padding: '12px 16px',
          color: 'var(--text-secondary)',
          width: '100%'
        }}>
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </aside>
  );
}

const styles = `
  @media (max-width: 768px) {
    aside {
      display: none !important;
    }
  }
`;
