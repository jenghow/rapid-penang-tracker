import { useState, useMemo, useCallback } from 'react';
import MapView from './components/MapView';
import Sidebar from './components/Sidebar';
import RouteFilter from './components/RouteFilter';
import RefreshIndicator from './components/RefreshIndicator';
import FloatingTimer from './components/FloatingTimer';
import { useVehiclePositions } from './hooks/useVehiclePositions';
import './App.css';

export default function App() {
  const { vehicles, loading, error, lastUpdated } =
    useVehiclePositions();
  const [routeFilter, setRouteFilter] = useState('');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const filteredVehicles = useMemo(() => {
    if (!routeFilter.trim()) return vehicles;
    const q = routeFilter.trim().toLowerCase();
    return vehicles.filter((v) => v.routeId.toLowerCase().includes(q));
  }, [vehicles, routeFilter]);

  const mapVehicles = useMemo(() => {
    if (selectedId) return vehicles.filter((v) => v.plateNumber === selectedId);
    const filtered = routeFilter.trim()
      ? filteredVehicles
      : vehicles;
    return filtered;
  }, [vehicles, selectedId, routeFilter, filteredVehicles]);

  const handleDeselect = useCallback(() => setSelectedId(null), []);
  const toggleSidebar = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    setSidebarOpen((o) => !o);
  }, []);

  return (
    <div className="app-layout" onClick={handleDeselect}>
      <aside className={`app-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <h1>Rapid Bus<br />Penang</h1>
          <button className="sidebar-close" onClick={(e) => { e.stopPropagation(); setSidebarOpen(false); }}>✕</button>
        </div>
        <RefreshIndicator lastUpdated={lastUpdated} />
        <RouteFilter vehicles={vehicles} filter={routeFilter} onChange={setRouteFilter} />
        {error && <p className="error-msg">{error}</p>}
        {loading ? (
          <p className="loading-msg">Loading vehicles...</p>
        ) : (
          <Sidebar
            vehicles={filteredVehicles}
            hoveredId={hoveredId}
            selectedId={selectedId}
            onHover={setHoveredId}
            onSelect={setSelectedId}
          />
        )}
      </aside>
      <main className="app-map">
        <button className="sidebar-toggle" onClick={toggleSidebar} aria-label="Toggle sidebar">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 6h18M3 12h18M3 18h18"/>
          </svg>
        </button>
        <MapView
          vehicles={mapVehicles}
          hoveredId={hoveredId}
          selectedId={selectedId}
          onHover={setHoveredId}
        />
        <FloatingTimer lastUpdated={lastUpdated} />
      </main>
    </div>
  );
}
