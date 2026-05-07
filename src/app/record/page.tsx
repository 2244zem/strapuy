"use client";

import { useState, useEffect, useRef } from "react";
import { Play, Square, MapPin, Navigation, Activity, ChevronLeft, Save } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export default function RecordPage() {
  const [isRecording, setIsRecording] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [distance, setDistance] = useState(0);
  const [activityType, setActivityType] = useState("Run");
  const [path, setPath] = useState<{ lat: number; lng: number }[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [gpsStatus, setGpsStatus] = useState("Waiting for GPS...");

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const watchIdRef = useRef<number | null>(null);
  const lastPosRef = useRef<{ lat: number; lng: number } | null>(null);

  // Format time (HH:MM:SS)
  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs > 0 ? hrs.toString().padStart(2, '0') + ':' : ''}${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Calculate distance between two coordinates in km
  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 6371; 
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
      Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  };

  const startTracking = () => {
    if (!("geolocation" in navigator)) {
      setError("Geolocation is not supported by your browser.");
      return;
    }

    setError(null);
    setIsRecording(true);
    setGpsStatus("Searching for signal...");
    
    // Start Timer
    timerRef.current = setInterval(() => {
      setElapsedTime(prev => prev + 1);
    }, 1000);

    // Start Geolocation Watch
    watchIdRef.current = navigator.geolocation.watchPosition(
      (position) => {
        const { latitude, longitude, accuracy } = position.coords;
        setGpsStatus(accuracy < 20 ? "High Accuracy" : "Low Accuracy");
        
        const newPoint = { lat: latitude, lng: longitude };
        
        if (lastPosRef.current) {
          const d = calculateDistance(
            lastPosRef.current.lat, 
            lastPosRef.current.lng, 
            latitude, 
            longitude
          );
          
          // Filter: only add if accuracy is good AND movement is significant (> 2 meters)
          // Strava usually uses around 2-3 meters
          if (d > 0.002) { 
            setDistance(prev => prev + d);
            setPath(prevPath => [...prevPath, newPoint]);
            lastPosRef.current = newPoint;
          }
        } else {
          lastPosRef.current = newPoint;
          setPath([newPoint]);
        }
      },
      (err) => {
        console.error(err);
        if (err.code === 1) setError("Permission denied. Please enable GPS.");
        else if (err.code === 2) setError("Position unavailable.");
        else if (err.code === 3) setError("GPS Timeout.");
        setIsRecording(false);
      },
      { 
        enableHighAccuracy: true, 
        timeout: 10000, 
        maximumAge: 0 
      }
    );
  };

  const saveActivity = () => {
    const newActivity = {
      id: Date.now(),
      user: "You",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=You",
      type: activityType,
      title: `${activityType} on ${new Date().toLocaleDateString()}`,
      distance: `${distance.toFixed(2)} km`,
      time: formatTime(elapsedTime),
      pace: isCycling ? `${speedFormatted} km/h` : `${paceFormatted} /km`,
      likes: 0,
      comments: 0,
      date: "Just now",
    };

    const existing = JSON.parse(localStorage.getItem("activities") || "[]");
    localStorage.setItem("activities", JSON.stringify([newActivity, ...existing]));
    
    alert("Activity Saved Successfully!");
    window.location.href = "/";
  };

  const stopTracking = () => {
    setIsRecording(false);
    if (timerRef.current) clearInterval(timerRef.current);
    if (watchIdRef.current !== null) navigator.geolocation.clearWatch(watchIdRef.current);
  };

  const resetTracking = () => {
    stopTracking();
    setElapsedTime(0);
    setDistance(0);
    setPath([]);
  };

  const pace = distance > 0 ? (elapsedTime / 60) / distance : 0;
  const paceFormatted = pace > 0 ? `${Math.floor(pace)}:${Math.floor((pace % 1) * 60).toString().padStart(2, '0')}` : "0:00";
  
  const speed = elapsedTime > 0 ? (distance / (elapsedTime / 3600)) : 0;
  const speedFormatted = speed.toFixed(1);

  const isCycling = activityType === "Ride";

  return (
    <div style={{ background: 'var(--background)', minHeight: '100vh', color: 'white' }}>
      {/* Header */}
      <header style={{ 
        padding: '20px', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between',
        borderBottom: '1px solid var(--border)',
        background: 'var(--surface)'
      }}>
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)' }}>
          <ChevronLeft size={24} />
          Dashboard
        </Link>
        <h2 style={{ fontSize: '18px', fontWeight: '800', letterSpacing: '-0.5px' }}>Velocity Tracker</h2>
        <div style={{ width: '48px' }}></div>
      </header>

      <main style={{ padding: '24px', maxWidth: '600px', margin: '0 auto' }}>
        {/* Activity Selector */}
        {!isRecording && elapsedTime === 0 && (
          <div style={{ display: 'flex', gap: '12px', marginBottom: '32px' }}>
            {['Run', 'Ride', 'Walk', 'Hike'].map(type => (
              <button 
                key={type}
                onClick={() => setActivityType(type)}
                style={{ 
                  flex: 1, 
                  padding: '12px', 
                  borderRadius: '12px', 
                  background: activityType === type ? 'var(--primary)' : 'var(--surface)',
                  fontWeight: '600',
                  border: '1px solid var(--border)'
                }}
              >
                {type}
              </button>
            ))}
          </div>
        )}

        {/* Big Metrics */}
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <p style={{ color: 'var(--text-secondary)', textTransform: 'uppercase', fontSize: '14px', letterSpacing: '1px', marginBottom: '8px' }}>Distance (KM)</p>
          <h1 style={{ fontSize: '84px', fontWeight: '900', lineHeight: 1 }}>{distance.toFixed(2)}</h1>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '48px' }}>
          <div style={{ background: 'var(--surface)', padding: '24px', borderRadius: '20px', textAlign: 'center' }}>
            <p style={{ color: 'var(--text-secondary)', fontSize: '12px', marginBottom: '4px' }}>TIME</p>
            <p style={{ fontSize: '32px', fontWeight: '700' }}>{formatTime(elapsedTime)}</p>
          </div>
          <div style={{ background: 'var(--surface)', padding: '24px', borderRadius: '20px', textAlign: 'center' }}>
            <p style={{ color: 'var(--text-secondary)', fontSize: '12px', marginBottom: '4px' }}>{isCycling ? 'SPEED (KM/H)' : 'AVG PACE (/KM)'}</p>
            <p style={{ fontSize: '32px', fontWeight: '700' }}>{isCycling ? speedFormatted : paceFormatted}</p>
          </div>
        </div>

        {/* Map Visualization (Mock or Mini) */}
        <div style={{ 
          height: '240px', 
          background: 'var(--surface-secondary)', 
          borderRadius: '24px', 
          marginBottom: '32px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          overflow: 'hidden',
          border: error ? '1px solid #ff4444' : '1px solid var(--border)',
          padding: '20px'
        }}>
          {error ? (
            <div style={{ textAlign: 'center', color: '#ff4444' }}>
              <p style={{ fontWeight: '700', marginBottom: '8px' }}>⚠️ {error}</p>
              <p style={{ fontSize: '12px' }}>Make sure you are using HTTPS and location is enabled.</p>
            </div>
          ) : path.length > 0 ? (
            <svg viewBox="0 0 100 100" style={{ width: '100%', height: '100%' }}>
              <motion.polyline
                fill="none"
                stroke="var(--primary)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={path.map((p, i) => `${i * (100/(path.length || 1))},${50 + Math.sin(i/2)*20}`).join(' ')}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
              />
            </svg>
          ) : (
            <div style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>
              <Navigation size={32} style={{ marginBottom: '12px', opacity: 0.5 }} />
              <p style={{ fontWeight: '600' }}>{gpsStatus}</p>
              <p style={{ fontSize: '12px', marginTop: '4px' }}>Move around to start tracking</p>
            </div>
          )}
          
          {isRecording && !error && (
            <div style={{ position: 'absolute', top: '16px', right: '16px', display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(0,0,0,0.5)', padding: '4px 12px', borderRadius: '20px' }}>
              <div style={{ width: '8px', height: '8px', background: '#ff0000', borderRadius: '50%', animation: 'pulse 1.5s infinite' }} />
              <span style={{ fontSize: '11px', fontWeight: '700' }}>{gpsStatus.toUpperCase()}</span>
            </div>
          )}
        </div>

        {/* Controls */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '24px' }}>
          {!isRecording && elapsedTime === 0 ? (
            <button 
              onClick={startTracking}
              style={{ 
                width: '80px', 
                height: '80px', 
                borderRadius: '50%', 
                background: 'var(--primary)', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                boxShadow: '0 0 30px rgba(252, 100, 45, 0.4)'
              }}
            >
              <Play size={32} fill="white" />
            </button>
          ) : isRecording ? (
            <button 
              onClick={stopTracking}
              style={{ 
                width: '80px', 
                height: '80px', 
                borderRadius: '50%', 
                background: 'white', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center'
              }}
            >
              <Square size={32} fill="var(--background)" color="var(--background)" />
            </button>
          ) : (
            <div style={{ display: 'flex', gap: '20px' }}>
              <button 
                onClick={resetTracking}
                style={{ 
                  padding: '16px 32px', 
                  borderRadius: '16px', 
                  background: 'var(--surface)', 
                  fontWeight: '700',
                  border: '1px solid var(--border)'
                }}
              >
                Discard
              </button>
              <button 
                onClick={saveActivity}
                className="btn-primary"
                style={{ padding: '16px 48px', borderRadius: '16px' }}
              >
                <Save size={20} />
                Finish
              </button>
            </div>
          )}
        </div>
      </main>

      <style jsx>{`
        @keyframes pulse {
          0% { opacity: 1; }
          50% { opacity: 0.3; }
          100% { opacity: 1; }
        }
      `}</style>
    </div>
  );
}
