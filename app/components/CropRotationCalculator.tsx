'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Leaf, TrendingUp, Calculator, ArrowRight, CheckCircle } from 'lucide-react';

interface Crop {
  name: string;
  category: string;
  yield: number;
  price: number;
  waterCost: number;
}

const availableCrops: Crop[] = [
  { name: 'Corn', category: 'Grain', yield: 8500, price: 0.19, waterCost: 150 },
  { name: 'Soybeans', category: 'Legume', yield: 3200, price: 0.25, waterCost: 120 },
  { name: 'Wheat', category: 'Grain', yield: 2800, price: 0.18, waterCost: 100 },
  { name: 'Rice', category: 'Grain', yield: 8500, price: 0.19, waterCost: 200 },
  { name: 'Cotton', category: 'Fiber', yield: 1200, price: 0.65, waterCost: 180 },
  { name: 'Tomatoes', category: 'Vegetable', yield: 45000, price: 0.08, waterCost: 160 },
  { name: 'Safflower', category: 'Oilseed', yield: 2200, price: 0.22, waterCost: 80 },
  { name: 'Sunflower', category: 'Oilseed', yield: 1800, price: 0.28, waterCost: 90 },
  { name: 'Barley', category: 'Grain', yield: 2400, price: 0.16, waterCost: 85 },
  { name: 'Alfalfa', category: 'Forage', yield: 8000, price: 0.12, waterCost: 140 }
];

const cropRotationOptions = [
  { value: 'no', label: 'No, I don\'t rotate crops', description: 'I grow the same crops in the same fields each year' },
  { value: 'sometimes', label: 'Sometimes', description: 'I rotate crops occasionally but not consistently' },
  { value: 'yes', label: 'Yes, I practice crop rotation', description: 'I rotate different crops to maintain soil health' }
];

export default function CropRotationCalculator() {
  const [cropRotation, setCropRotation] = useState<string>('');
  const [currentCrops, setCurrentCrops] = useState<string[]>([]);
  const [showResults, setShowResults] = useState(false);

  const calculateCostSavings = () => {
    if (currentCrops.length === 0) return { totalSavings: 0, breakdown: [] };

    const currentCropData = currentCrops.map(cropName => 
      availableCrops.find(crop => crop.name === cropName)
    ).filter(Boolean);

    let totalSavings = 0;
    const breakdown: Array<{
      crop: string;
      category: string;
      currentRevenue: number;
      savings: number;
      breakdown: {
        rotation: number;
        inputs: number;
        water: number;
        labor: number;
      };
    }> = [];

    currentCropData.forEach(crop => {
      if (!crop) return;

      const currentRevenue = crop.yield * crop.price;
      const currentWaterCost = crop.waterCost;
      const currentInputCost = currentRevenue * 0.3;
      const currentLaborCost = currentRevenue * 0.15;

      let rotationSavings = 0;
      let inputSavings = 0;
      let waterSavings = 0;
      let laborSavings = 0;

      if (cropRotation === 'no') {
        rotationSavings = currentRevenue * 0.25;
        inputSavings = currentInputCost * 0.4;
        waterSavings = currentWaterCost * 0.2;
        laborSavings = currentLaborCost * 0.15;
      } else if (cropRotation === 'sometimes') {
        rotationSavings = currentRevenue * 0.15;
        inputSavings = currentInputCost * 0.25;
        waterSavings = currentWaterCost * 0.1;
        laborSavings = currentLaborCost * 0.1;
      } else {
        rotationSavings = currentRevenue * 0.08;
        inputSavings = currentInputCost * 0.15;
        waterSavings = currentWaterCost * 0.05;
        laborSavings = currentLaborCost * 0.05;
      }

      const cropSavings = rotationSavings + inputSavings + waterSavings + laborSavings;
      totalSavings += cropSavings;

      breakdown.push({
        crop: crop.name,
        category: crop.category,
        currentRevenue,
        savings: cropSavings,
        breakdown: {
          rotation: rotationSavings,
          inputs: inputSavings,
          water: waterSavings,
          labor: laborSavings
        }
      });
    });

    return { totalSavings, breakdown };
  };

  const costSavings = calculateCostSavings();

  const handleCalculate = () => {
    if (cropRotation && currentCrops.length > 0) {
      setShowResults(true);
    }
  };

  return (
    <div className="bg-cream rounded-2xl p-8 border border-tan shadow-lg">
      <div className="text-center mb-8">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Calculator className="w-8 h-8 text-green" />
          <h3 className="text-3xl font-bold text-brown">Crop Rotation Savings Calculator</h3>
        </div>
        <p className="text-lg text-brown max-w-2xl mx-auto">
          Calculate how much you can save annually by optimizing your crop rotation practices
        </p>
      </div>

      {!showResults ? (
        <div className="space-y-8">
          {/* Crop Rotation Question */}
          <div>
            <h4 className="text-xl font-semibold text-brown mb-4">Do you practice crop rotation?</h4>
            <div className="grid gap-4">
              {cropRotationOptions.map((option) => (
                <motion.button
                  key={option.value}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setCropRotation(option.value)}
                  className={`p-4 text-left rounded-xl border-2 transition-all ${
                    cropRotation === option.value
                      ? 'border-green bg-green/10'
                      : 'border-gray-200 hover:border-tan'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                      cropRotation === option.value ? 'border-green bg-green' : 'border-gray-300'
                    }`}>
                      {cropRotation === option.value && <CheckCircle className="w-4 h-4 text-cream" />}
                    </div>
                    <div>
                      <h5 className="font-semibold text-brown">{option.label}</h5>
                      <p className="text-sm text-gray-600">{option.description}</p>
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Crop Selection */}
          <div>
            <h4 className="text-xl font-semibold text-brown mb-4">What crops do you currently grow?</h4>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
              {availableCrops.map((crop) => (
                <motion.button
                  key={crop.name}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    if (currentCrops.includes(crop.name)) {
                      setCurrentCrops(currentCrops.filter(c => c !== crop.name));
                    } else {
                      setCurrentCrops([...currentCrops, crop.name]);
                    }
                  }}
                  className={`p-3 rounded-lg border-2 transition-all text-center ${
                    currentCrops.includes(crop.name)
                      ? 'border-green bg-green/10'
                      : 'border-gray-200 hover:border-tan'
                  }`}
                >
                  <Leaf className={`w-6 h-6 mx-auto mb-2 ${
                    currentCrops.includes(crop.name) ? 'text-green' : 'text-gray-600'
                  }`} />
                  <div className="text-sm font-medium text-brown">{crop.name}</div>
                  <div className="text-xs text-gray-600">{crop.category}</div>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Calculate Button */}
          <div className="text-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleCalculate}
              disabled={!cropRotation || currentCrops.length === 0}
              className={`px-8 py-4 rounded-xl font-semibold text-lg transition-all flex items-center gap-2 mx-auto ${
                cropRotation && currentCrops.length > 0
                  ? 'bg-green text-cream hover:bg-green/90 shadow-lg'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              <Calculator className="w-5 h-5" />
              Calculate Savings
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </div>
        </div>
      ) : (
        /* Results Display */
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-green/10 rounded-xl">
              <div className="text-4xl font-bold text-green mb-2">
                ${Math.round(costSavings.totalSavings).toLocaleString()}
              </div>
              <div className="text-sm text-gray-600">Total Annual Savings</div>
              <div className="text-xs text-green-600 mt-1">Per acre basis</div>
            </div>
            
            <div className="text-center p-6 bg-blue-50 rounded-xl">
              <div className="text-4xl font-bold text-blue-600 mb-2">
                {currentCrops.length}
              </div>
              <div className="text-sm text-gray-600">Crops Analyzed</div>
              <div className="text-xs text-blue-600 mt-1">Current rotation</div>
            </div>
            
            <div className="text-center p-6 bg-orange-50 rounded-xl">
              <div className="text-4xl font-bold text-orange-600 mb-2">
                {cropRotation === 'no' ? 'High' : cropRotation === 'sometimes' ? 'Medium' : 'Low'}
              </div>
              <div className="text-sm text-gray-600">Savings Potential</div>
              <div className="text-xs text-orange-600 mt-1">Based on current practices</div>
            </div>
          </div>

          {/* Detailed Breakdown */}
          <div className="space-y-4">
            <h4 className="text-xl font-semibold text-brown">Savings Breakdown by Crop:</h4>
            {costSavings.breakdown.map((crop, index) => (
              <div key={index} className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green/10 rounded-lg flex items-center justify-center">
                      <Leaf className="w-5 h-5 text-green" />
                    </div>
                    <div>
                      <h5 className="font-semibold text-brown">{crop.crop}</h5>
                      <p className="text-sm text-gray-600">{crop.category}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-bold text-green">
                      ${Math.round(crop.savings).toLocaleString()}
                    </div>
                    <div className="text-sm text-gray-600">annual savings</div>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Yield:</span>
                    <span className="font-medium text-green">${Math.round(crop.breakdown.rotation)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Inputs:</span>
                    <span className="font-medium text-blue-600">${Math.round(crop.breakdown.inputs)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Water:</span>
                    <span className="font-medium text-cyan-600">${Math.round(crop.breakdown.water)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Labor:</span>
                    <span className="font-medium text-orange-600">${Math.round(crop.breakdown.labor)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Recommendations */}
          <div className="p-6 bg-green-50 rounded-xl">
            <h4 className="font-semibold text-green-800 mb-3">Recommendations:</h4>
            <ul className="text-sm text-green-700 space-y-1">
              {cropRotation === 'no' && (
                <>
                  <li>• Implement crop rotation to reduce soil depletion</li>
                  <li>• Consider rotating with nitrogen-fixing crops like soybeans</li>
                  <li>• Plan 3-4 year rotation cycles for maximum benefits</li>
                </>
              )}
              {cropRotation === 'sometimes' && (
                <>
                  <li>• Establish consistent rotation schedule</li>
                  <li>• Document rotation patterns for better planning</li>
                  <li>• Consider cover crops between main crops</li>
                </>
              )}
              {cropRotation === 'yes' && (
                <>
                  <li>• Optimize rotation timing based on soil conditions</li>
                  <li>• Consider adding cover crops for additional benefits</li>
                  <li>• Monitor soil health indicators regularly</li>
                </>
              )}
            </ul>
          </div>

          {/* Reset Button */}
          <div className="text-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setShowResults(false);
                setCropRotation('');
                setCurrentCrops([]);
              }}
              className="px-6 py-3 rounded-xl font-semibold text-brown border-2 border-tan hover:bg-tan/10 transition-all"
            >
              Calculate Again
            </motion.button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
