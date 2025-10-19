'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface SatelliteResultScreenProps {
  onClose: () => void;
}

// Hardcoded data for each segment (8 zones)
const segmentData = {
  1: {
    name: 'Zone 1 - Good Soil',
    health: 70,
    soilQuality: 68,
    cropSuitability: 65,
    weatherRisk: 25,
    profitPotential: 70,
    soilType: 'Well-drained clay loam with good structure',
    soilPh: 6.4,
    organicMatter: 3.1,
    recommendation: 'Apply nitrogen fertilizer and monitor soil moisture',
    season: 'Growing Season',
    focus: 'Growth Monitoring',
    ndvi: 0.62,
    acres: 120,
    crop: 'Corn'
  },
  2: {
    name: 'Zone 2 - Fair Soil',
    health: 65,
    soilQuality: 63,
    cropSuitability: 60,
    weatherRisk: 30,
    profitPotential: 65,
    soilType: 'Clay loam with moderate drainage issues',
    soilPh: 6.2,
    organicMatter: 2.8,
    recommendation: 'Improve drainage and apply balanced fertilizer',
    season: 'Growing Season',
    focus: 'Drainage Improvement',
    ndvi: 0.58,
    acres: 85,
    crop: 'Soybeans'
  },
  3: {
    name: 'Zone 3 - Poor Soil',
    health: 40,
    soilQuality: 38,
    cropSuitability: 35,
    weatherRisk: 60,
    profitPotential: 35,
    soilType: 'Compacted sandy loam with severe drainage issues',
    soilPh: 5.8,
    organicMatter: 2.1,
    recommendation: 'Emergency soil treatment and drainage installation required',
    season: 'Stress Season',
    focus: 'Emergency Treatment',
    ndvi: 0.38,
    acres: 60,
    crop: 'Wheat'
  },
  4: {
    name: 'Zone 4 - Excellent Soil',
    health: 85,
    soilQuality: 88,
    cropSuitability: 82,
    weatherRisk: 15,
    profitPotential: 88,
    soilType: 'Rich loamy soil with excellent drainage',
    soilPh: 6.9,
    organicMatter: 4.5,
    recommendation: 'Monitor bottom section for potential drainage issues - overall excellent conditions',
    season: 'Growing Season',
    focus: 'Bottom Section Monitoring',
    ndvi: 0.82,
    acres: 95,
    crop: 'Cover Crop'
  },
  5: {
    name: 'Zone 5 - Premium Soil',
    health: 90,
    soilQuality: 92,
    cropSuitability: 88,
    weatherRisk: 10,
    profitPotential: 92,
    soilType: 'Rich organic soil with perfect drainage',
    soilPh: 7.2,
    organicMatter: 5.1,
    recommendation: 'Optimal conditions - maintain current practices',
    season: 'Growing Season',
    focus: 'Health Check',
    ndvi: 0.85,
    acres: 75,
    crop: 'Alfalfa'
  },
  6: {
    name: 'Zone 6 - Good Soil',
    health: 75,
    soilQuality: 73,
    cropSuitability: 70,
    weatherRisk: 25,
    profitPotential: 75,
    soilType: 'Mixed soil with moderate fertility',
    soilPh: 6.5,
    organicMatter: 3.5,
    recommendation: 'Top section requires immediate attention - rest of zone good',
    season: 'Growing Season',
    focus: 'Top Section Emergency',
    ndvi: 0.68,
    acres: 90,
    crop: 'Barley'
  },
  7: {
    name: 'Zone 7 - Good Soil',
    health: 70,
    soilQuality: 68,
    cropSuitability: 65,
    weatherRisk: 30,
    profitPotential: 70,
    soilType: 'Mixed soil with some compaction issues',
    soilPh: 6.4,
    organicMatter: 3.2,
    recommendation: 'Red areas spreading - investigate malfunction or disease - yellow areas stable',
    season: 'Growing Season',
    focus: 'Disease Investigation',
    ndvi: 0.62,
    acres: 70,
    crop: 'Sunflower'
  },
  8: {
    name: 'Zone 8 - Excellent Soil',
    health: 85,
    soilQuality: 88,
    cropSuitability: 82,
    weatherRisk: 15,
    profitPotential: 88,
    soilType: 'Rich loamy soil with excellent drainage',
    soilPh: 6.9,
    organicMatter: 4.5,
    recommendation: 'Red and yellow areas spreading from zones 1 and 7 - monitor contamination',
    season: 'Growing Season',
    focus: 'Contamination Monitoring',
    ndvi: 0.82,
    acres: 45,
    crop: 'Avoid'
  }
};

// Segment positions around the satellite image (8 buttons positioned around the image)
const segmentPositions = {
  1: { x: 40, y: 40 }, // Top left
  2: { x: 57, y: 25 }, // Top center
  3: { x: 70, y: 20 }, // Top right
  4: { x: 75, y: 45 }, // Right center
  5: { x: 65, y: 6 }, // Bottom right
  6: { x: 55, y: 60 }, // Bottom center
  7: { x: 30, y: 80 }, // Bottom left
  8: { x: 23, y: 50 }  // Left center
};

export default function SatelliteResultScreen({ onClose }: SatelliteResultScreenProps) {
  const [selectedSegment, setSelectedSegment] = useState<number | null>(null);
  const [showReports, setShowReports] = useState(false);
  const [showTasks, setShowTasks] = useState(false);

  const getHealthColor = (health: number) => {
    if (health > 80) return '#10b981'; // green
    if (health > 60) return '#f59e0b'; // yellow
    if (health > 40) return '#f97316'; // orange
    return '#ef4444'; // red
  };

  const generateTasks = (zoneData: any) => {
    const tasks = [];
    
    // Base tasks based on health level
    if (zoneData.health < 50) {
      tasks.push({
        id: 1,
        title: "Emergency Soil Treatment",
        description: "Apply immediate soil amendments to improve health",
        priority: "High",
        dueDate: "Today",
        completed: false
      });
    } else if (zoneData.health < 70) {
      tasks.push({
        id: 1,
        title: "Soil Improvement Plan",
        description: "Develop and implement soil enhancement strategy",
        priority: "Medium",
        dueDate: "This Week",
        completed: false
      });
    }

    // Tasks based on specific recommendations
    if (zoneData.recommendation.includes('fertilizer')) {
      tasks.push({
        id: tasks.length + 1,
        title: "Apply Fertilizer",
        description: zoneData.recommendation,
        priority: zoneData.health < 60 ? "High" : "Medium",
        dueDate: "3 days",
        completed: false
      });
    }

    if (zoneData.recommendation.includes('drainage')) {
      tasks.push({
        id: tasks.length + 1,
        title: "Improve Drainage",
        description: "Install or repair drainage systems",
        priority: "High",
        dueDate: "1 week",
        completed: false
      });
    }

    if (zoneData.recommendation.includes('monitor')) {
      tasks.push({
        id: tasks.length + 1,
        title: "Monitor Conditions",
        description: "Set up regular monitoring schedule",
        priority: "Low",
        dueDate: "Ongoing",
        completed: false
      });
    }

    // Weather-related tasks
    if (zoneData.weatherRisk > 50) {
      tasks.push({
        id: tasks.length + 1,
        title: "Weather Protection",
        description: "Implement weather protection measures",
        priority: "Medium",
        dueDate: "Before next storm",
        completed: false
      });
    }

    // Crop-specific tasks
    if (zoneData.crop === 'Corn') {
      tasks.push({
        id: tasks.length + 1,
        title: "Corn Maintenance",
        description: "Check corn growth stage and apply appropriate treatments",
        priority: "Medium",
        dueDate: "Weekly",
        completed: false
      });
    }

    return tasks;
  };

  const handleSegmentClick = (segmentNumber: number) => {
    setSelectedSegment(segmentNumber);
  };

  const closePopup = () => {
    setSelectedSegment(null);
  };

  return (
    <div 
      className="w-full h-full bg-cream relative overflow-hidden flex items-center justify-center" 
      style={{ 
        height: '100vh', 
        width: '100vw',
        overflow: 'hidden',
        backgroundColor: '#F7F3E8', // Force cream color, prevent dark mode
        colorScheme: 'light', // Prevent dark mode
        position: 'fixed',
        top: 0,
        left: 0,
        zIndex: 50,
        touchAction: 'none',
        userSelect: 'none'
      }}
    >
      {/* Close Button - Bottom Center */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20"
      >
        <button
          onClick={onClose}
          className="bg-cream border-2 border-brown text-brown hover:bg-brown hover:text-cream px-6 py-3 rounded-full text-lg font-semibold transition-colors shadow-lg"
        >
          Close Demo
        </button>
      </motion.div>

      {/* Main Content Container */}
      <div className="flex items-center justify-center gap-6 w-full h-full px-4">
        {/* Farm Data Dashboard - Left Side */}
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="w-96 h-[95vh] bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-2xl border border-green/20 overflow-y-auto"
        >
          {/* Header */}
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-brown mb-2">Farm Overview</h2>
            <div className="w-16 h-1 bg-green mx-auto rounded-full"></div>
          </div>

          {/* Overall Health */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-lg font-semibold text-brown">Overall Health</span>
              <span className="text-2xl font-bold text-green">74%</span>
            </div>
            <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-green-400 to-green-600 rounded-full" style={{ width: '74%' }}></div>
            </div>
          </div>

          {/* Key Metrics Grid */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-green/10 p-3 rounded-lg">
              <div className="text-sm text-green font-semibold">Total Acres</div>
              <div className="text-xl font-bold text-brown">670</div>
            </div>
            <div className="bg-blue/10 p-3 rounded-lg">
              <div className="text-sm text-blue font-semibold">Active Zones</div>
              <div className="text-xl font-bold text-brown">8</div>
            </div>
            <div className="bg-orange/10 p-3 rounded-lg">
              <div className="text-sm text-orange font-semibold">Weather Risk</div>
              <div className="text-xl font-bold text-brown">Low</div>
            </div>
            <div className="bg-purple/10 p-3 rounded-lg">
              <div className="text-sm text-purple font-semibold">Season</div>
              <div className="text-xl font-bold text-brown">Spring</div>
            </div>
          </div>

          {/* Crop Status */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-brown mb-3">Crop Status</h3>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-brown">Corn</span>
                <span className="text-sm font-semibold text-green">45%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-brown">Soybeans</span>
                <span className="text-sm font-semibold text-green">30%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-brown">Wheat</span>
                <span className="text-sm font-semibold text-green">15%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-brown">Cover Crop</span>
                <span className="text-sm font-semibold text-green">10%</span>
              </div>
            </div>
          </div>

          {/* Financial Summary */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-brown mb-3">Financial Summary</h3>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-brown">Revenue</span>
                <span className="text-sm font-semibold text-green">$1.8M</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-brown">Costs</span>
                <span className="text-sm font-semibold text-orange">$1.2M</span>
              </div>
              <div className="flex justify-between items-center border-t pt-2">
                <span className="text-sm font-bold text-brown">Net Profit</span>
                <span className="text-sm font-bold text-green">$600K</span>
              </div>
            </div>
          </div>

          {/* Alerts */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-brown mb-3">Active Alerts</h3>
            <div className="space-y-2">
              <div className="flex items-center gap-2 p-2 bg-orange/10 rounded-lg">
                <div className="w-2 h-2 bg-orange rounded-full"></div>
                <span className="text-sm text-brown">Zone 4 needs attention</span>
              </div>
              <div className="flex items-center gap-2 p-2 bg-yellow/10 rounded-lg">
                <div className="w-2 h-2 bg-yellow rounded-full"></div>
                <span className="text-sm text-brown">Fertilizer due in 3 days</span>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div>
            <h3 className="text-lg font-semibold text-brown mb-3">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-2">
              <button className="bg-green/20 hover:bg-green/30 text-green px-3 py-2 rounded-lg text-sm font-semibold transition-colors">
                Export Data
              </button>
              <button 
                onClick={() => setShowReports(true)}
                className="bg-blue/20 hover:bg-blue/30 text-blue px-3 py-2 rounded-lg text-sm font-semibold transition-colors"
              >
                View Reports
              </button>
            </div>
          </div>
        </motion.div>

        {/* Satellite Image Container - Right Side */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="relative flex-1 max-w-4xl flex flex-col"
        >
          {/* Weather Data Section - Above Image */}
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="w-full bg-white/95 backdrop-blur-sm rounded-xl p-4 mb-4 shadow-lg border border-blue/20"
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-bold text-brown flex items-center gap-2">
                🌤️ Weather Conditions
              </h3>
              <span className="text-sm text-gray-600">Updated 2 min ago</span>
            </div>
            
            {/* Current Weather Row */}
            <div className="grid grid-cols-4 gap-4 mb-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">72°F</div>
                <div className="text-xs text-gray-600">Temperature</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">45%</div>
                <div className="text-xs text-gray-600">Humidity</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-600">8 mph</div>
                <div className="text-xs text-gray-600">Wind Speed</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-600">0.2"</div>
                <div className="text-xs text-gray-600">Rainfall</div>
              </div>
            </div>

            {/* 7-Day Farming Forecast */}
            <div className="border-t pt-3">
              <div className="text-sm font-semibold text-brown mb-2">7-Day Farming Forecast</div>
              <div className="flex gap-1 overflow-x-auto">
                {[
                  { day: 'Today', temp: '72°', farming: '🌱 Plant', risk: 'Low' },
                  { day: 'Mon', temp: '68°', farming: '🚜 Spray', risk: 'Low' },
                  { day: 'Tue', temp: '75°', farming: '🌱 Plant', risk: 'Low' },
                  { day: 'Wed', temp: '78°', farming: '💧 Irrigate', risk: 'Med' },
                  { day: 'Thu', temp: '73°', farming: '⛈️ Avoid', risk: 'High' },
                  { day: 'Fri', temp: '69°', farming: '🌧️ Wait', risk: 'High' },
                  { day: 'Sat', temp: '71°', farming: '🌱 Plant', risk: 'Low' }
                ].map((forecast, index) => (
                  <div key={index} className="flex-shrink-0 text-center p-2 bg-gray-50 rounded-lg min-w-[70px]">
                    <div className="text-xs font-semibold text-brown">{forecast.day}</div>
                    <div className="text-sm font-bold text-gray-700">{forecast.temp}</div>
                    <div className="text-xs text-green-600 mb-1">{forecast.farming}</div>
                    <div className={`text-xs px-1 py-0.5 rounded ${
                      forecast.risk === 'Low' ? 'bg-green-100 text-green-700' :
                      forecast.risk === 'Med' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {forecast.risk}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Farming Weather Alerts */}
            <div className="border-t pt-3 mt-3">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-sm font-semibold text-brown">Farming Alerts</span>
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-green-600">✅</span>
                  <span className="text-gray-700">Optimal conditions for planting</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-yellow-600">⚠️</span>
                  <span className="text-gray-700">Heavy rain expected Thursday - plan accordingly</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-blue-600">💡</span>
                  <span className="text-gray-700">Good wind conditions for spraying</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Satellite Image - Takes up remaining space */}
          <div className="relative flex-1">
          <img
            src="/satellite-image.png"
            alt="Satellite Image"
              className="w-full h-full object-contain rounded-lg shadow-2xl"
            style={{
              maxWidth: '100%',
                maxHeight: '100%',
              width: 'auto',
              height: 'auto',
              userSelect: 'none',
              pointerEvents: 'none',
              touchAction: 'none'
            }}
            draggable={false}
          />

          {/* Clickable Segment Buttons positioned around the image */}
          {Object.entries(segmentPositions).map(([segmentNumber, position]) => (
            <motion.button
              key={segmentNumber}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.8 + parseInt(segmentNumber) * 0.1 }}
              onClick={() => handleSegmentClick(parseInt(segmentNumber))}
              className={`absolute z-10 w-14 h-14 text-white rounded-full border-4 border-white shadow-lg transition-all duration-200 hover:scale-110 flex items-center justify-center font-bold text-xl ${
                segmentNumber === '1' || segmentNumber === '2' || segmentNumber === '6' || segmentNumber === '7'
                  ? 'bg-yellow-500 hover:bg-yellow-600' 
                  : segmentNumber === '3'
                  ? 'bg-red-500 hover:bg-red-600'
                  : segmentNumber === '4' || segmentNumber === '8'
                  ? 'bg-green-500 hover:bg-green-600 border-yellow-300'
                  : 'bg-green-500 hover:bg-green-600'
              }`}
              style={{
                left: `${position.x}%`,
                top: `${position.y}%`,
                transform: 'translate(-50%, -50%)'
              }}
            >
              {segmentNumber}
            </motion.button>
          ))}
          </div>
        </motion.div>
      </div>

      {/* Popup Modal */}
      <AnimatePresence>
        {selectedSegment && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4"
            onClick={closePopup}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 50 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="bg-white rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
              style={{ 
                backgroundColor: '#ffffff', // Force white background
                colorScheme: 'light' // Prevent dark mode
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {(() => {
                const data = segmentData[selectedSegment as keyof typeof segmentData];
                return (
                  <>
                    {/* Header */}
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-3xl font-bold text-gray-800">{data.name}</h2>
                      <button
                        onClick={closePopup}
                        className="text-gray-500 hover:text-gray-700 text-3xl font-light"
                      >
                        ×
                      </button>
                    </div>

                    {/* Zone Health Overview */}
                    <div className="mb-6 bg-gradient-to-r from-gray-50 to-gray-100 p-6 rounded-xl border border-gray-200">
                      <div className="text-xl font-semibold text-gray-800 mb-4">Zone Health Overview</div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-lg text-gray-700">Overall Health:</span>
                        <div className="text-3xl font-bold" style={{ color: getHealthColor(data.health) }}>{data.health}%</div>
                      </div>
                      <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full transition-all duration-1000 ease-out"
                          style={{ 
                            width: `${data.health}%`,
                            background: getHealthColor(data.health)
                          }}
                        />
                      </div>
                      {/* Health Level Indicator */}
                      <div className="mt-3 text-center">
                        <span className="text-sm px-3 py-1 rounded-full font-semibold" style={{ 
                          backgroundColor: getHealthColor(data.health) + '20',
                          color: getHealthColor(data.health)
                        }}>
                          {data.health > 80 ? 'Excellent' : 
                           data.health > 60 ? 'Good' : 
                           data.health > 40 ? 'Fair' : 'Poor'}
                        </span>
                      </div>
                    </div>

                    {/* Key Metrics Grid */}
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                        <div className="text-sm font-semibold text-purple-700 mb-2">Soil Quality</div>
                        <div className="text-2xl font-bold text-purple-600">{data.soilQuality}%</div>
                        <div className="text-xs text-gray-600">pH: {data.soilPh}</div>
                      </div>
                      
                      <div className="bg-cyan-50 p-4 rounded-lg border border-cyan-200">
                        <div className="text-sm font-semibold text-cyan-700 mb-2">Crop Suitability</div>
                        <div className="text-2xl font-bold text-cyan-600">{data.cropSuitability}%</div>
                        <div className="text-xs text-gray-600">For {data.crop}</div>
                      </div>
                      
                      <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                        <div className="text-sm font-semibold text-orange-700 mb-2">Weather Risk</div>
                        <div className="text-2xl font-bold text-orange-600">{data.weatherRisk}%</div>
                        <div className="text-xs text-gray-600">Next 30 days</div>
                      </div>
                      
                      <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                        <div className="text-sm font-semibold text-green-700 mb-2">Profit Potential</div>
                        <div className="text-2xl font-bold text-green-600">${Math.round(data.profitPotential * 2.5)}/acre</div>
                        <div className="text-xs text-gray-600">Projected yield</div>
                      </div>
                    </div>

                    {/* Current Season & Focus */}
                    <div className="mb-6">
                      <div className="text-lg font-semibold text-gray-800 mb-3">Current Season</div>
                      <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                        <div className="text-sm text-gray-700">
                          <strong>Season:</strong> {data.season}<br />
                          <strong>Focus:</strong> {data.focus}
                        </div>
                      </div>
                    </div>

                    {/* Smart Recommendation */}
                    <div className="mb-6">
                      <div className="text-lg font-semibold text-gray-800 mb-3">Smart Recommendation</div>
                      <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                        <div className="text-sm text-gray-700">{data.recommendation}</div>
                      </div>
                    </div>

                    {/* Soil Information */}
                    <div className="mb-6">
                      <div className="text-lg font-semibold text-gray-800 mb-3">Soil Analysis</div>
                      <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                        <div className="text-sm text-gray-700 space-y-1">
                          <div><strong>Soil Type:</strong> {data.soilType}</div>
                          <div><strong>Organic Matter:</strong> {data.organicMatter}%</div>
                          <div><strong>NDVI:</strong> {data.ndvi.toFixed(2)}</div>
                          <div><strong>Acres:</strong> {data.acres}</div>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-4">
                      <button 
                        onClick={() => setShowTasks(true)} 
                        className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
                      >
                        📋 View Tasks
                      </button>
                    </div>
                  </>
                );
              })()}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Reports Modal */}
      <AnimatePresence>
        {showReports && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4"
            onClick={() => setShowReports(false)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 50 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="bg-white rounded-2xl p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
              style={{ 
                backgroundColor: '#ffffff',
                colorScheme: 'light'
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-3xl font-bold text-brown">Farm Reports</h2>
                <button
                  onClick={() => setShowReports(false)}
                  className="text-gray-400 hover:text-gray-600 text-3xl transition-colors"
                >
                  ×
                </button>
              </div>

              {/* Reports Content */}
              <div className="space-y-6">
                {/* Executive Summary */}
                <div className="bg-green/10 p-6 rounded-xl border border-green/20">
                  <h3 className="text-xl font-bold text-brown mb-4">Executive Summary</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green">74%</div>
                      <div className="text-sm text-brown">Overall Health</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green">$600K</div>
                      <div className="text-sm text-brown">Net Profit</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green">+12%</div>
                      <div className="text-sm text-brown">vs Last Year</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green">Low</div>
                      <div className="text-sm text-brown">Risk Level</div>
                    </div>
                  </div>
                </div>

                {/* Zone Performance */}
                <div>
                  <h3 className="text-xl font-bold text-brown mb-4">Zone Performance Analysis</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {Object.entries(segmentData).map(([id, data]) => (
                      <div key={id} className="bg-gray-50 p-4 rounded-lg border">
                        <div className="flex justify-between items-center mb-2">
                          <h4 className="font-semibold text-brown">{data.name}</h4>
                          <span className="text-sm font-bold" style={{ color: data.health > 70 ? '#10b981' : data.health > 50 ? '#f59e0b' : '#ef4444' }}>
                            {data.health}%
                          </span>
                        </div>
                        <div className="text-sm text-gray-600 space-y-1">
                          <div>Soil Quality: {data.soilQuality}%</div>
                          <div>Crop Suitability: {data.cropSuitability}%</div>
                          <div>Profit Potential: ${Math.round(data.profitPotential * 2.5)}/acre</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Financial Breakdown */}
                <div>
                  <h3 className="text-xl font-bold text-brown mb-4">Financial Breakdown</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-green/10 p-4 rounded-lg">
                      <h4 className="font-semibold text-green mb-2">Revenue Sources</h4>
                      <div className="space-y-1 text-sm">
                        <div className="flex justify-between">
                          <span>Corn Sales</span>
                          <span>$810K</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Soybean Sales</span>
                          <span>$540K</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Wheat Sales</span>
                          <span>$270K</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Other</span>
                          <span>$180K</span>
                        </div>
                      </div>
                    </div>
                    <div className="bg-orange/10 p-4 rounded-lg">
                      <h4 className="font-semibold text-orange mb-2">Operating Costs</h4>
                      <div className="space-y-1 text-sm">
                        <div className="flex justify-between">
                          <span>Seeds & Fertilizer</span>
                          <span>$480K</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Equipment</span>
                          <span>$360K</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Labor</span>
                          <span>$240K</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Other</span>
                          <span>$120K</span>
                        </div>
                      </div>
                    </div>
                    <div className="bg-blue/10 p-4 rounded-lg">
                      <h4 className="font-semibold text-blue mb-2">Key Metrics</h4>
                      <div className="space-y-1 text-sm">
                        <div className="flex justify-between">
                          <span>ROI</span>
                          <span>50%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Cost/Acre</span>
                          <span>$1,791</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Revenue/Acre</span>
                          <span>$2,687</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Profit/Acre</span>
                          <span>$896</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Recommendations */}
                <div>
                  <h3 className="text-xl font-bold text-brown mb-4">Recommendations</h3>
                  <div className="space-y-3">
                    <div className="bg-yellow/10 p-4 rounded-lg border-l-4 border-yellow">
                      <h4 className="font-semibold text-brown">Immediate Actions</h4>
                      <p className="text-sm text-gray-600">Zone 4 requires soil treatment and drainage improvement. Schedule for next week.</p>
                    </div>
                    <div className="bg-green/10 p-4 rounded-lg border-l-4 border-green">
                      <h4 className="font-semibold text-brown">Optimization Opportunities</h4>
                      <p className="text-sm text-gray-600">Zones 1 and 5 are performing excellently. Consider expanding similar practices to other zones.</p>
                    </div>
                    <div className="bg-blue/10 p-4 rounded-lg border-l-4 border-blue">
                      <h4 className="font-semibold text-brown">Long-term Planning</h4>
                      <p className="text-sm text-gray-600">Consider crop rotation adjustments in Zones 3 and 7 to improve soil health and yields.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 mt-8 pt-6 border-t">
                <button
                  onClick={() => alert('Exporting detailed reports...')}
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-lg transition-colors"
                >
                  📊 Export Full Report
                </button>
                <button
                  onClick={() => setShowReports(false)}
                  className="flex-1 bg-gray-600 hover:bg-gray-700 text-white font-bold py-3 px-4 rounded-lg transition-colors"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tasks Modal */}
      <AnimatePresence>
        {showTasks && selectedSegment && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4"
            onClick={() => setShowTasks(false)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 50 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="bg-white rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
              style={{ 
                backgroundColor: '#ffffff',
                colorScheme: 'light'
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-3xl font-bold text-brown">
                  Tasks for {segmentData[selectedSegment as keyof typeof segmentData].name}
                </h2>
                <button
                  onClick={() => setShowTasks(false)}
                  className="text-gray-400 hover:text-gray-600 text-3xl transition-colors"
                >
                  ×
                </button>
              </div>

              {/* Tasks List */}
              <div className="space-y-4">
                {generateTasks(segmentData[selectedSegment as keyof typeof segmentData]).map((task, index) => (
                  <motion.div
                    key={task.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`p-4 rounded-lg border-l-4 ${
                      task.priority === 'High' ? 'bg-red-50 border-red-400' :
                      task.priority === 'Medium' ? 'bg-yellow-50 border-yellow-400' :
                      'bg-green-50 border-green-400'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <input
                            type="checkbox"
                            className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
                            checked={task.completed}
                            onChange={() => {
                              // Toggle task completion
                              task.completed = !task.completed;
                            }}
                          />
                          <h3 className={`text-lg font-semibold ${task.completed ? 'line-through text-gray-500' : 'text-gray-800'}`}>
                            {task.title}
                          </h3>
                        </div>
                        <p className="text-gray-600 text-sm mb-2">{task.description}</p>
                        <div className="flex items-center gap-4 text-xs">
                          <span className={`px-2 py-1 rounded-full font-semibold ${
                            task.priority === 'High' ? 'bg-red-100 text-red-700' :
                            task.priority === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                            'bg-green-100 text-green-700'
                          }`}>
                            {task.priority} Priority
                          </span>
                          <span className="text-gray-500">Due: {task.dueDate}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 mt-8 pt-6 border-t">
                <button
                  onClick={() => alert('Adding new task...')}
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-lg transition-colors"
                >
                  ➕ Add Task
                </button>
                <button
                  onClick={() => setShowTasks(false)}
                  className="flex-1 bg-gray-600 hover:bg-gray-700 text-white font-bold py-3 px-4 rounded-lg transition-colors"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
