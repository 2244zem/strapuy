"use client";

import Sidebar from "@/components/Sidebar";
import ActivityCard from "@/components/ActivityCard";
import { Users, UserPlus, Search } from "lucide-react";

const COMMUNITY_ACTIVITIES = [
  {
    id: 101,
    user: "Robert Fox",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Robert",
    type: "Ride",
    title: "Morning Mountain Ascent",
    distance: "15.4 km",
    time: "1:12:30",
    pace: "12.8 km/h",
    likes: 156,
    comments: 24,
    date: "2h ago",
  },
  {
    id: 102,
    user: "Jane Cooper",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jane",
    type: "Run",
    title: "Afternoon Recovery",
    distance: "5.2 km",
    time: "28:15",
    pace: "5:26 /km",
    likes: 89,
    comments: 12,
    date: "4h ago",
  }
];

export default function CommunityPage() {
  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar />
      <main style={{ flex: 1, marginLeft: '260px', padding: '40px' }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
          <div>
            <h1 style={{ fontSize: '28px', fontWeight: '800' }}>Community</h1>
            <p style={{ color: 'var(--text-secondary)' }}>See what your fellow athletes are up to.</p>
          </div>
          <button className="btn-primary">
            <UserPlus size={18} />
            Find Friends
          </button>
        </header>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '40px' }}>
          <section>
            <div style={{ background: 'var(--surface)', padding: '20px', borderRadius: '16px', marginBottom: '32px', display: 'flex', gap: '12px' }}>
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=You" style={{ width: '40px', height: '40px', borderRadius: '8px' }} />
              <input 
                type="text" 
                placeholder="Share a post with the community..." 
                style={{ flex: 1, background: 'var(--background)', border: '1px solid var(--border)', borderRadius: '12px', padding: '0 16px', color: 'white' }}
              />
            </div>
            {COMMUNITY_ACTIVITIES.map(activity => (
              <ActivityCard key={activity.id} activity={activity} />
            ))}
          </section>

          <aside>
            <div className="card">
              <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '20px' }}>Suggested for you</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {[1, 2, 3].map(i => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{ width: '32px', height: '32px', background: 'var(--surface-secondary)', borderRadius: '8px' }} />
                      <span style={{ fontSize: '14px', fontWeight: '600' }}>User_{i}</span>
                    </div>
                    <button style={{ color: 'var(--primary)', fontSize: '12px', fontWeight: '700' }}>Follow</button>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
