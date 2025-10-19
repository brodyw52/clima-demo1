'use client';

import React, { useEffect, useRef, useState, useMemo, useCallback } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import turfCentroid from '@turf/centroid';
import type { FeatureCollection, Feature, Polygon } from 'geojson';

mapboxgl.accessToken = 'pk.eyJ1IjoibWF0ZWRvcnQiLCJhIjoiY21nd2p5aWtoMTJqOTJqcTFxbHVtNHI4NiJ9.VPYEVxO9TPpJASAVkWOzXQ';

type MonthlyDatum = { month: string; zoneValues?: number[]; cogUrl?: string; };

interface Props {
  monthlyData?: MonthlyDatum[];
  initialMonth?: number;
  fieldGeoJSON?: FeatureCollection;
  height?: string;
  onZoneCardPositionsChange?: (positions: Record<string, { left: number; top: number }>) => void;
  onComputedGeoJSONChange?: (geoJSON: any) => void;
}

const SAMPLE_FIELDS: FeatureCollection = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      id: 1,
      properties: { id: 1, name: 'Zone 1', ndvi: 0.78, acres: 120, crop: 'Corn', pattern: false },
      geometry: { type: 'Polygon', coordinates: [[[-95.72,37.095],[-95.71,37.095],[-95.71,37.105],[-95.72,37.105],[-95.72,37.095]]] }
    },
    {
      type: 'Feature',
      id: 2,
      properties: { id: 2, name: 'Zone 2', ndvi: 0.42, acres: 85, crop: 'Soy', pattern: true },
      geometry: { type: 'Polygon', coordinates: [[[-95.705,37.095],[-95.695,37.095],[-95.695,37.105],[-95.705,37.105],[-95.705,37.095]]] }
    },
    {
      type: 'Feature',
      id: 3,
      properties: { id: 3, name: 'Zone 3', ndvi: 0.62, acres: 60, crop: 'Wheat', pattern: false },
      geometry: { type: 'Polygon', coordinates: [[[-95.72,37.08],[-95.71,37.08],[-95.71,37.09],[-95.72,37.09],[-95.72,37.08]]] }
    },
    {
      type: 'Feature',
      id: 4,
      properties: { id: 4, name: 'Zone 4', ndvi: 0.35, acres: 95, crop: 'Cotton', pattern: true },
      geometry: { type: 'Polygon', coordinates: [[[-95.71,37.08],[-95.70,37.08],[-95.70,37.09],[-95.71,37.09],[-95.71,37.08]]] }
    },
    {
      type: 'Feature',
      id: 5,
      properties: { id: 5, name: 'Zone 5', ndvi: 0.89, acres: 75, crop: 'Alfalfa', pattern: false },
      geometry: { type: 'Polygon', coordinates: [[[-95.695,37.08],[-95.685,37.08],[-95.685,37.09],[-95.695,37.09],[-95.695,37.08]]] }
    }
  ]
};

export default function InteractiveFarmMap({
  monthlyData = [
    { month: 'Jan', zoneValues: [0.45, 0.38, 0.52, 0.31, 0.67] },
    { month: 'Feb', zoneValues: [0.48, 0.42, 0.55, 0.35, 0.71] },
    { month: 'Mar', zoneValues: [0.52, 0.45, 0.58, 0.38, 0.75] },
    { month: 'Apr', zoneValues: [0.58, 0.48, 0.62, 0.42, 0.78] },
    { month: 'May', zoneValues: [0.65, 0.52, 0.68, 0.45, 0.82] },
    { month: 'Jun', zoneValues: [0.72, 0.58, 0.75, 0.48, 0.85] },
    { month: 'Jul', zoneValues: [0.78, 0.42, 0.62, 0.35, 0.89] },
    { month: 'Aug', zoneValues: [0.75, 0.38, 0.58, 0.32, 0.86] },
    { month: 'Sep', zoneValues: [0.68, 0.35, 0.52, 0.28, 0.82] },
    { month: 'Oct', zoneValues: [0.58, 0.32, 0.45, 0.25, 0.75] },
    { month: 'Nov', zoneValues: [0.48, 0.28, 0.38, 0.22, 0.68] },
    { month: 'Dec', zoneValues: [0.42, 0.25, 0.35, 0.20, 0.62] }
  ],
  initialMonth = 4,
  fieldGeoJSON = SAMPLE_FIELDS,
  height = '600px',
  onZoneCardPositionsChange,
  onComputedGeoJSONChange
}: Props) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const [mapReady, setMapReady] = useState(false);
  const [monthIndex, setMonthIndex] = useState(initialMonth);
  const [hover, setHover] = useState<{ x: number; y: number; html: string } | null>(null);

  // Sync internal monthIndex with initialMonth prop changes
  useEffect(() => {
    console.log('InteractiveFarmMap: initialMonth changed to:', initialMonth);
    setMonthIndex(initialMonth);
  }, [initialMonth]);
  const [activeField, setActiveField] = useState<Feature<Polygon> | null>(null);
  const [overlayPositions, setOverlayPositions] = useState<Record<string, { left: number; top: number }>>({});
  const [zoneCardPositions, setZoneCardPositions] = useState<Record<string, { left: number; top: number }>>({});

  // helper color ramp for NDVI-like value 0..1
  function ndviColor(v: number) {
    const x = Math.max(0, Math.min(1, v ?? 0));
    if (x > 0.66) return '#16a34a'; // green
    if (x > 0.33) return '#f59e0b'; // yellow
    return '#ef4444'; // red
  }

  // sample monthly zoneValues if provided; if not, fallback to per-feature property 'ndvi'
  const computedGeoJSON = useMemo(() => {
    console.log('Computing GeoJSON for monthIndex:', monthIndex, 'zoneValues:', monthlyData?.[monthIndex]?.zoneValues);
    const clone = JSON.parse(JSON.stringify(fieldGeoJSON)) as FeatureCollection;
    const zoneVals = monthlyData?.[monthIndex]?.zoneValues;
    clone.features = clone.features.map((f: any, i: number) => {
      const ndvi = zoneVals ? (zoneVals[i] ?? 0) : (f.properties?.ndvi ?? 0.5);
      f.properties = f.properties || {};
      f.properties._ndvi_display = ndvi;
      f.properties._fill = ndviColor(ndvi);
      return f;
    });
    return clone;
  }, [fieldGeoJSON, monthIndex, monthlyData]);

  // Notify parent of computed GeoJSON changes - use deep comparison to prevent infinite loops
  const prevComputedGeoJSON = useRef<any>(null);
  const prevMonthIndex = useRef(monthIndex);
  const isInitialRender = useRef(true);
  
  useEffect(() => {
    if (onComputedGeoJSONChange && !isInitialRender.current) {
      const currentString = JSON.stringify(computedGeoJSON);
      const prevString = JSON.stringify(prevComputedGeoJSON.current);
      
      // Only call callback if GeoJSON actually changed or monthIndex changed
      if (currentString !== prevString || prevMonthIndex.current !== monthIndex) {
        prevComputedGeoJSON.current = computedGeoJSON;
        prevMonthIndex.current = monthIndex;
        onComputedGeoJSONChange(computedGeoJSON);
      }
    }
    isInitialRender.current = false;
  }, [computedGeoJSON, monthIndex]);

  // Notify parent of zone card position changes - use deep comparison to prevent infinite loops
  const prevZoneCardPositions = useRef<any>(null);
  const isInitialZoneRender = useRef(true);
  
  useEffect(() => {
    if (onZoneCardPositionsChange && !isInitialZoneRender.current) {
      const currentString = JSON.stringify(zoneCardPositions);
      const prevString = JSON.stringify(prevZoneCardPositions.current);
      
      if (currentString !== prevString) {
        prevZoneCardPositions.current = zoneCardPositions;
        onZoneCardPositionsChange(zoneCardPositions);
      }
    }
    isInitialZoneRender.current = false;
  }, [zoneCardPositions]);

  // init map once
  useEffect(() => {
    if (mapRef.current || !containerRef.current) return;
    const m = new mapboxgl.Map({
      container: containerRef.current,
      style: 'mapbox://styles/mapbox/satellite-v9',
      center: [-95.713, 37.091],
      zoom: 15,
      pitch: 45,
      bearing: -20
    });
    mapRef.current = m;
    m.addControl(new mapboxgl.NavigationControl(), 'top-right');

    m.on('load', () => {
      // add base sources and layers
      if (m.getSource('fields')) m.removeLayer('fields-fill');
      m.addSource('fields', { type: 'geojson', data: computedGeoJSON });

      // patterned fill image for hatched style
      // small SVG pattern as data URL—diagonal stripes
      const hatchSvg = `<svg xmlns='http://www.w3.org/2000/svg' width='64' height='64'><defs><pattern id='p' width='8' height='8' patternUnits='userSpaceOnUse' patternTransform='rotate(45)'><rect width='8' height='8' fill='rgba(255,255,255,0.05)'/></pattern></defs><rect width='100%' height='100%' fill='rgba(255,255,255,0)'/></svg>`;
      const hatchUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(hatchSvg)}`;
      // add a tiny image for pattern
      m.loadImage(hatchUrl, (err, img) => {
        if (!err && img) {
          if (!m.hasImage('hatch')) m.addImage('hatch', img);
        }
      });

      // raster NDVI layer (optional) — insert if monthlyData provides cogUrl
      const cog = monthlyData?.[monthIndex]?.cogUrl;
      if (cog) {
        if (m.getSource('monthly-cog')) { m.removeLayer('monthly-cog-layer'); m.removeSource('monthly-cog'); }
        m.addSource('monthly-cog', { type: 'raster', tiles: [cog], tileSize: 256 });
        m.addLayer({ id: 'monthly-cog-layer', source: 'monthly-cog', type: 'raster', paint: { 'raster-opacity': 0.45 } }, undefined);
      }

      // fill layer (uses per-feature property _fill)
      m.addLayer({
        id: 'fields-fill',
        type: 'fill',
        source: 'fields',
        paint: {
          'fill-color': ['get', '_fill'],
          'fill-opacity': 0.55
        }
      });

      // overlay pattern for features with pattern property = true
      m.addLayer({
        id: 'fields-pattern',
        type: 'fill',
        source: 'fields',
        paint: {
          'fill-pattern': 'hatch',
          'fill-opacity': [
            'case',
            ['==', ['get', 'pattern'], true],
            0.45,
            0
          ]
        }
      });

      // halo / soft white outline
      m.addLayer({
        id: 'fields-halo',
        type: 'line',
        source: 'fields',
        paint: {
          'line-color': '#ffffff',
          'line-width': 5,
          'line-opacity': 0.6
        }
      });

      // thin dark outline above halo
      m.addLayer({
        id: 'fields-outline',
        type: 'line',
        source: 'fields',
        paint: {
          'line-color': '#0b0b0b',
          'line-width': 1.5
        }
      });

      // Zone labels (hidden - we'll use React cards instead)
      m.addLayer({
        id: 'zone-labels',
        type: 'symbol',
        source: 'fields',
        layout: {
          'text-field': ['get', 'name'],
          'text-font': ['Open Sans Bold', 'Arial Unicode MS Bold'],
          'text-size': 16,
          'text-anchor': 'center',
          'text-allow-overlap': true,
          'visibility': 'none' // Hide the labels, we'll use React cards
        },
        paint: {
          'text-color': '#ffffff',
          'text-halo-color': '#000000',
          'text-halo-width': 3
        }
      });

      // symbol/icon example (activity) — a simple circle via layer for sample
      m.addLayer({
        id: 'activity-points',
        type: 'circle',
        source: 'fields',
        paint: {
          'circle-color': '#ffffff',
          'circle-radius': 8,
          'circle-stroke-width': 2,
          'circle-stroke-color': '#111'
        },
        layout: { visibility: 'visible' },
        filter: ['==', ['get', 'id'], 2] // demo: show activity over Zone 2
      });

      // interactivity
      // hover
      m.on('mousemove', 'fields-fill', (e) => {
        if (!e.features || !e.features.length) return;
        const f = e.features[0];
        const props = f.properties || {};
        const coordinates = e.lngLat;
        const html = `<div style="font-size:13px;font-family:Inter,system-ui;"><strong>${props.name}</strong><br/>NDVI: ${Number(props._ndvi_display).toFixed(2)} • ${props.acres} acres</div>`;
        setHover({ x: (e.point.x + 12), y: (e.point.y - 8), html });
        // highlight via feature state
        try { if (f.id) { m.setFeatureState({ source: 'fields', id: f.id as any }, { hover: true }); } } catch (err) {}
      });

      m.on('mouseleave', 'fields-fill', (e) => {
        setHover(null);
        // clear all feature state hovers (cheap approach)
        const featList = (computedGeoJSON.features || []) as any[];
        featList.forEach(ff => { try { m.setFeatureState({ source: 'fields', id: ff.id }, { hover: false }); } catch (err) {} });
      });

      // click: show anchored React card by computing screen position of centroid
      m.on('click', 'fields-fill', (e) => {
        if (!e.features || !e.features.length) return;
        const f = e.features[0] as any;
        setActiveField(f);
        const centroid = turfCentroid(f as any);
        const [lng, lat] = centroid.geometry.coordinates;
        const p = m.project([lng, lat]);
        setOverlayPositions(prev => ({ ...prev, [f.properties.id]: { left: p.x, top: p.y } }));
      });

      setMapReady(true);
      
      // Position zone cards after map loads
      setTimeout(() => {
        const m = mapRef.current;
        if (!m) return;
        
        const newPositions: Record<string, { left: number; top: number }> = {};
        computedGeoJSON.features.forEach((f: any) => {
          try {
            const centroid = turfCentroid(f);
            const [lng, lat] = centroid.geometry.coordinates;
            const p = m.project([lng, lat]);
            newPositions[f.properties.id] = { left: p.x, top: p.y };
          } catch (err) {
            console.warn('Error positioning zone card:', err);
          }
        });
        setZoneCardPositions(newPositions);
      }, 100);
    });

    // cleanup
    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // update source data & raster overlay when monthIndex / computedGeoJSON changes
  useEffect(() => {
    const m = mapRef.current;
    if (!m || !mapReady) return;
    const src = m.getSource('fields') as mapboxgl.GeoJSONSource | undefined;
    if (src) src.setData(computedGeoJSON);

    // if monthly cog provided, swap raster
    const cog = monthlyData?.[monthIndex]?.cogUrl;
    if (cog) {
      try {
        if (m.getLayer('monthly-cog-layer')) { m.removeLayer('monthly-cog-layer'); }
        if (m.getSource('monthly-cog')) { m.removeSource('monthly-cog'); }
      } catch (err) {}
      try {
        m.addSource('monthly-cog', { type: 'raster', tiles: [cog], tileSize: 256 });
        m.addLayer({ id: 'monthly-cog-layer', source: 'monthly-cog', type: 'raster', paint: { 'raster-opacity': 0.45 } }, 'fields-halo');
      } catch (err) { console.warn('COG add failed', err); }
    } else {
      // remove if exists
      try { if (m.getLayer('monthly-cog-layer')) { m.removeLayer('monthly-cog-layer'); } if (m.getSource('monthly-cog')) m.removeSource('monthly-cog'); } catch (err) {}
    }

    // reposition overlays for activeField(s)
    if (activeField && activeField.properties) {
      try {
        const centroid = turfCentroid(activeField as any);
        const [lng, lat] = centroid.geometry.coordinates;
        const p = m.project([lng, lat]);
        setOverlayPositions(prev => ({ ...prev, [activeField.properties!.id]: { left: p.x, top: p.y } }));
      } catch (err) {}
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [monthIndex, computedGeoJSON, mapReady]);

  // update overlay positions on move/zoom so anchored cards follow
  useEffect(() => {
    const m = mapRef.current;
    if (!m) return;
    const onMove = () => {
      // recalc for any overlays we have (activeField IDs)
      const ids = Object.keys(overlayPositions);
      let newPos: Record<string, { left: number; top: number }> = {};
      ids.forEach(id => {
        const f = (computedGeoJSON.features as any[]).find((ff: any) => String(ff.properties.id) === String(id));
        if (!f) return;
        try {
          const centroid = turfCentroid(f);
          const [lng, lat] = centroid.geometry.coordinates;
          const p = m.project([lng, lat]);
          newPos[id] = { left: p.x, top: p.y };
        } catch (err) {}
      });
      if (Object.keys(newPos).length) setOverlayPositions(prev => ({ ...prev, ...newPos }));

      // Update zone card positions - only if positions have actually changed
      const newZonePositions: Record<string, { left: number; top: number }> = {};
      let positionsChanged = false;
      
      computedGeoJSON.features.forEach((f: any) => {
        try {
          const centroid = turfCentroid(f);
          const [lng, lat] = centroid.geometry.coordinates;
          const p = m.project([lng, lat]);
          const newPos = { left: p.x, top: p.y };
          newZonePositions[f.properties.id] = newPos;
          
          // Check if position actually changed
          const currentPos = zoneCardPositions[f.properties.id];
          if (!currentPos || Math.abs(currentPos.left - newPos.left) > 5 || Math.abs(currentPos.top - newPos.top) > 5) {
            positionsChanged = true;
          }
        } catch (err) {}
      });
      
      // Only update if positions actually changed
      if (positionsChanged) {
        setZoneCardPositions(newZonePositions);
      }
    };
    m.on('move', onMove);
    m.on('zoom', onMove);
    return () => { m.off('move', onMove); m.off('zoom', onMove); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [overlayPositions, computedGeoJSON]);

  return (
    <div className="relative w-full" style={{ height }}>
      <div ref={containerRef} className="absolute inset-0" style={{ height }} />
      
      {/* Click outside to close popup */}
      {Object.keys(overlayPositions).length > 0 && (
        <div 
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 99998,
            pointerEvents: 'auto'
          }}
          onClick={() => {
            setActiveField(null);
            setOverlayPositions(() => ({}));
          }}
        />
      )}
    </div>
  );
}

// Export zone cards as a separate component to render at app level
export function ZoneCards({ 
  zoneCardPositions, 
  computedGeoJSON, 
  setActiveField, 
  setOverlayPositions,
  monthlyData,
  monthIndex,
  overlayPositions
}: {
  zoneCardPositions?: Record<string, { left: number; top: number }>;
  computedGeoJSON?: any;
  setActiveField: (field: any) => void;
  setOverlayPositions: (fn: (prev: Record<string, { left: number; top: number }>) => Record<string, { left: number; top: number }>) => void;
  monthlyData?: any[];
  monthIndex?: number;
  overlayPositions?: Record<string, { left: number; top: number }>;
}) {
  return (
    <>
      {/* Click outside to close popup */}
      {overlayPositions && Object.keys(overlayPositions).length > 0 && (
        <div 
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 999999,
            pointerEvents: 'auto'
          }}
          onClick={() => {
            setActiveField(null);
            setOverlayPositions(() => ({}));
          }}
        />
      )}

      {/* Zone Indicator Cards - Rendered at app level */}
      {zoneCardPositions && Object.entries(zoneCardPositions).map(([id, pos]) => {
        const f = (computedGeoJSON?.features as any[])?.find(ff => String(ff.properties.id) === String(id));
        if (!f) return null;
        
        return (
          <div key={`zone-${id}`} style={{
            position: 'fixed', left: pos.left, top: pos.top, transform: 'translate(-50%,-50%)',
            zIndex: 999999, pointerEvents: 'auto'
          }}>
            <div 
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('Zone card clicked:', f.properties.name);
                // Set active field and position for detailed popup
                setActiveField(f);
                setOverlayPositions(prev => ({ ...prev, [f.properties.id]: { left: pos.left, top: pos.top } }));
              }}
              style={{ 
                background: 'rgba(255,255,255,0.95)', 
                color: '#0b1320', 
                padding: '8px 12px', 
                borderRadius: 8, 
                boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
                cursor: 'pointer',
                border: '2px solid rgba(255,255,255,0.8)',
                fontSize: 14,
                fontWeight: 600,
                minWidth: 80,
                textAlign: 'center',
                transition: 'all 0.2s ease',
                userSelect: 'none'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,1)';
                e.currentTarget.style.transform = 'translate(-50%,-50%) scale(1.05)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.95)';
                e.currentTarget.style.transform = 'translate(-50%,-50%) scale(1)';
              }}
            >
              <div style={{ fontSize: 12, fontWeight: 700 }}>{f.properties.name}</div>
              <div style={{ fontSize: 10, opacity: 0.8 }}>{f.properties.acres} acres</div>
            </div>
          </div>
        );
      })}

      {/* Popup Window - Rendered at app level */}
      {overlayPositions && Object.entries(overlayPositions).map(([id, pos]) => {
        const position = pos as { left: number; top: number };
        const f = (computedGeoJSON?.features as any[])?.find(ff => String(ff.properties.id) === String(id));
        if (!f) return null;
        
        // Generate detailed insights based on zone and current month
        const currentNDVI = Number(f.properties._ndvi_display);
        const monthName = monthlyData?.[monthIndex || 0]?.month || 'January';
        
        // Enhanced farmer-friendly insights with percentages
        const getZoneInsight = (zoneId: number, ndvi: number, month: string) => {
          const seasonalData = {
            'Jan': { activity: 'Dormant Season', focus: 'Planning' },
            'Feb': { activity: 'Dormant Season', focus: 'Soil Prep' },
            'Mar': { activity: 'Planting Season', focus: 'Early Planting' },
            'Apr': { activity: 'Planting Season', focus: 'Main Planting' },
            'May': { activity: 'Growing Season', focus: 'Growth Monitoring' },
            'Jun': { activity: 'Growing Season', focus: 'Health Check' },
            'Jul': { activity: 'Stress Season', focus: 'Stress Management' },
            'Aug': { activity: 'Harvest Season', focus: 'Early Harvest' },
            'Sep': { activity: 'Harvest Season', focus: 'Main Harvest' },
            'Oct': { activity: 'Post-Harvest', focus: 'Soil Testing' },
            'Nov': { activity: 'Dormant Season', focus: 'Winter Prep' },
            'Dec': { activity: 'Dormant Season', focus: 'Planning' }
          };
          
          const season = seasonalData[month as keyof typeof seasonalData] || seasonalData['Jan'];
          
          // Calculate health percentage and metrics
          let healthPercentage, healthStatus, riskPercentage, recommendation, soil;
          let soilQuality, cropSuitability, weatherRisk, profitPotential;
          
          if (ndvi > 0.7) {
            healthPercentage = Math.round(85 + (ndvi - 0.7) * 50); // 85-100%
            healthStatus = 'Premium';
            riskPercentage = 15;
            soilQuality = 92;
            cropSuitability = 88;
            weatherRisk = 20;
            profitPotential = 95;
            if (month === 'Mar' || month === 'Apr') {
              recommendation = 'Plant corn immediately - optimal conditions';
            } else if (month === 'Jul' || month === 'Aug') {
              recommendation = 'Harvest ready - excellent yield potential';
            } else {
              recommendation = 'Maintain current practices - excellent health';
            }
          } else if (ndvi > 0.5) {
            healthPercentage = Math.round(65 + (ndvi - 0.5) * 100); // 65-85%
            healthStatus = 'Good';
            riskPercentage = 25;
            soilQuality = 78;
            cropSuitability = 72;
            weatherRisk = 30;
            profitPotential = 78;
            if (month === 'Mar' || month === 'Apr') {
              recommendation = 'Apply nitrogen fertilizer before planting';
            } else if (month === 'May' || month === 'Jun') {
              recommendation = 'Monitor growth - consider additional nutrients';
            } else {
              recommendation = 'Good conditions - continue current management';
            }
          } else if (ndvi > 0.3) {
            healthPercentage = Math.round(45 + (ndvi - 0.3) * 100); // 45-65%
            healthStatus = 'Average';
            riskPercentage = 45;
            soilQuality = 58;
            cropSuitability = 55;
            weatherRisk = 50;
            profitPotential = 55;
            if (month === 'Mar' || month === 'Apr') {
              recommendation = 'Install drainage tiles before planting';
            } else if (month === 'Jul' || month === 'Aug') {
              recommendation = 'Watch for stress - consider early harvest';
            } else {
              recommendation = 'Address soil issues - needs attention';
            }
          } else {
            healthPercentage = Math.round(ndvi * 150); // 0-45%
            healthStatus = 'Poor';
            riskPercentage = 75;
            soilQuality = 35;
            cropSuitability = 25;
            weatherRisk = 70;
            profitPotential = 25;
            if (month === 'Mar' || month === 'Apr') {
              recommendation = 'Emergency soil treatment required';
            } else if (month === 'Jul' || month === 'Aug') {
              recommendation = 'Harvest immediately - crop at risk';
            } else {
              recommendation = 'Major soil restoration needed';
            }
          }
          
          // Soil types and quality based on zone
          const soilData = {
            1: { type: 'Rich loamy soil with excellent drainage', quality: 92, ph: 6.8, organic: 4.2 },
            2: { type: 'Well-drained clay loam with good structure', quality: 78, ph: 6.5, organic: 3.8 },
            3: { type: 'Sandy loam with some compaction issues', quality: 65, ph: 6.2, organic: 2.9 },
            4: { type: 'Heavy clay with poor drainage', quality: 45, ph: 5.8, organic: 2.1 },
            5: { type: 'Rich organic soil with perfect drainage', quality: 88, ph: 7.1, organic: 4.8 }
          };
          
          const soilInfo = soilData[zoneId as keyof typeof soilData] || soilData[1];
          
          return { 
            healthPercentage, 
            healthStatus, 
            riskPercentage, 
            recommendation, 
            soil: soilInfo.type,
            soilQuality: soilInfo.quality,
            soilPh: soilInfo.ph,
            soilOrganic: soilInfo.organic,
            cropSuitability,
            weatherRisk,
            profitPotential,
            season: season.activity, 
            focus: season.focus 
          };
        };
        
        const insight = getZoneInsight(f.properties.id, currentNDVI, monthName);
        
        // Determine popup direction based on zone ID
        const zoneId = parseInt(id);
        const shouldOpenDownward = zoneId === 1 || zoneId === 2;
        const transform = shouldOpenDownward ? 'translate(-50%, 20%)' : 'translate(-50%,-120%)';
        
        return (
          <div key={id} style={{
            position: 'fixed', left: position.left, top: position.top, transform: transform,
            zIndex: 1000000, pointerEvents: 'auto'
          }}>
            <div style={{ width: 380, background: '#0b1320', color: '#fff', padding: 20, borderRadius: 12, boxShadow: '0 12px 32px rgba(2,6,23,0.8)', position: 'relative' }}>
              {/* Close Button */}
              <button
                onClick={() => {
                  setActiveField(null);
                  setOverlayPositions(prev => {
                    const newPos = { ...prev };
                    delete newPos[f.properties.id];
                    return newPos;
                  });
                }}
                style={{
                  position: 'absolute',
                  top: 12,
                  right: 12,
                  background: 'rgba(255,255,255,0.2)',
                  border: 'none',
                  color: '#fff',
                  width: 28,
                  height: 28,
                  borderRadius: '50%',
                  cursor: 'pointer',
                  fontSize: 18,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                ×
              </button>
              
              {/* Header */}
              <div style={{ fontSize: 20, fontWeight: 700, marginBottom: 16, paddingRight: 40 }}>
                {f.properties.name} • {f.properties.acres} acres
              </div>
              
              {/* Zone Health Overview */}
              <div style={{ marginBottom: 16, background: 'rgba(255,255,255,0.05)', padding: 12, borderRadius: 8 }}>
                <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 8, color: '#10b981' }}>Zone Health Overview</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <span style={{ fontSize: 14 }}>Overall Health:</span>
                  <div style={{ 
                    fontSize: 18, 
                    fontWeight: 700,
                    color: insight.healthPercentage > 80 ? '#10b981' : insight.healthPercentage > 60 ? '#f59e0b' : insight.healthPercentage > 40 ? '#f97316' : '#ef4444'
                  }}>
                    {insight.healthPercentage}%
                  </div>
                </div>
                <div style={{ 
                  width: '100%', 
                  height: 8, 
                  background: 'rgba(255,255,255,0.2)', 
                  borderRadius: 4,
                  overflow: 'hidden'
                }}>
                  <div style={{ 
                    width: `${insight.healthPercentage}%`, 
                    height: '100%', 
                    background: insight.healthPercentage > 80 ? '#10b981' : insight.healthPercentage > 60 ? '#f59e0b' : insight.healthPercentage > 40 ? '#f97316' : '#ef4444',
                    transition: 'width 0.3s ease'
                  }} />
                </div>
              </div>

              {/* Key Metrics Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
                {/* Soil Quality */}
                <div style={{ background: 'rgba(255,255,255,0.05)', padding: 10, borderRadius: 6 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 4, color: '#8b5cf6' }}>Soil Quality</div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: '#8b5cf6' }}>{insight.soilQuality}%</div>
                  <div style={{ fontSize: 10, opacity: 0.7 }}>pH: {insight.soilPh}</div>
                </div>
                
                {/* Crop Suitability */}
                <div style={{ background: 'rgba(255,255,255,0.05)', padding: 10, borderRadius: 6 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 4, color: '#06b6d4' }}>Crop Suitability</div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: '#06b6d4' }}>{insight.cropSuitability}%</div>
                  <div style={{ fontSize: 10, opacity: 0.7 }}>For {f.properties.crop}</div>
                </div>
                
                {/* Weather Risk */}
                <div style={{ background: 'rgba(255,255,255,0.05)', padding: 10, borderRadius: 6 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 4, color: '#f59e0b' }}>Weather Risk</div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: '#f59e0b' }}>{insight.weatherRisk}%</div>
                  <div style={{ fontSize: 10, opacity: 0.7 }}>Next 30 days</div>
                </div>
                
                {/* Profit Potential */}
                <div style={{ background: 'rgba(255,255,255,0.05)', padding: 10, borderRadius: 6 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 4, color: '#10b981' }}>Profit Potential</div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: '#10b981' }}>${Math.round(insight.profitPotential * 2.5)}/acre</div>
                  <div style={{ fontSize: 10, opacity: 0.7 }}>Projected yield</div>
                </div>
              </div>

              {/* Current Season & Focus */}
              <div style={{ marginBottom: 16 }}>
                <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 6, color: '#f59e0b' }}>Current Season</div>
                <div style={{ fontSize: 12, opacity: 0.9, background: 'rgba(255,255,255,0.1)', padding: 8, borderRadius: 6 }}>
                  {monthName} 2024 • {insight.season}<br />
                  <strong>Focus:</strong> {insight.focus}
                </div>
              </div>

              {/* Smart Recommendation */}
              <div style={{ marginBottom: 16 }}>
                <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 6, color: '#ef4444' }}>Smart Recommendation</div>
                <div style={{ fontSize: 12, opacity: 0.9, background: 'rgba(239, 68, 68, 0.1)', padding: 10, borderRadius: 6, border: '1px solid rgba(239, 68, 68, 0.2)' }}>
                  {insight.recommendation}
                </div>
              </div>

              {/* Soil Information */}
              <div style={{ marginBottom: 16 }}>
                <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 6, color: '#8b5cf6' }}>Soil Analysis</div>
                <div style={{ fontSize: 12, opacity: 0.9, lineHeight: 1.4 }}>
                  {insight.soil}<br />
                  <strong>Organic Matter:</strong> {insight.soilOrganic}% • <strong>NDVI:</strong> {Number(f.properties._ndvi_display).toFixed(2)}
                </div>
              </div>
              
              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: 8 }}>
                <button 
                  onClick={() => alert('Opening VRA export for ' + f.properties.name)} 
                  style={{ 
                    flex: 1, 
                    background: '#10b981', 
                    border: 'none', 
                    padding: '10px 12px', 
                    borderRadius: 6, 
                    color: '#fff',
                    fontSize: 12,
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'background 0.2s ease'
                  }}
                  onMouseEnter={(e) => (e.target as HTMLButtonElement).style.background = '#059669'}
                  onMouseLeave={(e) => (e.target as HTMLButtonElement).style.background = '#10b981'}
                >
                  📊 VRA Export
                </button>
                <button 
                  onClick={() => alert('Opening tasks for ' + f.properties.name)} 
                  style={{ 
                    flex: 1, 
                    background: '#3b82f6', 
                    color: '#fff', 
                    borderRadius: 6, 
                    border: 'none',
                    padding: '10px 12px',
                    fontSize: 12,
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'background 0.2s ease'
                  }}
                  onMouseEnter={(e) => (e.target as HTMLButtonElement).style.background = '#2563eb'}
                  onMouseLeave={(e) => (e.target as HTMLButtonElement).style.background = '#3b82f6'}
                >
                  📋 Tasks
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
}