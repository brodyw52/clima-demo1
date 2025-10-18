'use client';

import React, { useEffect, useRef, useState, useMemo } from 'react';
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
}

const SAMPLE_FIELDS: FeatureCollection = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      id: 1,
      properties: { 
        id: 1, 
        name: 'Zone 1', 
        ndvi: 0.78, 
        acres: 120, 
        crop: 'Corn', 
        pattern: false,
        soilHealth: 95,
        yieldPotential: '+18%',
        riskLevel: 'Low',
        recommendations: ['Plant corn immediately', 'Apply nitrogen fertilizer', 'Monitor soil moisture']
      },
      geometry: { type: 'Polygon', coordinates: [[[-95.72,37.095],[-95.71,37.095],[-95.71,37.105],[-95.72,37.105],[-95.72,37.095]]] }
    },
    {
      type: 'Feature',
      id: 2,
      properties: { 
        id: 2, 
        name: 'Zone 2', 
        ndvi: 0.42, 
        acres: 85, 
        crop: 'Soy', 
        pattern: true,
        soilHealth: 87,
        yieldPotential: '+12%',
        riskLevel: 'Medium',
        recommendations: ['Plant soybeans', 'Check drainage', 'Apply phosphorus']
      },
      geometry: { type: 'Polygon', coordinates: [[[-95.705,37.095],[-95.695,37.095],[-95.695,37.105],[-95.705,37.105],[-95.705,37.095]]] }
    },
    {
      type: 'Feature',
      id: 3,
      properties: { 
        id: 3, 
        name: 'Zone 3', 
        ndvi: 0.62, 
        acres: 60, 
        crop: 'Wheat', 
        pattern: false,
        soilHealth: 72,
        yieldPotential: '+8%',
        riskLevel: 'Medium',
        recommendations: ['Plant winter wheat', 'Improve drainage', 'Add organic matter']
      },
      geometry: { type: 'Polygon', coordinates: [[[-95.72,37.08],[-95.71,37.08],[-95.71,37.09],[-95.72,37.09],[-95.72,37.08]]] }
    },
    {
      type: 'Feature',
      id: 4,
      properties: { 
        id: 4, 
        name: 'Zone 4', 
        ndvi: 0.35, 
        acres: 95, 
        crop: 'Cover Crop', 
        pattern: true,
        soilHealth: 45,
        yieldPotential: '-5%',
        riskLevel: 'High',
        recommendations: ['Plant cover crops', 'Emergency soil treatment', 'Install drainage tiles']
      },
      geometry: { type: 'Polygon', coordinates: [[[-95.71,37.08],[-95.70,37.08],[-95.70,37.09],[-95.71,37.09],[-95.71,37.08]]] }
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
  height = '600px'
}: Props) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const [mapReady, setMapReady] = useState(false);
  const [monthIndex, setMonthIndex] = useState(initialMonth);
  const [hover, setHover] = useState<{ x: number; y: number; html: string } | null>(null);
  const [activeField, setActiveField] = useState<Feature<Polygon> | null>(null);
  const [overlayPositions, setOverlayPositions] = useState<Record<string, { left: number; top: number }>>({});

  // helper color ramp for NDVI-like value 0..1
  function ndviColor(v: number) {
    const x = Math.max(0, Math.min(1, v ?? 0));
    if (x > 0.66) return '#16a34a'; // green
    if (x > 0.33) return '#f59e0b'; // yellow
    return '#ef4444'; // red
  }

  // sample monthly zoneValues if provided; if not, fallback to per-feature property 'ndvi'
  const computedGeoJSON = useMemo(() => {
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

      // fill layer - transparent by default (no colors)
      m.addLayer({
        id: 'fields-fill',
        type: 'fill',
        source: 'fields',
        paint: {
          'fill-color': 'rgba(255, 255, 255, 0)',
          'fill-opacity': 0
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
        filter: ['==', ['get', 'id'], 2] // demo: show activity over Field B
      });

      // interactivity
      // hover - show simple zone info
      m.on('mousemove', 'fields-fill', (e) => {
        if (!e.features || !e.features.length) return;
        const f = e.features[0];
        const props = f.properties || {};
        const html = `<div style="font-size:13px;font-family:Inter,system-ui;"><strong>${props.name}</strong><br/>${props.acres} acres • ${props.crop}</div>`;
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

      // click: show detailed zone insights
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
    if (activeField) {
      try {
        const centroid = turfCentroid(activeField as any);
        const [lng, lat] = centroid.geometry.coordinates;
        const p = m.project([lng, lat]);
        setOverlayPositions(prev => ({ ...prev, [activeField.properties.id]: { left: p.x, top: p.y } }));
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
      
      // Force re-render of zone cards
      setOverlayPositions(prev => ({ ...prev }));
    };
    m.on('move', onMove);
    m.on('zoom', onMove);
    return () => { m.off('move', onMove); m.off('zoom', onMove); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [overlayPositions, computedGeoJSON]);

  return (
    <div className="relative w-full" style={{ height }}>
      <div ref={containerRef} className="absolute inset-0" style={{ height }} />

      {/* top-left mini controls */}
      <div style={{ position: 'absolute', left: 12, top: 12, zIndex: 50 }}>
        <div style={{ background: 'rgba(10,10,10,0.7)', color: '#fff', padding: 8, borderRadius: 8, fontSize: 13 }}>
          <div style={{ fontWeight: 700 }}>Now • {monthlyData[monthIndex]?.month}</div>
          <div style={{ opacity: 0.85, fontSize: 12 }}>NDVI snapshot • interactive</div>
        </div>
      </div>

      {/* hover tooltip (simple) */}
      {hover && (
        <div style={{
          position: 'absolute', zIndex: 60, pointerEvents: 'none',
          left: hover.x, top: hover.y, transform: 'translate(-8px,-100%)',
          background: 'rgba(255,255,255,0.98)', padding: '8px 10px', borderRadius: 8, boxShadow: '0 6px 18px rgba(11,12,16,0.28)'
        }} dangerouslySetInnerHTML={{ __html: hover.html }} />
      )}

      {/* Zone cards - show by default for all zones */}
      {computedGeoJSON.features.map((f: any) => {
        const centroid = turfCentroid(f);
        const [lng, lat] = centroid.geometry.coordinates;
        const p = mapRef.current ? mapRef.current.project([lng, lat]) : { x: 0, y: 0 };
        
        return (
          <div key={f.properties.id} style={{
            position: 'absolute', left: p.x, top: p.y, transform: 'translate(-50%,-120%)',
            zIndex: 60, pointerEvents: 'auto'
          }}>
            <div style={{ 
              width: 80, 
              height: 80, 
              background: 'rgba(255,255,255,0.95)', 
              color: '#0b1320', 
              padding: 8, 
              borderRadius: 12, 
              boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              border: '2px solid #16a34a'
            }}
            onClick={() => {
              setActiveField(f);
              setOverlayPositions(prev => ({ ...prev, [f.properties.id]: { left: p.x, top: p.y } }));
            }}>
              <div style={{ fontSize: 18, fontWeight: 700, color: '#16a34a' }}>{f.properties.name}</div>
              <div style={{ fontSize: 10, opacity: 0.7, textAlign: 'center' }}>{f.properties.acres} acres</div>
            </div>
          </div>
        );
      })}

      {/* Detailed insights card for clicked zone */}
      {Object.entries(overlayPositions).map(([id, pos]) => {
        const f = (computedGeoJSON.features as any[]).find(ff => String(ff.properties.id) === String(id));
        if (!f) return null;
        return (
          <div key={`detail-${id}`} style={{
            position: 'absolute', left: pos.left, top: pos.top, transform: 'translate(-50%,-120%)',
            zIndex: 70, pointerEvents: 'auto'
          }}>
            <div style={{ 
              width: 280, 
              background: '#0b1320', 
              color: '#fff', 
              padding: 16, 
              borderRadius: 12, 
              boxShadow: '0 8px 24px rgba(2,6,23,0.6)',
              border: '1px solid #16a34a'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <div style={{ fontSize: 16, fontWeight: 700 }}>{f.properties.name} Insights</div>
                <button 
                  onClick={() => setOverlayPositions(prev => {
                    const newPos = { ...prev };
                    delete newPos[id];
                    return newPos;
                  })}
                  style={{ 
                    background: 'none', 
                    border: 'none', 
                    color: '#fff', 
                    fontSize: 18, 
                    cursor: 'pointer',
                    opacity: 0.7
                  }}
                >
                  ×
                </button>
              </div>
              
              <div style={{ fontSize: 12, opacity: 0.85, marginBottom: 12 }}>
                <div style={{ marginBottom: 4 }}><strong>Size:</strong> {f.properties.acres} acres</div>
                <div style={{ marginBottom: 4 }}><strong>Recommended Crop:</strong> {f.properties.crop}</div>
                <div style={{ marginBottom: 4 }}><strong>Soil Health:</strong> {f.properties.soilHealth}%</div>
                <div style={{ marginBottom: 4 }}><strong>Yield Potential:</strong> {f.properties.yieldPotential}</div>
                <div style={{ marginBottom: 8 }}><strong>Risk Level:</strong> {f.properties.riskLevel}</div>
              </div>

              <div style={{ marginBottom: 12 }}>
                <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 6, color: '#16a34a' }}>Recommendations:</div>
                <ul style={{ fontSize: 11, opacity: 0.9, margin: 0, paddingLeft: 16 }}>
                  {f.properties.recommendations.map((rec: string, idx: number) => (
                    <li key={idx} style={{ marginBottom: 2 }}>{rec}</li>
                  ))}
                </ul>
              </div>

              <div style={{ display: 'flex', gap: 8 }}>
                <button 
                  onClick={() => alert('Open VRA export for ' + f.properties.name)} 
                  style={{ 
                    flex: 1, 
                    background: '#16a34a', 
                    border: 'none', 
                    padding: '8px 12px', 
                    borderRadius: 6, 
                    color: '#fff',
                    fontSize: 12,
                    fontWeight: 600,
                    cursor: 'pointer'
                  }}
                >
                  VRA Export
                </button>
                <button 
                  onClick={() => alert('Open tasks for ' + f.properties.name)} 
                  style={{ 
                    flex: 1, 
                    background: '#fff', 
                    color: '#0b1320', 
                    borderRadius: 6, 
                    border: 'none',
                    fontSize: 12,
                    fontWeight: 600,
                    cursor: 'pointer'
                  }}
                >
                  Tasks
                </button>
              </div>
            </div>
          </div>
        );
      })}


    </div>
  );
}
