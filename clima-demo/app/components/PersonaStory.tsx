'use client';

import { motion } from 'framer-motion';
import { X, ArrowLeft, MapPin, Flame, Droplets, Wind, Sun, Snowflake } from 'lucide-react';

interface PersonaStoryProps {
  persona: {
    id: string;
    name: string;
    location: string;
    problem: string;
    solution: string;
    icon: React.ReactNode;
    color: string;
    bgColor: string;
    borderColor: string;
  };
  onClose: () => void;
  onBack: () => void;
}

export default function PersonaStory({ persona, onClose, onBack }: PersonaStoryProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      className="bg-white rounded-2xl p-8 max-w-4xl w-full max-h-[80vh] overflow-y-auto"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Locations
        </button>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Persona Header */}
      <div className={`${persona.bgColor} ${persona.borderColor} border-2 rounded-xl p-6 mb-8`}>
        <div className="flex items-center gap-4 mb-4">
          <div className={`p-3 rounded-full ${persona.color} bg-white/20`}>
            {persona.icon}
          </div>
          <div>
            <h2 className="text-2xl font-bold text-stone-800">{persona.name}</h2>
            <div className="flex items-center gap-2 text-stone-600">
              <MapPin className="w-4 h-4" />
              <span>{persona.location}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Story Content */}
      <div className="space-y-6">
        {/* Problem Section */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-red-50 border border-red-200 rounded-xl p-6"
        >
          <h3 className="text-xl font-semibold text-red-800 mb-3 flex items-center gap-2">
            <Flame className="w-5 h-5" />
            The Challenge
          </h3>
          <p className="text-red-700 leading-relaxed">{persona.problem}</p>
        </motion.div>

        {/* Solution Section */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-green-50 border border-green-200 rounded-xl p-6"
        >
          <h3 className="text-xl font-semibold text-green-800 mb-3 flex items-center gap-2">
            <Sun className="w-5 h-5" />
            How C.L.I.M.A. Helps
          </h3>
          <p className="text-green-700 leading-relaxed">{persona.solution}</p>
        </motion.div>

        {/* Features Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-blue-50 border border-blue-200 rounded-xl p-6"
        >
          <h3 className="text-xl font-semibold text-blue-800 mb-4">Key Features Used</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="flex items-center gap-3">
              <Droplets className="w-5 h-5 text-blue-600" />
              <span className="text-blue-700">Real-time Weather Monitoring</span>
            </div>
            <div className="flex items-center gap-3">
              <Wind className="w-5 h-5 text-blue-600" />
              <span className="text-blue-700">Disaster Prediction</span>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-blue-600" />
              <span className="text-blue-700">Field-Specific Analytics</span>
            </div>
            <div className="flex items-center gap-3">
              <Snowflake className="w-5 h-5 text-blue-600" />
              <span className="text-blue-700">Crop Optimization</span>
            </div>
          </div>
        </motion.div>

        {/* Results Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="bg-purple-50 border border-purple-200 rounded-xl p-6"
        >
          <h3 className="text-xl font-semibold text-purple-800 mb-3">Expected Results</h3>
          <div className="grid md:grid-cols-3 gap-4 text-center">
            <div className="bg-white rounded-lg p-4 border border-purple-200">
              <div className="text-2xl font-bold text-purple-600 mb-1">25%</div>
              <div className="text-sm text-purple-700">Risk Reduction</div>
            </div>
            <div className="bg-white rounded-lg p-4 border border-purple-200">
              <div className="text-2xl font-bold text-purple-600 mb-1">15%</div>
              <div className="text-sm text-purple-700">Yield Increase</div>
            </div>
            <div className="bg-white rounded-lg p-4 border border-purple-200">
              <div className="text-2xl font-bold text-purple-600 mb-1">$50K</div>
              <div className="text-sm text-purple-700">Annual Savings</div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="text-center mt-8"
      >
        <button className="bg-green hover:bg-brown text-cream px-8 py-3 rounded-full font-semibold transition-colors">
          Start Your Free Trial
        </button>
      </motion.div>
    </motion.div>
  );
}
