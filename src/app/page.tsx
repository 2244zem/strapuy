"use client";

import { useState, useEffect } from "react";
import Sidebar from "@/components/Sidebar";
import ActivityCard from "@/components/ActivityCard";
import StatsGrid from "@/components/StatsGrid";
import { Search, Bell, Activity } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const MOCK_ACTIVITIES = [
  {
    id: 1,
    user: "Alex Johnson",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
    type: "Morning Run",
    title: "Sunrise Sprint at Central Park",
    distance: "10.2 km",
    time: "48:12",
    pace: "4:43 /km",
    likes: 24,
    comments: 5,
    date: "Today at 6:30 AM",
    image: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&q=80&w=1000"
  },
  {
    id: 2,
    user: "Sarah Chen",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    type: "Ride",
    title: "Coastal Loop - Feeling Strong!",
    distance: "42.5 km",
    time: "1:24:05",
    pace: "30.3 km/h",
    likes: 42,
    comments: 12,
    date: "Yesterday at 4:15 PM",
    image: "https://images.unsplash.com/photo-1541625602330-2277a4c4b28d?auto=format&fit=crop&q=80&w=1000"
  },
  {
    id: 3,
    user: "Marco Rossi",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marco",
    type: "Evening Walk",
    title: "Recovery Stroll",
    distance: "3.5 km",
    time: "45:00",
    pace: "12:51 /km",
    likes: 8,
    comments: 2,
    date: "May 6, 2024",
  }
];

export default function Home() {
  const [activities, setActivities] = useState(MOCK_ACTIVITIES);
  const [showUpdate, setShowUpdate] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("activities") || "[]");
    setActivities([...saved, ...MOCK_ACTIVITIES]);
    
    const hasSeenUpdate = localStorage.getItem("seen_velocity_v1");
    if (!hasSeenUpdate) {
      setShowUpdate(true);
    }
  }, []);

  const filteredActivities = activities.filter(a => 
    a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    a.user.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const closeUpdate = () => {
    localStorage.setItem("seen_velocity_v1", "true");
    setShowUpdate(false);
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar />
      
      <main style={{ 
        flex: 1, 
        marginLeft: '280px', 
        padding: '40px',
        maxWidth: '1200px'
      }}>
        {/* Header */}
        <header style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          marginBottom: '40px'
        }}>
          <div>
            <h2 style={{ fontSize: '28px', fontWeight: '800', marginBottom: '4px' }}>Dashboard</h2>
            <p style={{ color: 'var(--text-secondary)' }}>Welcome back, Runner! You've crushed your goals this week.</p>
          </div>
          
          <div style={{ display: 'flex', gap: '16px' }}>
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '12px', 
              background: 'var(--surface)', 
              padding: '8px 16px', 
              borderRadius: '12px',
              border: '1px solid var(--border)'
            }}>
              <Search size={18} color="var(--text-secondary)" />
              <input 
                type="text" 
                placeholder="Search activities..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ background: 'none', border: 'none', color: 'white', outline: 'none', fontSize: '14px' }}
              />
            </div>
            <button style={{ 
              width: '40px', 
              height: '40px', 
              background: 'var(--surface)', 
              borderRadius: '12px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              border: '1px solid var(--border)'
            }}>
              <Bell size={20} />
            </button>
          </div>
        </header>

        <div className="dashboard-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '40px' }}>
          {/* Feed */}
          <section>
            <div style={{ display: 'flex', gap: '24px', marginBottom: '32px', borderBottom: '1px solid var(--border)' }}>
              <button style={{ paddingBottom: '12px', borderBottom: '2px solid var(--primary)', fontWeight: '600' }}>Following</button>
              <button style={{ paddingBottom: '12px', color: 'var(--text-secondary)' }}>You</button>
              <button style={{ paddingBottom: '12px', color: 'var(--text-secondary)' }}>Club</button>
            </div>
            
            {filteredActivities.map((activity) => (
              <ActivityCard key={activity.id} activity={activity} />
            ))}
          </section>

          {/* Right Sidebar */}
          <div className="stats-grid">
            <StatsGrid />
          </div>
        </div>
      </main>

      {/* Update APK / Version Prompt */}
      <AnimatePresence>
        {showUpdate && (
          <div style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.85)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '24px'
          }}>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: '24px',
                padding: '40px',
                maxWidth: '480px',
                width: '100%',
                textAlign: 'center',
                boxShadow: '0 20px 60px rgba(0, 112, 243, 0.3)'
              }}
            >
              <div style={{ 
                width: '64px', 
                height: '64px', 
                background: 'var(--primary)', 
                borderRadius: '16px', 
                margin: '0 auto 24px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 0 20px rgba(0, 112, 243, 0.5)'
              }}>
                <Activity size={32} color="white" />
              </div>
              <h2 style={{ fontSize: '24px', fontWeight: '800', marginBottom: '12px' }}>New Version Available!</h2>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '32px', lineHeight: '1.6' }}>
                Velocity v1.0 is here. We've updated the tracking algorithm, changed the theme to Electric Blue, and added Community features.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <button 
                  onClick={closeUpdate}
                  className="btn-primary" 
                  style={{ width: '100%', justifyContent: 'center', padding: '16px' }}
                >
                  Update Now (v1.0.4)
                </button>
                <button 
                  onClick={closeUpdate}
                  style={{ color: 'var(--text-secondary)', fontSize: '14px', fontWeight: '600' }}
                >
                  Maybe Later
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
