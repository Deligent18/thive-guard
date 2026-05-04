'use client';

import { useEffect, useRef } from 'react';
import L, { LatLngExpression, Icon } from 'leaflet';
import 'leaflet/dist/leaflet.css';

interface SchoolRisk {
  school_id: string;
  school_name: string;
  lat: number;
  lon: number;
  risk_score: number;
  risk_level: string;
  recommendation: string;
}

interface RiskMapProps {
  schools: SchoolRisk[];
}

export default function RiskMap({ schools }: RiskMapProps) {
  const mapRef = useRef<L.Map | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    // Fix Leaflet default marker icons
    delete (L.Icon.Default.prototype as any)._getIconUrl;
    L.Icon.Default.mergeOptions({
      iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
      iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
      shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
    });

    const map = L.map(containerRef.current).setView([-19.0, 29.5], 6);
    mapRef.current = map;

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    // Add school markers
    schools.slice(0, 10).forEach((school) => {  // Limit for performance
      const color = school.risk_level === 'High' ? '#ef4444' : 
                   school.risk_level === 'Medium' ? '#f59e0b' : '#10b981';
      
      const marker = L.circleMarker([school.lat, school.lon] as LatLngExpression, {
        radius: 10 + (school.risk_score * 8),
        fillColor: color,
        color: '#ffffff',
        weight: 2,
        opacity: 1,
        fillOpacity: 0.85,
      });

      marker.bindPopup(`
        <div class="min-w-[280px] p-4">
          <h3 class="font-bold text-lg mb-2">${school.school_name}</h3>
          <div class="text-2xl font-black text-${school.risk_level.toLowerCase()}-500 mb-2">
            ${(school.risk_score * 100).toFixed(1)}% Risk
          </div>
          <div class="text-sm text-zinc-300 mb-2">Risk Level: <span class="font-bold">${school.risk_level}</span></div>
          <div class="bg-zinc-800 p-2 rounded text-xs">${school.recommendation}</div>
        </div>
      `);

      marker.addTo(map);
    });

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, [schools]);

  return <div ref={containerRef} className="w-full h-full rounded-xl" />;
}
