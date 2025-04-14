"use client";

import dynamic from 'next/dynamic';

// Dynamically import the 3D map component with no SSR
const CampusMap3D = dynamic(
  () => import('./CampusMap3D'),
  { ssr: false }
);

export default function MapContainer() {
  return (
    <div className="interactive-map-container">
      <CampusMap3D />
      <div className="campus-tour-guide" style={{ width: '100%', maxWidth: 'none' }}>
        <h2>Campus Tour Guide</h2>
        <ul>
          <li><strong>Find Rooms:</strong> Use the search box to enter a room number (e.g. 101, 203, 304, 402)</li>
          <li><strong>Building System:</strong> Our campus has 4 buildings labeled A through D</li>
          <li>
            <strong>Room Numbers:</strong> Each room has a 3-digit number where the first digit indicates the building:
            <ul>
              <li>100s = Building A (Administration)</li>
              <li>200s = Building B (Library)</li>
              <li>300s = Building C (Science)</li>
              <li>400s = Building D (Arts)</li>
            </ul>
          </li>
          <li><strong>Navigation:</strong> Click on buildings, doors, or rooms to see navigation routes</li>
          <li><strong>Controls:</strong> Left-click + drag to rotate, Right-click + drag to pan, Scroll to zoom</li>
        </ul>
      </div>
    </div>
  );
} 