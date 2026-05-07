"use client";

import { motion } from "framer-motion";
import { MapPin, Clock, Zap, Heart, MessageSquare } from "lucide-react";

interface ActivityCardProps {
  activity: {
    id: number;
    user: string;
    avatar: string;
    type: string;
    title: string;
    distance: string;
    time: string;
    pace: string;
    likes: number;
    comments: number;
    date: string;
    image?: string;
  };
}

export default function ActivityCard({ activity }: ActivityCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="card"
      style={{ 
        marginBottom: '24px', 
        border: '1px solid var(--border)',
        background: 'linear-gradient(180deg, var(--surface) 0%, rgba(17, 17, 17, 0.8) 100%)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <img 
            src={activity.avatar} 
            alt={activity.user} 
            style={{ width: '44px', height: '44px', borderRadius: '12px', objectFit: 'cover' }} 
          />
          <div>
            <h4 style={{ fontWeight: '700', fontSize: '15px' }}>{activity.user}</h4>
            <p style={{ fontSize: '11px', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{activity.date}</p>
          </div>
        </div>
        <div style={{ padding: '6px 12px', background: 'rgba(0, 112, 243, 0.1)', color: 'var(--primary)', borderRadius: '8px', fontSize: '11px', fontWeight: '800' }}>
          {activity.type.toUpperCase()}
        </div>
      </div>

      <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '16px', color: 'var(--text)' }}>{activity.title}</h3>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(3, 1fr)', 
        gap: '1px',
        background: 'var(--border)',
        borderRadius: '12px',
        overflow: 'hidden',
        marginBottom: '20px',
        border: '1px solid var(--border)'
      }}>
        <div style={{ background: 'var(--surface)', padding: '16px', textAlign: 'center' }}>
          <p style={{ fontSize: '10px', color: 'var(--text-secondary)', marginBottom: '4px', fontWeight: '700' }}>DISTANCE</p>
          <p style={{ fontWeight: '800', fontSize: '16px', color: 'var(--primary)' }}>{activity.distance}</p>
        </div>
        <div style={{ background: 'var(--surface)', padding: '16px', textAlign: 'center' }}>
          <p style={{ fontSize: '10px', color: 'var(--text-secondary)', marginBottom: '4px', fontWeight: '700' }}>TIME</p>
          <p style={{ fontWeight: '800', fontSize: '16px' }}>{activity.time}</p>
        </div>
        <div style={{ background: 'var(--surface)', padding: '16px', textAlign: 'center' }}>
          <p style={{ fontSize: '10px', color: 'var(--text-secondary)', marginBottom: '4px', fontWeight: '700' }}>PACE</p>
          <p style={{ fontWeight: '800', fontSize: '16px' }}>{activity.pace}</p>
        </div>
      </div>

      {activity.image && (
        <div style={{ marginBottom: '20px', borderRadius: '12px', overflow: 'hidden' }}>
          <img src={activity.image} alt="Route" style={{ width: '100%', height: '240px', objectFit: 'cover' }} />
        </div>
      )}

      <div style={{ display: 'flex', gap: '20px', borderTop: '1px solid var(--border)', paddingTop: '16px' }}>
        <button style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)' }}>
          <Heart size={18} />
          {activity.likes}
        </button>
        <button style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)' }}>
          <MessageSquare size={18} />
          {activity.comments}
        </button>
      </div>
    </motion.div>
  );
}
