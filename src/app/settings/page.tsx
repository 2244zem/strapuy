"use client";

import { useState, useEffect } from "react";
import Sidebar from "@/components/Sidebar";
import { User, Bell, Lock, Globe, Shield, CreditCard, Check, X } from "lucide-react";

export default function SettingsPage() {
  const [name, setName] = useState("Athlete");
  const [isEditing, setIsEditing] = useState(false);
  const [tempName, setTempName] = useState("");

  useEffect(() => {
    const savedName = localStorage.getItem("user_name") || "Athlete";
    setName(savedName);
    setTempName(savedName);
  }, []);

  const handleSave = () => {
    localStorage.setItem("user_name", tempName);
    setName(tempName);
    setIsEditing(false);
    alert("Profile Updated!");
  };

  const sections = [
    { icon: User, title: "Profile Name", value: name, isEditable: true },
    { icon: Globe, title: "Units", value: "Metric (km)", desc: "Currently using kilometers." },
    { icon: Bell, title: "Notifications", desc: "Push notifications are enabled." },
    { icon: Shield, title: "Privacy", desc: "Activities are visible to followers." },
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar />
      <main style={{ flex: 1, marginLeft: '260px', padding: '40px' }}>
        <header style={{ marginBottom: '40px' }}>
          <h1 style={{ fontSize: '28px', fontWeight: '800' }}>Settings</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Customize your experience and manage your data.</p>
        </header>

        <div style={{ maxWidth: '800px' }}>
          <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
            {sections.map((section, i) => (
              <div 
                key={section.title} 
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '20px', 
                  padding: '24px',
                  borderBottom: i === sections.length - 1 ? 'none' : '1px solid var(--border)',
                  cursor: 'pointer',
                  transition: 'var(--transition)'
                }}
                className="setting-item"
              >
                <div style={{ 
                  width: '48px', 
                  height: '48px', 
                  background: 'var(--surface-secondary)', 
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--primary)'
                }}>
                  <section.icon size={24} />
                </div>
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '4px' }}>{section.title}</h3>
                  {section.isEditable && isEditing ? (
                    <input 
                      value={tempName}
                      onChange={(e) => setTempName(e.target.value)}
                      style={{ 
                        background: 'var(--background)', 
                        border: '1px solid var(--primary)', 
                        color: 'white', 
                        padding: '8px 12px', 
                        borderRadius: '8px',
                        width: '200px'
                      }}
                    />
                  ) : (
                    <p style={{ fontSize: '16px', fontWeight: '700' }}>{section.value || section.desc}</p>
                  )}
                </div>
                {section.isEditable ? (
                  isEditing ? (
                    <div style={{ display: 'flex', gap: '10px' }}>
                      <button onClick={handleSave} style={{ color: 'var(--success)' }}><Check size={20} /></button>
                      <button onClick={() => setIsEditing(false)} style={{ color: '#ff4444' }}><X size={20} /></button>
                    </div>
                  ) : (
                    <button onClick={() => setIsEditing(true)} style={{ color: 'var(--primary)', fontWeight: '700', fontSize: '14px' }}>Change</button>
                  )
                ) : (
                  <button style={{ color: 'var(--text-secondary)', fontSize: '12px' }}>View</button>
                )}
              </div>
            ))}
          </div>

          <div style={{ marginTop: '32px', display: 'flex', justifyContent: 'flex-end' }}>
            <button className="btn-primary" style={{ background: '#ff4444' }}>
              Delete Account
            </button>
          </div>
        </div>
      </main>

      <style jsx>{`
        .setting-item:hover {
          background: rgba(255, 255, 255, 0.02);
        }
      `}</style>
    </div>
  );
}
