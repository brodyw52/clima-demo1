'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useState } from 'react';
import { ChevronDown, MapPin, Leaf, Shield, TrendingUp, AlertTriangle, Flame, Droplets, Wind, Sun, Snowflake, Satellite, Brain, BarChart3, ArrowRight, Globe, Database, Zap } from 'lucide-react';
import PersonaStory from './components/PersonaStory';
import EnhancedDemo from './components/EnhancedDemo';
import CropRotationCalculator from './components/CropRotationCalculator';

export default function Home() {
  const [showDemo, setShowDemo] = useState(false);
  const [selectedPersona, setSelectedPersona] = useState<string | null>(null);
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

  const personas = [
    {
      id: 'california',
      name: 'Maria Rodriguez',
      location: 'Central Valley, California',
      feature: 'Weather Disaster Prediction',
      problem: 'Maria\'s 500-acre almond farm faces increasing wildfire threats. Last year, she lost 30% of her crop to smoke damage and had to evacuate her family twice. Traditional farming methods can\'t predict when and where fires will strike, leaving her crops vulnerable.',
      solution: 'C.L.I.M.A.\'s Weather Disaster Prediction uses NASA\'s MERRA/AS system to provide 72-hour advance warnings for wildfires. Maria receives real-time alerts about fire risk zones, recommended harvest timing, and evacuation protocols, saving her $180,000 in crop losses.',
      icon: <AlertTriangle className="w-8 h-8" />,
      color: 'text-tan',
      bgColor: 'bg-cream',
      borderColor: 'border-tan'
    },
    {
      id: 'florida',
      name: 'James Thompson',
      location: 'South Florida',
      feature: 'Real-Time Alerts & Recommendations',
      problem: 'James grows citrus on 300 acres but faces increasing hurricane threats and flooding. Hurricane Ian destroyed 40% of his orange groves, and rising sea levels are making his fields more susceptible to saltwater intrusion.',
      solution: 'C.L.I.M.A.\'s Real-Time Alerts system sends James instant notifications about storm paths, soil salinity changes, and optimal harvest timing. He receives actionable recommendations like "Harvest Zone 2 within 48 hours" and "Apply salt-resistant treatment to Zone 3".',
      icon: <Zap className="w-8 h-8" />,
      color: 'text-green',
      bgColor: 'bg-cream',
      borderColor: 'border-green'
    },
    {
      id: 'texas',
      name: 'Robert Chen',
      location: 'West Texas',
      feature: 'Soil Quality Mapping',
      problem: 'Robert\'s cotton farm struggles with severe drought conditions. Water restrictions limit irrigation, and he doesn\'t know which areas of his 800-acre farm have the best soil for cotton production.',
      solution: 'C.L.I.M.A.\'s Soil Quality Mapping uses HSEG technology to break Robert\'s farm into 12 distinct zones. He now sees exactly where to plant cotton (Zone 1-3), where to avoid planting (Zone 8-12), and saves $45,000 annually in irrigation costs.',
      icon: <MapPin className="w-8 h-8" />,
      color: 'text-tan',
      bgColor: 'bg-cream',
      borderColor: 'border-tan'
    },
    {
      id: 'iowa',
      name: 'Sarah Johnson',
      location: 'Central Iowa',
      feature: 'Crop Planning & Fertility Guidance',
      problem: 'Sarah manages 1,200 acres of corn and soybeans but struggles with soil health degradation and unpredictable weather affecting yields. She needs better data to optimize fertilizer application and planting timing.',
      solution: 'C.L.I.M.A.\'s Crop Planning & Fertility system combines soil data with plant health images to recommend exactly what to plant where. Sarah gets zone-specific fertilizer amounts, optimal planting windows, and increased her corn production by 18%.',
      icon: <Leaf className="w-8 h-8" />,
      color: 'text-green',
      bgColor: 'bg-cream',
      borderColor: 'border-green'
    },
    {
      id: 'kansas',
      name: 'Michael Brown',
      location: 'Western Kansas',
      feature: 'Profit & Revenue Planning',
      problem: 'Michael grows winter wheat but faces increasing tornado threats and wheat rust disease outbreaks. Last season, a tornado destroyed 200 acres, and rust reduced his remaining yield by 25%. He needs to know which fields will be profitable.',
      solution: 'C.L.I.M.A.\'s Profit & Revenue Planning predicts which fields will make or lose money before planting. Michael now knows Zone 1-4 will generate $65,000 profit, while Zone 5-6 should be avoided, saving him from $30,000 in losses.',
      icon: <TrendingUp className="w-8 h-8" />,
      color: 'text-tan',
      bgColor: 'bg-cream',
      borderColor: 'border-tan'
    }
  ];

  return (
    <div className="relative">
      {/* Hero Section with Video Background */}
      <motion.section 
        style={{ y, opacity }}
        className="relative flex flex-col items-center justify-center min-h-screen text-center px-8 overflow-hidden"
      >
        {/* Video Background - Only for Hero Section */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-brown/20 to-brown/40 z-10"></div>
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="w-full h-full object-cover"
          >
            <source src="/stock_video_compressed.mp4" type="video/mp4" />
            {/* Fallback for browsers that don't support video */}
            <div className="w-full h-full bg-gradient-to-br from-green via-tan to-brown flex items-center justify-center">
              <div className="text-cream text-center">
                <Leaf className="w-24 h-24 mx-auto mb-4 opacity-50" />
                <p className="text-lg opacity-75">Drone Farm Video Background</p>
                <p className="text-sm opacity-50">Video not supported</p>
              </div>
            </div>
          </video>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="max-w-4xl mx-auto relative z-20"
        >
          <h1 className="text-6xl md:text-8xl font-bold text-cream mb-6 tracking-tight">
            C.L.I.M.A.
          </h1>
          <p className="text-xl md:text-2xl text-cream mb-4 font-light">
            Crop & Land Intelligence & Modeling Analytics
          </p>
          <p className="text-lg text-cream mb-8 max-w-2xl mx-auto">
            Transform your farm with NASA-powered analytics. Predict weather disasters, 
            optimize crop selection, and maximize profits with real-time intelligence.
          </p>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowDemo(true)}
            className="bg-green hover:bg-brown text-cream px-8 py-4 rounded-full text-lg font-semibold transition-colors shadow-lg"
          >
            Try the Demo
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
        >
          <ChevronDown className="w-8 h-8 text-cream animate-bounce" />
        </motion.div>
      </motion.section>


      {/* Crop Rotation Savings Calculator */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="relative z-20 py-20 px-8 bg-cream/95 backdrop-blur-sm"
      >
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <CropRotationCalculator />
          </motion.div>
        </div>
      </motion.section>

      {/* How It Works Section */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="relative z-20 py-20 px-8 bg-cream/95 backdrop-blur-sm"
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-brown mb-4 text-center">
            How It Works
          </h2>
          <p className="text-xl text-brown mb-16 text-center max-w-3xl mx-auto">
            Our NASA-powered technology combines patented algorithms with real-time data to deliver comprehensive farm intelligence
          </p>
          
          {/* 3-Step Process with Arrows */}
          <div className="flex flex-col lg:flex-row items-center justify-center gap-8 mb-16">
            {/* Step 1: Data Collection */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-cream rounded-2xl p-8 border-t-4 border-green shadow-lg text-center flex-1 max-w-sm"
            >
              <div className="flex justify-center mb-4">
                <Satellite className="w-16 h-16 text-green" />
              </div>
              <h3 className="text-2xl font-bold text-brown mb-4">1. Data Collection</h3>
              <p className="text-brown mb-4">
                NASA satellites and climate sensors gather real-time data on soil conditions, weather patterns, and crop health across your entire farm.
              </p>
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-center gap-2">
                  <Satellite className="w-4 h-4 text-brown" />
                  <span className="text-brown">Satellite Imagery</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <Globe className="w-4 h-4 text-brown" />
                  <span className="text-brown">Weather Data</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <MapPin className="w-4 h-4 text-brown" />
                  <span className="text-brown">Soil Analysis</span>
                </div>
              </div>
              <div className="bg-green/10 p-3 rounded-lg mt-4">
                <p className="text-green text-sm font-semibold">GSC-TOPS-14 (HSEG)</p>
              </div>
            </motion.div>

            {/* Arrow 1 */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="hidden lg:block"
            >
              <ArrowRight className="w-12 h-12 text-green" />
            </motion.div>

            {/* Step 2: AI Analysis */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-cream rounded-2xl p-8 border-t-4 border-green shadow-lg text-center flex-1 max-w-sm"
            >
              <div className="flex justify-center mb-4">
                <Brain className="w-16 h-16 text-green" />
              </div>
              <h3 className="text-2xl font-bold text-brown mb-4">2. AI Analysis</h3>
              <p className="text-brown mb-4">
                Advanced algorithms process the data to create zone maps, predict weather events, and generate personalized recommendations for your farm.
              </p>
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-center gap-2">
                  <Brain className="w-4 h-4 text-brown" />
                  <span className="text-brown">Zone Mapping</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-brown" />
                  <span className="text-brown">Risk Assessment</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <BarChart3 className="w-4 h-4 text-brown" />
                  <span className="text-brown">Yield Prediction</span>
                </div>
              </div>
              <div className="bg-green/10 p-3 rounded-lg mt-4">
                <p className="text-green text-sm font-semibold">HSEG + MERRA/AS</p>
              </div>
            </motion.div>

            {/* Arrow 2 */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="hidden lg:block"
            >
              <ArrowRight className="w-12 h-12 text-green" />
            </motion.div>

            {/* Step 3: Actionable Insights */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-cream rounded-2xl p-8 border-t-4 border-green shadow-lg text-center flex-1 max-w-sm"
            >
              <div className="flex justify-center mb-4">
                <TrendingUp className="w-16 h-16 text-green" />
              </div>
              <h3 className="text-2xl font-bold text-brown mb-4">3. Actionable Insights</h3>
              <p className="text-brown mb-4">
                Receive real-time alerts, crop recommendations, and cost-saving strategies delivered directly to your phone or dashboard.
              </p>
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-center gap-2">
                  <Zap className="w-4 h-4 text-brown" />
                  <span className="text-brown">Real-time Alerts</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <Leaf className="w-4 h-4 text-brown" />
                  <span className="text-brown">Crop Planning</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <TrendingUp className="w-4 h-4 text-brown" />
                  <span className="text-brown">Profit Optimization</span>
                </div>
              </div>
              <div className="bg-green/10 p-3 rounded-lg mt-4">
                <p className="text-green text-sm font-semibold">Both Patents</p>
              </div>
            </motion.div>
          </div>

          {/* Demo CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="text-center bg-cream rounded-2xl p-12 border border-tan"
          >
            <h3 className="text-3xl font-bold text-brown mb-4">
              See It In Action
            </h3>
            <p className="text-xl text-brown mb-8 max-w-2xl mx-auto">
              Experience how C.L.I.M.A. transforms real farming challenges into actionable solutions through our interactive demo.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowDemo(true)}
              className="bg-green hover:bg-brown text-cream px-12 py-4 rounded-full text-xl font-semibold transition-colors shadow-lg"
            >
              Try the Demo
            </motion.button>
          </motion.div>
        </div>
      </motion.section>

      {/* Enhanced Demo */}
      {showDemo && (
        <EnhancedDemo onClose={() => setShowDemo(false)} />
      )}
    </div>
  );
}
