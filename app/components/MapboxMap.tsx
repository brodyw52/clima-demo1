'use client';

import { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';

interface MapboxMapProps {
  timeSlider: number;
  monthlyData: any[];
  selectedLocation: string;
}

export default function MapboxMap({ timeSlider, monthlyData, selectedLocation }: MapboxMapProps) {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const [mapLoaded, setMapLoaded] = useState(false);

  useEffect(() => {
    if (map.current) return; // Initialize map only once

    // Use your real Mapbox token
    mapboxgl.accessToken = 'pk.eyJ1IjoibWF0ZWRvcnQiLCJhIjoiY21nd2p5aWtoMTJqOTJqcTFxbHVtNHI4NiJ9.VPYEVxO9TPpJASAVkWOzXQ';

    console.log('Initializing Mapbox with token:', mapboxgl.accessToken);

    try {
      map.current = new mapboxgl.Map({
        container: mapContainer.current!,
        style: 'mapbox://styles/mapbox/satellite-v9', // Use Mapbox's built-in satellite style
        center: [-95.7129, 37.0902], // Kansas agricultural area coordinates
        zoom: 15,
        pitch: 0,
        bearing: 0,
        maxZoom: 20,
        minZoom: 10
      });

      console.log('Mapbox map created successfully with satellite style');
    } catch (error) {
      console.error('Mapbox initialization error:', error);
      return;
    }

    // Add navigation controls
    map.current.addControl(new mapboxgl.NavigationControl(), 'top-right');

    map.current.on('load', () => {
      console.log('Mapbox map loaded successfully');
      setMapLoaded(true);
    });

    map.current.on('error', (e) => {
      console.error('Mapbox error:', e);
      console.error('Error details:', e.error);
    });

    map.current.on('styleimagemissing', (e) => {
      console.warn('Style image missing:', e.id);
    });

    map.current.on('style.load', () => {
      console.log('Mapbox style loaded');
      // Add agriculture zones if not already added
      if (map.current && !map.current.getSource('agriculture-zones')) {
        addAgricultureZones();
      }
    });

    // Function to add agriculture zones
    const addAgricultureZones = () => {
      if (!map.current) return;
      
      map.current.addSource('agriculture-zones', {
        type: 'geojson',
        data: {
          type: 'FeatureCollection',
          features: [
            {
              type: 'Feature',
              properties: { id: 1, name: 'Zone 1', acres: 145 },
              geometry: {
                type: 'Polygon',
                coordinates: [[
                  [-95.720, 37.095],
                  [-95.710, 37.095],
                  [-95.710, 37.105],
                  [-95.720, 37.105],
                  [-95.720, 37.095]
                ]]
              }
            },
            {
              type: 'Feature',
              properties: { id: 2, name: 'Zone 2', acres: 112 },
              geometry: {
                type: 'Polygon',
                coordinates: [[
                  [-95.705, 37.095],
                  [-95.695, 37.095],
                  [-95.695, 37.105],
                  [-95.705, 37.105],
                  [-95.705, 37.095]
                ]]
              }
            },
            {
              type: 'Feature',
              properties: { id: 3, name: 'Zone 3', acres: 98 },
              geometry: {
                type: 'Polygon',
                coordinates: [[
                  [-95.720, 37.080],
                  [-95.710, 37.080],
                  [-95.710, 37.090],
                  [-95.720, 37.090],
                  [-95.720, 37.080]
                ]]
              }
            },
            {
              type: 'Feature',
              properties: { id: 4, name: 'Zone 4', acres: 127 },
              geometry: {
                type: 'Polygon',
                coordinates: [[
                  [-95.710, 37.075],
                  [-95.700, 37.075],
                  [-95.700, 37.085],
                  [-95.710, 37.085],
                  [-95.710, 37.075]
                ]]
              }
            },
            {
              type: 'Feature',
              properties: { id: 5, name: 'Zone 5', acres: 67 },
              geometry: {
                type: 'Polygon',
                coordinates: [[
                  [-95.705, 37.075],
                  [-95.695, 37.075],
                  [-95.695, 37.085],
                  [-95.705, 37.085],
                  [-95.705, 37.075]
                ]]
              }
            },
            {
              type: 'Feature',
              properties: { id: 6, name: 'Zone 6', acres: 56 },
              geometry: {
                type: 'Polygon',
                coordinates: [[
                  [-95.700, 37.090],
                  [-95.690, 37.090],
                  [-95.690, 37.100],
                  [-95.700, 37.100],
                  [-95.700, 37.090]
                ]]
              }
            },
            {
              type: 'Feature',
              properties: { id: 7, name: 'Zone 7', acres: 89 },
              geometry: {
                type: 'Polygon',
                coordinates: [[
                  [-95.715, 37.070],
                  [-95.705, 37.070],
                  [-95.705, 37.080],
                  [-95.715, 37.080],
                  [-95.715, 37.070]
                ]]
              }
            },
            {
              type: 'Feature',
              properties: { id: 8, name: 'Zone 8', acres: 134 },
              geometry: {
                type: 'Polygon',
                coordinates: [[
                  [-95.690, 37.070],
                  [-95.680, 37.070],
                  [-95.680, 37.080],
                  [-95.690, 37.080],
                  [-95.690, 37.070]
                ]]
              }
            }
          ]
        }
      });

      // Add agriculture zones layer
      map.current.addLayer({
        id: 'agriculture-zones',
        type: 'fill',
        source: 'agriculture-zones',
        paint: {
          'fill-color': [
            'case',
            ['==', ['get', 'id'], 1], monthlyData[timeSlider]?.zoneColors[0]?.replace('bg-', '#') || '#22c55e',
            ['==', ['get', 'id'], 2], monthlyData[timeSlider]?.zoneColors[1]?.replace('bg-', '#') || '#eab308',
            ['==', ['get', 'id'], 3], monthlyData[timeSlider]?.zoneColors[2]?.replace('bg-', '#') || '#ef4444',
            ['==', ['get', 'id'], 4], monthlyData[timeSlider]?.zoneColors[3]?.replace('bg-', '#') || '#22c55e',
            ['==', ['get', 'id'], 5], monthlyData[timeSlider]?.zoneColors[4]?.replace('bg-', '#') || '#eab308',
            ['==', ['get', 'id'], 6], monthlyData[timeSlider]?.zoneColors[5]?.replace('bg-', '#') || '#ef4444',
            ['==', ['get', 'id'], 7], monthlyData[timeSlider]?.zoneColors[6]?.replace('bg-', '#') || '#8b5cf6',
            ['==', ['get', 'id'], 8], monthlyData[timeSlider]?.zoneColors[7]?.replace('bg-', '#') || '#06b6d4',
            '#6b7280'
          ],
          'fill-opacity': 0.7
        }
      });

      // Add zone labels
      map.current.addLayer({
        id: 'zone-labels',
        type: 'symbol',
        source: 'agriculture-zones',
        layout: {
          'text-field': ['get', 'name'],
          'text-font': ['Open Sans Bold', 'Arial Unicode MS Bold'],
          'text-size': 12,
          'text-anchor': 'center'
        },
        paint: {
          'text-color': '#ffffff',
          'text-halo-color': '#000000',
          'text-halo-width': 2
        }
      });
    };

    return () => {
      if (map.current) {
        map.current.remove();
      }
    };
  }, []);

  // Update zone colors when timeSlider changes
  useEffect(() => {
    if (map.current && mapLoaded) {
      map.current.setPaintProperty('agriculture-zones', 'fill-color', [
        'case',
        ['==', ['get', 'id'], 1], monthlyData[timeSlider]?.zoneColors[0]?.replace('bg-', '#') || '#22c55e',
        ['==', ['get', 'id'], 2], monthlyData[timeSlider]?.zoneColors[1]?.replace('bg-', '#') || '#eab308',
        ['==', ['get', 'id'], 3], monthlyData[timeSlider]?.zoneColors[2]?.replace('bg-', '#') || '#ef4444',
        ['==', ['get', 'id'], 4], monthlyData[timeSlider]?.zoneColors[3]?.replace('bg-', '#') || '#22c55e',
        ['==', ['get', 'id'], 5], monthlyData[timeSlider]?.zoneColors[4]?.replace('bg-', '#') || '#eab308',
        ['==', ['get', 'id'], 6], monthlyData[timeSlider]?.zoneColors[5]?.replace('bg-', '#') || '#ef4444',
        ['==', ['get', 'id'], 7], monthlyData[timeSlider]?.zoneColors[6]?.replace('bg-', '#') || '#8b5cf6',
        ['==', ['get', 'id'], 8], monthlyData[timeSlider]?.zoneColors[7]?.replace('bg-', '#') || '#06b6d4',
        '#6b7280'
      ]);
    }
  }, [timeSlider, monthlyData, mapLoaded]);

  return (
    <div className="relative w-full h-full">
      <div ref={mapContainer} className="w-full h-full rounded-lg" />
      
      {/* Map controls overlay */}
      <div className="absolute top-4 left-4 bg-black/70 text-white px-3 py-2 rounded text-xs font-mono">
        <div>Lat: 37.0902°N</div>
        <div>Lon: 95.7129°W</div>
        <div>Alt: 320m</div>
      </div>

      {/* Data source */}
      <div className="absolute top-4 right-4 bg-black/70 text-white px-3 py-2 rounded text-xs">
        <div className="flex items-center gap-2">
          <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 2L3 7v11h4v-6h6v6h4V7l-7-5z"/>
          </svg>
          <span>Mapbox • Maxar</span>
        </div>
      </div>

      {/* Legend */}
      <div className="absolute bottom-4 right-4 bg-black/70 text-white px-4 py-3 rounded text-xs">
        <div className="font-bold mb-2">NDVI Analysis</div>
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-600 rounded"></div>
            <span>0.8-1.0 (Optimal)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-yellow-500 rounded"></div>
            <span>0.4-0.8 (Moderate)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-500 rounded"></div>
            <span>0.0-0.4 (Stress)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-gray-400 rounded"></div>
            <span>No Data</span>
          </div>
        </div>
      </div>
    </div>
  );
}
