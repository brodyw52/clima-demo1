'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { MapPin, Leaf, Shield, TrendingUp, AlertTriangle, DollarSign, CheckCircle, Satellite, Sun, BarChart3, Droplets, Zap } from 'lucide-react';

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
            className="w-full h-full bg-cream overflow-y-auto p-6"
          >
            <div className="max-w-7xl mx-auto">
              {/* Dashboard Header */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-green rounded-xl p-6 mb-6"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-cream mb-2">C.L.I.M.A. Dashboard</h1>
                    <p className="text-cream opacity-90">{selectedName} • {selectedLocation}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-cream">Live</div>
                    <div className="text-cream opacity-75 text-sm">Real-time monitoring</div>
                  </div>
                </div>
              </motion.div>

              {/* Key Metrics Row */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="bg-cream border-2 border-green rounded-xl p-6"
                >
                  <div className="flex items-center justify-between mb-4">
                    <DollarSign className="w-8 h-8 text-green" />
                    <TrendingUp className="w-6 h-6 text-green" />
                  </div>
                  <h3 className="text-lg font-semibold text-brown mb-2">Cost Savings</h3>
                  <div className="text-3xl font-bold text-brown mb-1">
                    ${Math.floor(Math.random() * 150000 + 120000).toLocaleString()}
                  </div>
                  <p className="text-green text-sm">Fertilizer & irrigation optimization</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="bg-cream border-2 border-tan rounded-xl p-6"
                >
                  <div className="flex items-center justify-between mb-4">
                    <Leaf className="w-8 h-8 text-tan" />
                    <TrendingUp className="w-6 h-6 text-tan" />
                  </div>
                  <h3 className="text-lg font-semibold text-brown mb-2">Yield Increase</h3>
                  <div className="text-3xl font-bold text-brown mb-1">
                    +{Math.floor(Math.random() * 20 + 18)}%
                  </div>
                  <p className="text-green text-sm">Optimal crop placement</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="bg-cream border-2 border-green rounded-xl p-6"
                >
                  <div className="flex items-center justify-between mb-4">
                    <Shield className="w-8 h-8 text-green" />
                    <CheckCircle className="w-6 h-6 text-green" />
                  </div>
                  <h3 className="text-lg font-semibold text-brown mb-2">Disaster Warnings</h3>
                  <div className="text-3xl font-bold text-brown mb-1">
                    {Math.floor(Math.random() * 8 + 12)} days
                  </div>
                  <p className="text-green text-sm">Average advance notice</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                  className="bg-cream border-2 border-tan rounded-xl p-6"
                >
                  <div className="flex items-center justify-between mb-4">
                    <Satellite className="w-8 h-8 text-tan" />
                    <BarChart3 className="w-6 h-6 text-green" />
                  </div>
                  <h3 className="text-lg font-semibold text-brown mb-2">Soil Zones</h3>
                  <div className="text-3xl font-bold text-brown mb-1">
                    {Math.floor(Math.random() * 15 + 8)}
                  </div>
                  <p className="text-green text-sm">Mapped & analyzed</p>
                </motion.div>
              </div>

              {/* Charts and Data Section */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                {/* NASA Weather Forecast */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 }}
                  className="bg-cream border-2 border-green rounded-xl p-6"
                >
                  <div className="flex items-center gap-2 mb-4">
                    <Satellite className="w-6 h-6 text-green" />
                    <h3 className="text-xl font-bold text-brown">NASA Weather Forecast</h3>
                  </div>
                  <div className="space-y-3">
                    {[
                      { day: 'Today', temp: '78°F', condition: 'Clear', risk: 'Low', icon: Sun },
                      { day: 'Tomorrow', temp: '82°F', condition: 'Sunny', risk: 'Low', icon: Sun },
                      { day: 'Day 3', temp: '75°F', condition: 'Cloudy', risk: 'Medium', icon: AlertTriangle },
                      { day: 'Day 4', temp: '68°F', condition: 'Rain', risk: 'High', icon: Droplets },
                      { day: 'Day 5', temp: '71°F', condition: 'Overcast', risk: 'Medium', icon: AlertTriangle },
                      { day: 'Day 6', temp: '79°F', condition: 'Clear', risk: 'Low', icon: Sun },
                      { day: 'Day 7', temp: '85°F', condition: 'Hot', risk: 'Medium', icon: Sun }
                    ].map((item, index) => {
                      const IconComponent = item.icon;
                      const riskColor = item.risk === 'Low' ? 'text-green' : item.risk === 'Medium' ? 'text-tan' : 'text-red-500';
                      return (
                        <div key={item.day} className="flex items-center justify-between p-3 bg-green/10 rounded-lg">
                          <span className="text-brown font-medium">{item.day}</span>
                          <div className="flex items-center gap-3">
                            <IconComponent className="w-4 h-4 text-brown" />
                            <span className="text-brown text-sm">{item.temp}</span>
                            <span className="text-brown text-sm">{item.condition}</span>
                            <span className={`text-sm font-medium ${riskColor}`}>{item.risk}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>

                {/* Soil Zone Analysis */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.9 }}
                  className="bg-cream border-2 border-tan rounded-xl p-6"
                >
                  <div className="flex items-center gap-2 mb-4">
                    <MapPin className="w-6 h-6 text-tan" />
                    <h3 className="text-xl font-bold text-brown">Soil Zone Analysis</h3>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-brown">Zone 1 - Premium Soil</span>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-green rounded-full"></div>
                        <span className="text-green text-sm font-medium">Corn, Soybeans</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-brown">Zone 2 - Good Soil</span>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-tan rounded-full"></div>
                        <span className="text-tan text-sm font-medium">Wheat, Barley</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-brown">Zone 3 - Average Soil</span>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                        <span className="text-yellow-600 text-sm font-medium">Cover Crops</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-brown">Zone 4 - Poor Soil</span>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                        <span className="text-red-600 text-sm font-medium">Avoid Planting</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Recent Alerts */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.0 }}
                className="bg-cream border-2 border-green rounded-xl p-6 mb-6"
              >
                <div className="flex items-center gap-2 mb-4">
                  <Zap className="w-6 h-6 text-green" />
                  <h3 className="text-xl font-bold text-brown">Real-Time C.L.I.M.A. Alerts</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex items-start gap-3 p-3 bg-green/10 rounded-lg">
                    <AlertTriangle className="w-5 h-5 text-tan mt-0.5" />
                    <div>
                      <p className="text-brown font-medium">🚨 Weather Disaster Alert</p>
                      <p className="text-brown text-sm opacity-75">Heavy rain expected in 72 hours - harvest Zone 1 crops by tomorrow</p>
                      <p className="text-green text-xs">2 hours ago • GSC-TOPS-53 (MERRA/AS)</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-green/10 rounded-lg">
                    <Leaf className="w-5 h-5 text-green mt-0.5" />
                    <div>
                      <p className="text-brown font-medium">💧 Irrigation Optimization</p>
                      <p className="text-brown text-sm opacity-75">Zone 2 soil moisture optimal - reduce watering by 20% to save $2,400</p>
                      <p className="text-green text-xs">5 hours ago • HSEG Analysis</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-green/10 rounded-lg">
                    <MapPin className="w-5 h-5 text-tan mt-0.5" />
                    <div>
                      <p className="text-brown font-medium">🌱 Crop Planning Update</p>
                      <p className="text-brown text-sm opacity-75">Zone 3 ready for wheat planting - optimal soil conditions detected</p>
                      <p className="text-green text-xs">1 day ago • HSEG + MERRA/AS</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-green/10 rounded-lg">
                    <TrendingUp className="w-5 h-5 text-green mt-0.5" />
                    <div>
                      <p className="text-brown font-medium">💰 Profit Forecast</p>
                      <p className="text-brown text-sm opacity-75">Zone 1 projected to generate $45,000 profit this season</p>
                      <p className="text-green text-xs">2 days ago • Combined Analysis</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* CTA */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 }}
                className="text-center"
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
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
