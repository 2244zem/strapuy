"use client";

import { TrendingUp, Trophy, Target } from "lucide-react";

export default function StatsGrid() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div className="card" style={{ background: 'linear-gradient(135deg, var(--surface) 0%, #151515 100%)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
          <TrendingUp color="var(--primary)" size={24} />
          <h3 style={{ fontSize: '16px', fontWeight: '700' }}>Goal Progress</h3>
        </div>
        <div style={{ marginBottom: '12px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>24.5 / 40.0 km</span>
            <span style={{ fontSize: '13px', fontWeight: '800', color: 'var(--primary)' }}>61%</span>
          </div>
          <div style={{ width: '100%', height: '6px', background: 'var(--surface-secondary)', borderRadius: '10px', overflow: 'hidden' }}>
            <div style={{ width: '61%', height: '100%', background: 'var(--primary)', borderRadius: '10px', boxShadow: '0 0 10px rgba(0, 112, 243, 0.4)' }} />
          </div>
        </div>
        <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>You're 5.5km ahead of your pace last week!</p>
      </div>

      <div className="card">
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
          <Trophy color="#FFD700" size={24} />
          <h3 style={{ fontSize: '16px', fontWeight: '600' }}>Recent Trophies</h3>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          {[1, 2, 3].map((i) => (
            <div key={i} style={{ 
              width: '40px', 
              height: '40px', 
              borderRadius: '50%', 
              background: 'var(--surface-secondary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '1px solid var(--border)'
            }}>
              🎖️
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
          <Target color="#00C4FF" size={24} />
          <h3 style={{ fontSize: '16px', fontWeight: '600' }}>Challenges</h3>
        </div>
        <p style={{ fontSize: '14px', marginBottom: '12px' }}>May Cycling Challenge</p>
        <button style={{ 
          width: '100%', 
          padding: '10px', 
          borderRadius: '8px', 
          border: '1px solid var(--border)',
          fontSize: '14px',
          fontWeight: '500'
        }}>
          Join Challenge
        </button>
      </div>
    </div>
  );
}
