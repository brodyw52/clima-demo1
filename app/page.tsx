'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useState } from 'react';
import { ChevronDown, MapPin, Leaf, Shield, TrendingUp, AlertTriangle, Flame, Droplets, Wind, Sun, Snowflake, Satellite, Brain, BarChart3, ArrowRight, Globe, Database, Zap } from 'lucide-react';
import PersonaStory from './components/PersonaStory';
import EnhancedDemo from './components/EnhancedDemo';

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
      problem: 'Maria\'s 500-acre almond farm faces increasing wildfire threats. Last year, she lost 30% of her crop to smoke damage and had to evacuate her family twice. Traditional farming methods can\'t predict when and where fires will strike, leaving her crops vulnerable.',
      solution: 'C.L.I.M.A. analyzes satellite imagery and weather patterns to predict high-risk fire zones. Maria receives 72-hour advance warnings and recommendations for strategic crop placement, irrigation timing, and harvest scheduling to minimize fire damage.',
      icon: <Flame className="w-8 h-8" />,
      color: 'text-tan',
      bgColor: 'bg-cream',
      borderColor: 'border-tan'
    },
    {
      id: 'florida',
      name: 'James Thompson',
      location: 'South Florida',
      problem: 'James grows citrus on 300 acres but faces increasing hurricane threats and flooding. Hurricane Ian destroyed 40% of his orange groves, and rising sea levels are making his fields more susceptible to saltwater intrusion.',
      solution: 'C.L.I.M.A. provides hurricane tracking with 5-day forecasts and flood risk assessment. James gets real-time alerts about storm paths, recommended harvest timing, and soil salinity monitoring to protect his citrus crops.',
      icon: <Droplets className="w-8 h-8" />,
      color: 'text-green',
      bgColor: 'bg-cream',
      borderColor: 'border-green'
    },
    {
      id: 'texas',
      name: 'Robert Chen',
      location: 'West Texas',
      problem: 'Robert\'s cotton farm struggles with severe drought conditions. Water restrictions limit irrigation, and unpredictable rainfall patterns make it impossible to plan planting and harvesting schedules effectively.',
      solution: 'C.L.I.M.A. uses NASA soil moisture data and precipitation forecasts to optimize irrigation schedules. Robert receives weekly water usage recommendations and drought-resistant crop suggestions, reducing water consumption by 35% while maintaining yields.',
      icon: <Sun className="w-8 h-8" />,
      color: 'text-tan',
      bgColor: 'bg-cream',
      borderColor: 'border-tan'
    },
    {
      id: 'iowa',
      name: 'Sarah Johnson',
      location: 'Central Iowa',
      problem: 'Sarah manages 1,200 acres of corn and soybeans but struggles with soil health degradation and unpredictable weather affecting yields. She needs better data to optimize fertilizer application and planting timing.',
      solution: 'C.L.I.M.A. provides detailed soil health analysis and weather-based planting recommendations. Sarah gets field-specific fertility scores, optimal planting windows, and yield predictions that have increased her corn production by 18%.',
      icon: <Leaf className="w-8 h-8" />,
      color: 'text-green',
      bgColor: 'bg-cream',
      borderColor: 'border-green'
    },
    {
      id: 'kansas',
      name: 'Michael Brown',
      location: 'Western Kansas',
      problem: 'Michael grows winter wheat but faces increasing tornado threats and wheat rust disease outbreaks. Last season, a tornado destroyed 200 acres, and rust reduced his remaining yield by 25%.',
      solution: 'C.L.I.M.A. combines tornado tracking with disease prediction models. Michael receives early warnings for severe weather and disease outbreaks, allowing him to harvest early or apply treatments at optimal times, protecting his wheat crop.',
      icon: <Wind className="w-8 h-8" />,
      color: 'text-tan',
      bgColor: 'bg-cream',
      borderColor: 'border-tan'
    },
    {
      id: 'montana',
      name: 'David Wilson',
      location: 'Eastern Montana',
      problem: 'David runs a cattle ranch with 2,000 acres of grazing land. Harsh winters and unpredictable snowstorms make it difficult to manage feed supplies and protect livestock from extreme weather.',
      solution: 'C.L.I.M.A. provides winter storm forecasts and grazing optimization recommendations. David gets 10-day weather predictions, optimal grazing rotation schedules, and feed requirement calculations, reducing winter feed costs by 30%.',
      icon: <Snowflake className="w-8 h-8" />,
      color: 'text-green',
      bgColor: 'bg-cream',
      borderColor: 'border-green'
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

      {/* Problem Section */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="relative z-20 py-20 px-8 bg-cream/95 backdrop-blur-sm"
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-brown mb-12 text-center">
            The Crisis is Real
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-cream p-6 rounded-xl border border-tan"
            >
              <AlertTriangle className="w-12 h-12 text-brown mb-4" />
              <h3 className="text-xl font-semibold text-brown mb-3">Weather Disasters</h3>
              <p className="text-brown">
                Droughts, floods, heat waves, frost, and storms destroy crops with no advance warning. Farmers lose entire seasons overnight.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-cream p-6 rounded-xl border border-tan"
            >
              <TrendingUp className="w-12 h-12 text-brown mb-4" />
              <h3 className="text-xl font-semibold text-brown mb-3">Wasted Resources</h3>
              <p className="text-brown">
                Planting wrong crops in poor soil zones, over-fertilizing, and poor irrigation timing wastes money on areas that won't yield.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-cream p-6 rounded-xl border border-tan"
            >
              <Shield className="w-12 h-12 text-brown mb-4" />
              <h3 className="text-xl font-semibold text-brown mb-3">No Unified System</h3>
              <p className="text-brown">
                Scattered across imagery viewers, weather apps, and spreadsheets with no single action plan or field scoring system.
              </p>
            </motion.div>
          </div>

          <div className="text-center">
            <p className="text-2xl text-brown font-semibold mb-4">
              The Solution: NASA-powered system that scores each field, explains why, 
              and recommends planting & input moves backed by satellite imaging + climate signals.
            </p>
          </div>
        </div>
      </motion.section>

      {/* Technology Processing Workflow Section */}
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
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {/* Feature 1: Soil Quality Mapping */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-cream rounded-2xl p-6 border-t-4 border-green shadow-lg text-center"
            >
              <div className="flex justify-center mb-3">
                <MapPin className="w-12 h-12 text-brown" />
              </div>
              <h3 className="text-lg font-bold text-brown mb-3">Soil Quality Mapping</h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-center gap-2">
                  <Satellite className="w-4 h-4 text-brown" />
                  <span className="text-brown">Satellite Images</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <MapPin className="w-4 h-4 text-brown" />
                  <span className="text-brown">Zone Mapping</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <BarChart3 className="w-4 h-4 text-brown" />
                  <span className="text-brown">Color Maps</span>
                </div>
              </div>
              <div className="bg-tan/20 p-2 rounded-lg mt-4">
                <p className="text-brown text-xs font-semibold">GSC-TOPS-14 (HSEG)</p>
              </div>
            </motion.div>

            {/* Feature 2: Crop Planning & Fertility */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-cream rounded-2xl p-6 border-t-4 border-green shadow-lg text-center"
            >
              <div className="flex justify-center mb-3">
                <Leaf className="w-12 h-12 text-brown" />
              </div>
              <h3 className="text-lg font-bold text-brown mb-3">Crop Planning</h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-center gap-2">
                  <Leaf className="w-4 h-4 text-brown" />
                  <span className="text-brown">What to Plant</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <MapPin className="w-4 h-4 text-brown" />
                  <span className="text-brown">Where to Plant</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <Droplets className="w-4 h-4 text-brown" />
                  <span className="text-brown">Fertilizer Amount</span>
                </div>
              </div>
              <div className="bg-tan/20 p-2 rounded-lg mt-4">
                <p className="text-brown text-xs font-semibold">HSEG + MERRA/AS</p>
              </div>
            </motion.div>

            {/* Feature 3: Weather Disaster Prediction */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-cream rounded-2xl p-6 border-t-4 border-green shadow-lg text-center"
            >
              <div className="flex justify-center mb-3">
                <AlertTriangle className="w-12 h-12 text-brown" />
              </div>
              <h3 className="text-lg font-bold text-brown mb-3">Disaster Prediction</h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-center gap-2">
                  <Droplets className="w-4 h-4 text-brown" />
                  <span className="text-brown">Floods</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <Sun className="w-4 h-4 text-brown" />
                  <span className="text-brown">Droughts</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <Snowflake className="w-4 h-4 text-brown" />
                  <span className="text-brown">Frost</span>
                </div>
              </div>
              <div className="bg-tan/20 p-2 rounded-lg mt-4">
                <p className="text-brown text-xs font-semibold">GSC-TOPS-53 (MERRA/AS)</p>
              </div>
            </motion.div>

            {/* Feature 4: Real-Time Alerts */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-cream rounded-2xl p-6 border-t-4 border-green shadow-lg text-center"
            >
              <div className="flex justify-center mb-3">
                <Zap className="w-12 h-12 text-brown" />
              </div>
              <h3 className="text-lg font-bold text-brown mb-3">Real-Time Alerts</h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-center gap-2">
                  <Globe className="w-4 h-4 text-brown" />
                  <span className="text-brown">Text Alerts</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <Database className="w-4 h-4 text-brown" />
                  <span className="text-brown">Timing</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <ArrowRight className="w-4 h-4 text-brown" />
                  <span className="text-brown">Actions</span>
                </div>
              </div>
              <div className="bg-tan/20 p-2 rounded-lg mt-4">
                <p className="text-brown text-xs font-semibold">HSEG + MERRA/AS</p>
              </div>
            </motion.div>

            {/* Feature 5: Profit & Revenue Planning */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-cream rounded-2xl p-6 border-t-4 border-green shadow-lg text-center md:col-span-2 lg:col-span-1"
            >
              <div className="flex justify-center mb-3">
                <TrendingUp className="w-12 h-12 text-brown" />
              </div>
              <h3 className="text-lg font-bold text-brown mb-3">Profit Planning</h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-center gap-2">
                  <TrendingUp className="w-4 h-4 text-brown" />
                  <span className="text-brown">Yield Estimates</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <BarChart3 className="w-4 h-4 text-brown" />
                  <span className="text-brown">Profit/Loss</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <MapPin className="w-4 h-4 text-brown" />
                  <span className="text-brown">Field Planning</span>
                </div>
              </div>
              <div className="bg-tan/20 p-2 rounded-lg mt-4">
                <p className="text-brown text-xs font-semibold">Both Patents</p>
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
