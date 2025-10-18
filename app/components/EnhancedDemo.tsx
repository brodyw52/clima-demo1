'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { MapPin, Leaf, Shield, TrendingUp, AlertTriangle, DollarSign, CheckCircle, Satellite, Sun, BarChart3, Droplets, Zap, Calendar, Clock } from 'lucide-react';
import InteractiveFarmMap from './InteractiveFarmMap';

interface EnhancedDemoProps {
  onClose: () => void;
}


export default function EnhancedDemo({ onClose }: EnhancedDemoProps) {
  const [currentStep, setCurrentStep] = useState<'transition' | 'name' | 'location' | 'story' | 'results'>('transition');
  const [selectedName, setSelectedName] = useState<string>('');
  const [selectedLocation, setSelectedLocation] = useState<string>('');
  const [typewriterText, setTypewriterText] = useState('');
  const [showOptions, setShowOptions] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState('');
  const [timeSlider, setTimeSlider] = useState(0);
  const [showPopup, setShowPopup] = useState(false);

  const personas = [
    { name: 'Maria Rodriguez', icon: '👩‍🌾', color: 'text-tan', bgColor: 'bg-cream', borderColor: 'border-tan' },
    { name: 'James Thompson', icon: '👨‍🌾', color: 'text-green', bgColor: 'bg-cream', borderColor: 'border-green' },
    { name: 'Robert Chen', icon: '👨‍🌾', color: 'text-tan', bgColor: 'bg-cream', borderColor: 'border-tan' },
    { name: 'Sarah Johnson', icon: '👩‍🌾', color: 'text-green', bgColor: 'bg-cream', borderColor: 'border-green' },
    { name: 'Michael Brown', icon: '👨‍🌾', color: 'text-tan', bgColor: 'bg-cream', borderColor: 'border-tan' }
  ];

  const locations = [
    'Central Valley, California',
    'South Florida', 
    'West Texas',
    'Central Iowa',
    'Western Kansas'
  ];


  // Farm zones data - Algorithmically segmented
  const farmZones = [
    { id: 1, name: 'Zone 1', quality: 'Premium', color: 'bg-green', crop: 'Corn', area: '120 acres' },
    { id: 2, name: 'Zone 2', quality: 'Good', color: 'bg-tan', crop: 'Soybeans', area: '95 acres' },
    { id: 3, name: 'Zone 3', quality: 'Good', color: 'bg-tan', crop: 'Wheat', area: '110 acres' },
    { id: 4, name: 'Zone 4', quality: 'Average', color: 'bg-yellow-400', crop: 'Cover Crop', area: '85 acres' },
    { id: 5, name: 'Zone 5', quality: 'Poor', color: 'bg-red-400', crop: 'Avoid', area: '60 acres' },
    { id: 6, name: 'Zone 6', quality: 'Average', color: 'bg-yellow-400', crop: 'Barley', area: '75 acres' },
    { id: 7, name: 'Zone 7', quality: 'Premium', color: 'bg-green', crop: 'Corn', area: '35 acres' },
    { id: 8, name: 'Zone 8', quality: 'Poor', color: 'bg-red-400', crop: 'Avoid', area: '25 acres' }
  ];

  // Time-based suggestions and alerts with dynamic zone colors
  const monthlyData = [
    { 
      month: 'January', 
      suggestions: ['Plan crop rotation', 'Order seeds'], 
      alerts: ['Frost risk low'], 
      weather: 'Cold',
      zoneColors: ['bg-gray-400', 'bg-gray-400', 'bg-gray-400', 'bg-gray-400', 'bg-gray-400', 'bg-gray-400', 'bg-gray-400', 'bg-gray-400'],
      dataType: 'Dormant Season'
    },
    { 
      month: 'February', 
      suggestions: ['Prepare soil zones', 'Check irrigation'], 
      alerts: ['Late frost possible'], 
      weather: 'Cold',
      zoneColors: ['bg-gray-400', 'bg-gray-400', 'bg-gray-400', 'bg-gray-400', 'bg-gray-400', 'bg-gray-400', 'bg-gray-400', 'bg-gray-400'],
      dataType: 'Dormant Season'
    },
    { 
      month: 'March', 
      suggestions: ['Begin planting Zone 1-2', 'Apply fertilizer'], 
      alerts: ['Optimal planting window'], 
      weather: 'Mild',
      zoneColors: ['bg-green-500', 'bg-green-400', 'bg-yellow-400', 'bg-gray-400', 'bg-gray-400', 'bg-gray-400', 'bg-green-500', 'bg-gray-400'],
      dataType: 'Planting Progress'
    },
    { 
      month: 'April', 
      suggestions: ['Plant Zone 3-4', 'Monitor soil moisture'], 
      alerts: ['Rain expected'], 
      weather: 'Rainy',
      zoneColors: ['bg-green-600', 'bg-green-500', 'bg-green-400', 'bg-yellow-500', 'bg-gray-400', 'bg-yellow-400', 'bg-green-600', 'bg-gray-400'],
      dataType: 'Planting Progress'
    },
    { 
      month: 'May', 
      suggestions: ['Complete planting', 'Start irrigation'], 
      alerts: ['Drought risk increasing'], 
      weather: 'Warm',
      zoneColors: ['bg-green-600', 'bg-green-500', 'bg-green-500', 'bg-yellow-500', 'bg-red-400', 'bg-yellow-500', 'bg-green-600', 'bg-red-400'],
      dataType: 'Crop Health'
    },
    { 
      month: 'June', 
      suggestions: ['Monitor crop health', 'Adjust irrigation'], 
      alerts: ['Heat stress possible'], 
      weather: 'Hot',
      zoneColors: ['bg-green-500', 'bg-green-400', 'bg-yellow-500', 'bg-yellow-400', 'bg-red-500', 'bg-yellow-400', 'bg-green-500', 'bg-red-500'],
      dataType: 'Crop Health'
    },
    { 
      month: 'July', 
      suggestions: ['Harvest Zone 1 early', 'Apply pest control'], 
      alerts: ['Storm warning'], 
      weather: 'Hot',
      zoneColors: ['bg-green-400', 'bg-yellow-500', 'bg-yellow-400', 'bg-red-400', 'bg-red-500', 'bg-red-400', 'bg-green-400', 'bg-red-500'],
      dataType: 'Stress Levels'
    },
    { 
      month: 'August', 
      suggestions: ['Harvest Zone 2-3', 'Prepare storage'], 
      alerts: ['Hurricane season'], 
      weather: 'Hot',
      zoneColors: ['bg-yellow-500', 'bg-yellow-400', 'bg-red-400', 'bg-red-500', 'bg-red-600', 'bg-red-500', 'bg-yellow-500', 'bg-red-600'],
      dataType: 'Stress Levels'
    },
    { 
      month: 'September', 
      suggestions: ['Complete harvest', 'Plant cover crops'], 
      alerts: ['Early frost risk'], 
      weather: 'Mild',
      zoneColors: ['bg-yellow-400', 'bg-red-400', 'bg-red-500', 'bg-red-600', 'bg-gray-400', 'bg-red-600', 'bg-yellow-400', 'bg-gray-400'],
      dataType: 'Harvest Status'
    },
    { 
      month: 'October', 
      suggestions: ['Soil testing', 'Plan next season'], 
      alerts: ['Frost warning'], 
      weather: 'Cool',
      zoneColors: ['bg-gray-400', 'bg-gray-400', 'bg-gray-400', 'bg-gray-400', 'bg-gray-400', 'bg-gray-400', 'bg-gray-400', 'bg-gray-400'],
      dataType: 'Post-Harvest'
    },
    { 
      month: 'November', 
      suggestions: ['Winter preparation', 'Equipment maintenance'], 
      alerts: ['Freeze possible'], 
      weather: 'Cold',
      zoneColors: ['bg-gray-400', 'bg-gray-400', 'bg-gray-400', 'bg-gray-400', 'bg-gray-400', 'bg-gray-400', 'bg-gray-400', 'bg-gray-400'],
      dataType: 'Dormant Season'
    },
    { 
      month: 'December', 
      suggestions: ['Review analytics', 'Order supplies'], 
      alerts: ['Winter storm watch'], 
      weather: 'Cold',
      zoneColors: ['bg-gray-400', 'bg-gray-400', 'bg-gray-400', 'bg-gray-400', 'bg-gray-400', 'bg-gray-400', 'bg-gray-400', 'bg-gray-400'],
      dataType: 'Dormant Season'
    }
  ];

  const typewriterMessages = {
    name: "Hi there! I'm C.L.I.M.A., your agricultural intelligence assistant. What's your name?",
    location: `Nice to meet you, ${selectedName}! Where are you farming?`
  };

  const getPersonalStory = (name: string, location: string) => {
    // Generate compelling stories for any combination
    const nameProfiles = {
      'Maria Rodriguez': {
        age: 42,
        family: 'mother of three',
        children: ['8-year-old daughter Sofia', '12-year-old son Carlos'],
        additionalFamily: '78-year-old mother Rosa',
        background: 'grandfather Pedro immigrated from Mexico in 1965 with just $200 in his pocket',
        workEthic: 'worked 18-hour days, learning English at night',
        emotional: 'Sofia cried, asking if they\'d have to move away from the farm she loves, where she helps feed the chickens every morning and picks almonds with her grandmother'
      },
      'James Thompson': {
        age: 38,
        family: 'father of two',
        children: ['6-year-old son Jake', '9-year-old daughter Emma'],
        additionalFamily: 'wife Sarah',
        background: 'grandfather started this farm in 1985',
        workEthic: 'grew up climbing these trees, learning every branch by heart',
        emotional: 'Jake asked why daddy was always sad and why the trees were dying. Emma stopped asking to help pick because she could see the pain in her father\'s eyes'
      },
      'Robert Chen': {
        age: 45,
        family: 'father of four',
        children: ['17-year-old daughter Lily', '14-year-old son David'],
        additionalFamily: '',
        background: 'grandfather came from China and started with just 50 acres',
        workEthic: 'faced discrimination, worked in silence, and built this through sheer determination',
        emotional: 'Lily had to give up her college savings to help keep the farm running, postponing her dream of becoming a doctor. David asked if they\'d have to sell the farm and move to the city'
      },
      'Sarah Johnson': {
        age: 35,
        family: 'single mother of two',
        children: ['7-year-old son Tommy', '10-year-old daughter Grace'],
        additionalFamily: 'husband Mark died in a farming accident three years ago',
        background: 'running the farm alone since her husband\'s death',
        workEthic: 'trying to be both mother and father',
        emotional: 'Grace asked why mommy was always worried about the weather and if they\'d have to move to the city. Tommy stopped asking to ride the tractor because he could see how stressed his mother was'
      },
      'Michael Brown': {
        age: 50,
        family: 'grandfather',
        children: ['5-year-old granddaughter'],
        additionalFamily: 'son who was supposed to take over the farm',
        background: 'father started this farm in 1978',
        workEthic: 'farming here for 25 years',
        emotional: 'His granddaughter asked why grandpa\'s farm was broken and if the crops would grow back. His son is now considering moving to the city for a more stable job'
      }
    };

    const locationProfiles = {
      'Central Valley, California': {
        crop: 'almonds',
        challenge: 'wildfires',
        specific: 'wildfires came within 2 miles of the farm, forcing evacuation',
        impact: 'smoke damage destroyed 30% of the crop, costing $180,000',
        size: '500-acre operation'
      },
      'South Florida': {
        crop: 'citrus',
        challenge: 'hurricanes and rising sea levels',
        specific: 'Hurricane Ian destroyed 40% of the trees, and saltwater intrusion from rising seas is making the soil less fertile',
        impact: 'wife had to take a second job as a school nurse, working 12-hour shifts',
        size: '300-acre grove'
      },
      'West Texas': {
        crop: 'cotton',
        challenge: 'drought',
        specific: 'worst drought in decades, water restrictions forced choosing which fields to save',
        impact: 'irrigation costs tripled while yields dropped by 40%',
        size: '800-acre farm'
      },
      'Central Iowa': {
        crop: 'corn and soybeans',
        challenge: 'unpredictable weather',
        specific: 'late frost destroyed 30% of the crop, had to replant three times due to unexpected weather',
        impact: 'spending more time worrying about the weather than actually farming',
        size: '1,200-acre farm'
      },
      'Western Kansas': {
        crop: 'wheat',
        challenge: 'tornadoes and disease',
        specific: 'tornado destroyed 200 acres of winter wheat, and wheat rust disease reduced remaining yield by 25%',
        impact: 'watching profits disappear due to forces beyond control',
        size: '600-acre farm'
      }
    };

    const profile = nameProfiles[name as keyof typeof nameProfiles] || {
      age: 40,
      family: 'dedicated farmer',
      children: ['children'],
      additionalFamily: '',
      background: 'family has been farming for generations',
      workEthic: 'working hard to maintain the family legacy',
      emotional: 'worried about the future of their farm and family'
    };

    const locationProfile = locationProfiles[location as keyof typeof locationProfiles] || {
      crop: 'crops',
      challenge: 'climate change and unpredictable weather',
      specific: 'facing increasing challenges from climate change',
      impact: 'struggling with rising costs and decreasing yields',
      size: 'family farm'
    };

    return `Meet ${name}, a ${profile.age}-year-old ${profile.family} in ${location}. ${name}'s ${profile.background} and ${profile.workEthic}, building this into a ${locationProfile.size}. Now ${locationProfile.challenge} is threatening everything they've built. Last year, ${locationProfile.specific}. ${locationProfile.impact}. ${profile.emotional}. ${name} lay awake at night, terrified that their children wouldn't inherit the family legacy they'd worked so hard to create. They knew they needed a better way to protect not just their crops, but their family's future.`;
  };

  // Typewriter effect
  useEffect(() => {
    if (currentStep === 'name' || currentStep === 'location') {
      const message = typewriterMessages[currentStep];
      let index = 0;
      setTypewriterText('');
      setShowOptions(false);

      const timer = setInterval(() => {
        if (index < message.length) {
          setTypewriterText(message.slice(0, index + 1));
          index++;
        } else {
          clearInterval(timer);
          setTimeout(() => setShowOptions(true), 500);
        }
      }, 30);

      return () => clearInterval(timer);
    } else if (currentStep === 'story') {
      const message = getPersonalStory(selectedName, selectedLocation);
      let index = 0;
      setTypewriterText('');

      const timer = setInterval(() => {
        if (index < message.length) {
          setTypewriterText(message.slice(0, index + 1));
          index++;
        } else {
          clearInterval(timer);
        }
      }, 20); // Faster for story

      return () => clearInterval(timer);
    }
  }, [currentStep, selectedName, selectedLocation]);

  // Transition effect
  useEffect(() => {
    if (currentStep === 'transition') {
      const timer = setTimeout(() => {
        setCurrentStep('name');
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [currentStep]);

  const handleNameSelect = (name: string) => {
    setSelectedName(name);
    setTimeout(() => setCurrentStep('location'), 1000);
  };

  const handleLocationSelect = (location: string) => {
    setSelectedLocation(location);
    setTimeout(() => setCurrentStep('story'), 1000);
  };



  return (
    <div className="fixed inset-0 z-50 bg-cream">
      <AnimatePresence mode="wait">
        {currentStep === 'transition' && (
          <motion.div
            key="transition"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full h-full bg-brown flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="text-cream text-center"
            >
              <motion.div
                initial={{ rotate: 0 }}
                animate={{ rotate: 360 }}
                transition={{ duration: 2, ease: "easeInOut" }}
                className="w-24 h-24 mx-auto mb-8"
              >
                <Leaf className="w-full h-full" />
              </motion.div>
              <h2 className="text-4xl font-bold mb-4">Welcome to C.L.I.M.A.</h2>
              <p className="text-xl">Let's see how we can help your farm...</p>
            </motion.div>
          </motion.div>
        )}

        {currentStep === 'name' && (
          <motion.div
            key="name"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="w-full h-full bg-cream flex flex-col items-center justify-center p-8"
          >
            <div className="max-w-2xl w-full">
              <div className="mb-8">
                <div className="h-16 flex items-center">
                  <span className="text-2xl text-brown font-mono">
                    {typewriterText}
                    <motion.span
                      animate={{ opacity: [0, 1, 0] }}
                      transition={{ duration: 1, repeat: Infinity }}
                      className="ml-1"
                    >
                      |
                    </motion.span>
                  </span>
                </div>
              </div>

              {showOptions && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-4"
                >
                  {personas.map((persona, index) => (
                    <motion.button
                      key={persona.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleNameSelect(persona.name)}
                      className={`${persona.bgColor} ${persona.borderColor} border-2 p-6 rounded-xl text-left transition-all hover:shadow-lg`}
                    >
                      <div className="flex items-center gap-4">
                        <div className="text-4xl">
                          {persona.icon}
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-brown">{persona.name}</h3>
                        </div>
                      </div>
                    </motion.button>
                  ))}
                </motion.div>
              )}
            </div>
          </motion.div>
        )}

        {currentStep === 'location' && (
          <motion.div
            key="location"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="w-full h-full bg-cream flex flex-col items-center justify-center p-8"
          >
            <div className="max-w-2xl w-full">
              <div className="mb-8">
                <div className="h-16 flex items-center">
                  <span className="text-2xl text-brown font-mono">
                    {typewriterText}
                    <motion.span
                      animate={{ opacity: [0, 1, 0] }}
                      transition={{ duration: 1, repeat: Infinity }}
                      className="ml-1"
                    >
                      |
                    </motion.span>
                  </span>
                </div>
              </div>

              {showOptions && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-4"
                >
                  {locations.map((location, index) => (
                    <motion.button
                      key={location}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleLocationSelect(location)}
                      className="bg-cream border-2 border-green p-6 rounded-xl text-left transition-all hover:shadow-lg"
                    >
                      <div className="flex items-center gap-4">
                        <div className="text-green">
                          <MapPin className="w-8 h-8" />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-brown">{location}</h3>
                          <p className="text-brown opacity-75">Click to select this location</p>
                        </div>
                      </div>
                    </motion.button>
                  ))}
                </motion.div>
              )}
            </div>
          </motion.div>
        )}


        {currentStep === 'story' && (
          <motion.div
            key="story"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="w-full h-full bg-cream flex flex-col items-center justify-center p-8"
          >
            <div className="max-w-4xl w-full">
              {/* Header */}
              <div className="text-center mb-8">
                <h1 className="text-3xl font-bold text-brown mb-4">The Story</h1>
                <div className="w-24 h-1 bg-green mx-auto rounded-full"></div>
              </div>

              {/* Story Content */}
              <div className="bg-cream border-2 border-tan rounded-xl p-8 mb-8">
                <div className="min-h-[300px] flex items-center">
                  <div className="w-full">
                    <span className="text-xl text-brown leading-relaxed font-mono">
                      {typewriterText}
                      <motion.span
                        animate={{ opacity: [0, 1, 0] }}
                        transition={{ duration: 1, repeat: Infinity }}
                        className="ml-1"
                      >
                        |
                      </motion.span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Skip Button */}
              <div className="text-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setCurrentStep('results')}
                  className="bg-cream border-2 border-brown text-brown hover:bg-brown hover:text-cream px-8 py-3 rounded-full text-lg font-semibold transition-colors"
                >
                  Skip Story
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}

        {currentStep === 'results' && (
          <motion.div
            key="results"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="w-full h-full bg-gray-900 relative overflow-hidden"
          >
            {/* Full-Screen Interactive Farm Map Background */}
            <div className="absolute inset-0 z-0">
              <div className="w-full h-full bg-gray-900">
                <InteractiveFarmMap 
                  height="100vh"
                  initialMonth={timeSlider}
                  monthlyData={monthlyData.map(month => ({
                    month: month.month,
                    zoneValues: month.zoneColors.map(color => {
                      // Convert Tailwind color classes to NDVI values
                      if (color.includes('green')) return 0.7 + Math.random() * 0.2; // 0.7-0.9
                      if (color.includes('yellow')) return 0.4 + Math.random() * 0.3; // 0.4-0.7
                      if (color.includes('red')) return 0.1 + Math.random() * 0.3; // 0.1-0.4
                      if (color.includes('gray')) return 0.2 + Math.random() * 0.2; // 0.2-0.4
                      return 0.5; // default
                    })
                  }))}
                />
              </div>
            </div>

            {/* Overlay Data Panels */}
            <div className="relative z-10 p-6 h-full flex flex-col">
              {/* Top Weather Bar */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="flex items-center justify-between mb-4 p-4 bg-brown/90 backdrop-blur-sm rounded-lg"
              >
                <div className="flex items-center gap-4">
                  <div className="bg-cream text-brown px-4 py-2 rounded-lg">
                    <div className="text-sm font-medium">Now</div>
                    <div className="text-lg font-bold">Partly Cloudy</div>
                    <div className="text-sm">72°F</div>
                  </div>
                  <div className="flex gap-3 text-cream text-sm">
                    <div>Precipitation: 0.3 mm</div>
                    <div>Humidity: 44%</div>
                    <div>Clouds: 3%</div>
                    <div>Wind: 1 m/s ↑</div>
                  </div>
                </div>
                <button className="bg-cream text-brown px-4 py-2 rounded-lg font-medium">
                  After
                </button>
              </motion.div>

              {/* Floating Data Panels */}
              <div className="flex-1 relative">
                {/* Left Side Panels */}
                <div className="absolute left-0 top-0 space-y-4 w-80">
                  {/* Growth Stages Panel */}
                  <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                    className="bg-brown/90 backdrop-blur-sm text-cream p-4 rounded-lg"
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <h3 className="font-semibold">Growth stages</h3>
                      <div className="w-4 h-4 bg-cream/20 rounded-full flex items-center justify-center text-xs">i</div>
                    </div>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-2 h-2 bg-green rounded-full"></div>
                      <div className="w-2 h-2 bg-green rounded-full"></div>
                      <div className="w-2 h-2 bg-green rounded-full"></div>
                      <div className="w-2 h-2 bg-cream/30 rounded-full"></div>
                      <div className="w-2 h-2 bg-cream/30 rounded-full"></div>
                    </div>
                    <div className="text-xs text-cream/75 mb-2">Start date: 2024-01-15</div>
                    <div className="flex items-center gap-2 text-sm">
                      <button className="text-cream/75">←</button>
                      <span className="text-xs">BBCH 41-50 Development of harvestable vegetative plant parts</span>
                      <button className="text-cream/75">→</button>
                    </div>
                  </motion.div>

                  {/* Activities Panel */}
                  <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                    className="bg-brown/90 backdrop-blur-sm text-cream p-4 rounded-lg"
                  >
                    <h3 className="font-semibold mb-3">Activities:</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 bg-green rounded"></div>
                        <span>Harvesting (15 Jan - 18 Jan)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 bg-tan rounded"></div>
                        <span>Spraying (20 Jan - 22 Jan)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 bg-green rounded"></div>
                        <span>Tillage (25 Jan - 28 Jan)</span>
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Center Panels */}
                <div className="absolute left-1/2 top-0 transform -translate-x-1/2 space-y-4 w-80">
                  {/* Variable Rate Application Panel */}
                  <motion.div
                    initial={{ opacity: 0, y: -50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="bg-brown/90 backdrop-blur-sm text-cream p-4 rounded-lg"
                  >
                    <h3 className="font-semibold mb-3">Variable rate application</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-green rounded-full"></div>
                          <span>Higher vegetation</span>
                        </div>
                        <span>70</span>
                      </div>
                      <div className="text-xs text-cream/75">42.09 ha/79.41% • Average NDVI: 0.82</div>
                      
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-tan rounded-full"></div>
                          <span>Zone 3</span>
                        </div>
                        <span>80</span>
                      </div>
                      <div className="text-xs text-cream/75">4.29 ha/8.10% • Average NDVI: 0.7</div>
                      
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                          <span>Lower vegetation</span>
                        </div>
                        <span>20</span>
                      </div>
                      <div className="text-xs text-cream/75">6.62 ha/12.49% • Average NDVI: 0.5</div>
                      
                      <div className="border-t border-cream/20 pt-2 mt-2">
                        <div className="text-xs">Total inputs (VRA): 2,513.5 UOM</div>
                      </div>
                    </div>
                  </motion.div>

                  {/* Risk Panel */}
                  <motion.div
                    initial={{ opacity: 0, y: -50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="bg-brown/90 backdrop-blur-sm text-cream p-4 rounded-lg"
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <h3 className="font-semibold">Indices risk:</h3>
                      <span className="text-red-400 font-bold">High</span>
                      <AlertTriangle className="w-4 h-4 text-red-400" />
                    </div>
                    <div className="text-xs text-cream/75 mb-2">Change period: 18 Jan 2024 (21%) → 20 Jan 2024 (34%)</div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">NDVI</span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm">0.75</span>
                        <span className="text-red-400 text-xs">-0.30 ↓</span>
                        <span className="text-sm">0.45</span>
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Right Side Panels */}
                <div className="absolute right-0 top-0 space-y-4 w-80">
                  {/* NDVI Panel */}
                  <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7 }}
                    className="bg-brown/90 backdrop-blur-sm text-cream p-4 rounded-lg"
                  >
                    <h3 className="font-semibold mb-3">NDVI:</h3>
                    <div className="text-3xl font-bold mb-2">0.7</div>
                    <div className="flex items-center gap-1 mb-2">
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                      <div className="w-3 h-3 bg-green-600 rounded-full border-2 border-cream"></div>
                    </div>
                    <div className="text-xs text-cream/75">Optimal vegetation health</div>
                  </motion.div>

                  {/* Key Metrics Panel */}
                  <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.8 }}
                    className="bg-brown/90 backdrop-blur-sm text-cream p-4 rounded-lg"
                  >
                    <h3 className="font-semibold mb-3">Farm Metrics</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Soil Health:</span>
                        <span className="text-green font-bold">87%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Crop Types:</span>
                        <span className="text-tan font-bold">6</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Yield Potential:</span>
                        <span className="text-green font-bold">+12%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Risk Level:</span>
                        <span className="text-red-400 font-bold">Medium</span>
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Bottom Time Slider */}
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9 }}
                  className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-4xl"
                >
                  <div className="bg-brown/90 backdrop-blur-sm text-cream p-4 rounded-lg">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <Calendar className="w-5 h-5 text-cream" />
                        <h3 className="text-lg font-bold text-cream">Temporal Analysis</h3>
                      </div>
                      <div className="text-sm text-cream/75">
                        Drag to analyze seasonal changes
                      </div>
                    </div>
                    
                    <div className="relative">
                      <input
                        type="range"
                        min="0"
                        max="11"
                        value={timeSlider}
                        onChange={(e) => setTimeSlider(parseInt(e.target.value))}
                        className="w-full h-3 bg-cream/20 rounded-lg appearance-none cursor-pointer slider"
                        style={{
                          background: `linear-gradient(to right, #10b981 0%, #10b981 ${(timeSlider / 11) * 100}%, #6b7280 ${(timeSlider / 11) * 100}%, #6b7280 100%)`
                        }}
                      />
                      <div className="flex justify-between text-xs text-cream/75 mt-3">
                        {monthlyData.map((_, index) => (
                          <span key={index} className={`${index === timeSlider ? 'font-bold text-green' : ''} transition-colors`}>
                            {monthlyData[index].month.slice(0, 3)}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* CTA */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.0 }}
                className="text-center mt-8"
              >
                <button
                  onClick={onClose}
                  className="bg-green hover:bg-brown text-cream px-12 py-4 rounded-full text-xl font-semibold transition-colors shadow-lg mr-4"
                >
                  Start Your Free Trial
                </button>
                <button
                  onClick={onClose}
                  className="bg-cream border-2 border-brown text-brown hover:bg-brown px-8 py-4 rounded-full text-lg font-semibold transition-colors"
                  style={{ '--hover-text-color': '#F7F3E8' } as React.CSSProperties}
                  onMouseEnter={(e) => e.currentTarget.style.color = '#F7F3E8'}
                  onMouseLeave={(e) => e.currentTarget.style.color = '#5B3C22'}
                >
                  Close Demo
                </button>
              </motion.div>
            </div>

            {/* Detailed Information Popup */}
            {showPopup && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
                onClick={() => setShowPopup(false)}
              >
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  className="bg-cream rounded-xl p-8 max-w-2xl w-full max-h-[80vh] overflow-y-auto border-2 border-brown"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-brown">
                      {currentQuestion === 'soil-health' && 'Soil Health Analysis'}
                      {currentQuestion === 'crop-identification' && 'Crop Identification'}
                      {currentQuestion === 'weather-predictions' && 'Weather Predictions'}
                    </h2>
                    <button
                      onClick={() => setShowPopup(false)}
                      className="text-brown hover:text-brown opacity-75 hover:opacity-100 text-2xl"
                    >
                      ×
                    </button>
                  </div>

                  {currentQuestion === 'soil-health' && (
                    <div className="space-y-6">
                      <div className="bg-green/10 p-4 rounded-lg">
                        <h3 className="text-lg font-semibold text-green mb-2">Overall Soil Health: 87%</h3>
                        <p className="text-brown">
                          Your farm's soil health has improved by 12% compared to last season. The HSEG algorithm analyzed 
                          8 distinct zones based on satellite imagery, soil composition, and vegetation patterns.
                        </p>
                      </div>
                      
                      <div className="space-y-4">
                        <h4 className="text-lg font-semibold text-brown">Zone-by-Zone Breakdown:</h4>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {[
                            { zone: 'Zone 1', type: 'Premium', health: 95, soil: 'Rich loamy soil with excellent drainage', crops: 'Perfect for corn and soybeans', organic: '4.2%', color: 'green' },
                            { zone: 'Zone 2', type: 'Good', health: 87, soil: 'Well-drained clay loam', crops: 'Suitable for wheat and barley', organic: '3.1%', color: 'yellow' },
                            { zone: 'Zone 3', type: 'Average', health: 72, soil: 'Sandy loam with some compaction', crops: 'Best for cover crops', organic: '2.3%', color: 'orange' },
                            { zone: 'Zone 4', type: 'Poor', health: 45, soil: 'Heavy clay with poor drainage', crops: 'Needs soil restoration', organic: '1.1%', color: 'red' },
                            { zone: 'Zone 5', type: 'Good', health: 83, soil: 'Clay loam with good structure', crops: 'Ideal for soybeans and corn', organic: '2.8%', color: 'yellow' },
                            { zone: 'Zone 6', type: 'Average', health: 68, soil: 'Sandy clay with moderate drainage', crops: 'Suitable for cover crops', organic: '2.1%', color: 'orange' },
                            { zone: 'Zone 7', type: 'Premium', health: 91, soil: 'Rich organic soil with perfect drainage', crops: 'Excellent for tomatoes and peppers', organic: '4.5%', color: 'green' },
                            { zone: 'Zone 8', type: 'Poor', health: 38, soil: 'Compacted clay with severe drainage issues', crops: 'Avoid planting - needs major restoration', organic: '0.8%', color: 'red' }
                          ].map((item, index) => {
                            const colorClasses = {
                              green: 'bg-green/10',
                              yellow: 'bg-yellow-100',
                              orange: 'bg-orange-100',
                              red: 'bg-red-100'
                            };
                            const textColors = {
                              green: 'text-green-600',
                              yellow: 'text-yellow-600',
                              orange: 'text-orange-600',
                              red: 'text-red-600'
                            };
                            
                            return (
                              <div key={item.zone} className={`p-4 rounded-lg ${colorClasses[item.color as keyof typeof colorClasses]}`}>
                                <div className="flex items-center justify-between mb-2">
                                  <span className="font-semibold">{item.zone} - {item.type}</span>
                                  <span className={`font-bold ${textColors[item.color as keyof typeof textColors]}`}>{item.health}%</span>
                                </div>
                                <p className="text-sm text-brown mb-1">{item.soil}. {item.crops}.</p>
                                <p className="text-xs text-brown opacity-75">Organic matter: {item.organic}</p>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      <div className="bg-blue-50 p-4 rounded-lg">
                        <h4 className="font-semibold text-blue-800 mb-2">Immediate Action Plan:</h4>
                        <ul className="text-sm text-blue-700 space-y-1">
                          <li>• <strong>Zone 1 & 7:</strong> Plant corn/tomatoes immediately - perfect conditions</li>
                          <li>• <strong>Zone 4 & 8:</strong> Emergency soil treatment - apply 2 tons compost per acre</li>
                          <li>• <strong>Zone 3 & 6:</strong> Install drainage tiles before next rain (Day 4)</li>
                          <li>• <strong>Zone 2 & 5:</strong> Apply nitrogen fertilizer this week for optimal growth</li>
                          <li>• <strong>All Zones:</strong> Test soil pH monthly and adjust with lime if needed</li>
                        </ul>
                      </div>
                    </div>
                  )}

                  {currentQuestion === 'crop-identification' && (
                    <div className="space-y-6">
                      <div className="bg-tan/10 p-4 rounded-lg">
                        <h3 className="text-lg font-semibold text-tan mb-2">Crop Identification: 6 Types Detected</h3>
                        <p className="text-brown">
                          Our satellite analysis has identified 6 different crop types across your farm zones. 
                          The system uses advanced image recognition to distinguish between crop varieties.
                        </p>
                      </div>
                      
                      <div className="space-y-4">
                        <h4 className="text-lg font-semibold text-brown">Detected Crops:</h4>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="p-4 bg-green/10 rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                              <span className="font-semibold">Corn</span>
                              <span className="text-green-600 font-bold">Zone 1, 2</span>
                            </div>
                            <p className="text-sm text-brown">Mature corn plants detected with 95% confidence</p>
                          </div>
                          
                          <div className="p-4 bg-yellow-100 rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                              <span className="font-semibold">Soybeans</span>
                              <span className="text-yellow-600 font-bold">Zone 1</span>
                            </div>
                            <p className="text-sm text-brown">Soybean fields identified with 92% confidence</p>
                          </div>
                          
                          <div className="p-4 bg-orange-100 rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                              <span className="font-semibold">Wheat</span>
                              <span className="text-orange-600 font-bold">Zone 2</span>
                            </div>
                            <p className="text-sm text-brown">Winter wheat detected with 88% confidence</p>
                          </div>
                          
                          <div className="p-4 bg-blue-100 rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                              <span className="font-semibold">Cover Crops</span>
                              <span className="text-blue-600 font-bold">Zone 3</span>
                            </div>
                            <p className="text-sm text-brown">Mixed cover crop blend with 85% confidence</p>
                          </div>
                        </div>
                      </div>

                      <div className="bg-green-50 p-4 rounded-lg">
                        <h4 className="font-semibold text-green-800 mb-2">Next Update:</h4>
                        <p className="text-sm text-green-700">
                          Satellite imagery is updated every 2 hours. The next crop identification scan will occur at 3:45 PM.
                        </p>
                      </div>
                    </div>
                  )}

                  {currentQuestion === 'weather-predictions' && (
                    <div className="space-y-6">
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <h3 className="text-lg font-semibold text-blue-800 mb-2">7-Day Weather Forecast</h3>
                        <p className="text-gray-700">
                          NASA's MERRA/AS system provides detailed weather predictions for your exact farm coordinates. 
                          Current conditions: 72°F, partly cloudy.
                        </p>
                      </div>
                      
                      <div className="space-y-4">
                        <h4 className="text-lg font-semibold text-gray-800">Upcoming Weather Events:</h4>
                        
                        <div className="space-y-3">
                          <div className="p-4 bg-yellow-100 rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                              <span className="font-semibold">Rain Expected</span>
                              <span className="text-yellow-600 font-bold">3 days</span>
                            </div>
                            <p className="text-sm text-gray-600">0.8 inches of rain predicted. Consider delaying planting in Zone 3.</p>
                          </div>
                          
                          <div className="p-4 bg-orange-100 rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                              <span className="font-semibold">Temperature Drop</span>
                              <span className="text-orange-600 font-bold">5 days</span>
                            </div>
                            <p className="text-sm text-gray-600">Overnight low of 45°F. Protect sensitive crops in Zone 1.</p>
                          </div>
                          
                          <div className="p-4 bg-green-100 rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                              <span className="font-semibold">Optimal Conditions</span>
                              <span className="text-green-600 font-bold">Next 2 days</span>
                            </div>
                            <p className="text-sm text-gray-600">Perfect weather for fertilizer application in all zones.</p>
                          </div>
                        </div>
                      </div>

                      <div className="bg-blue-50 p-4 rounded-lg">
                        <h4 className="font-semibold text-blue-800 mb-2">Climate Trends:</h4>
                        <ul className="text-sm text-blue-700 space-y-1">
                          <li>• 15% above average rainfall this month</li>
                          <li>• Soil moisture levels optimal for current crops</li>
                          <li>• No extreme weather events predicted</li>
                          <li>• Growing season extended by 8 days this year</li>
                        </ul>
                      </div>
                    </div>
                  )}

                </motion.div>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
