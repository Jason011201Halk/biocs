import { useState } from 'react';
import { Scale, Syringe } from 'lucide-react';

const Calculators = () => {
  const [weight, setWeight] = useState<number | ''>('');
  const [height, setHeight] = useState<number | ''>('');
  const [dosage, setDosage] = useState<number | ''>('');
  const [concentration, setConcentration] = useState<number | ''>('');

  const calculateBMI = () => {
    if (!weight || !height) return null;
    const hM = height / 100;
    return (weight / (hM * hM)).toFixed(1);
  };

  const calculateVolume = () => {
    if (!weight || !dosage || !concentration) return null;
    const totalMg = weight * dosage;
    return (totalMg / concentration).toFixed(2);
  };

  const bmi = calculateBMI();
  const volume = calculateVolume();

  const getBmiCategory = (val: string) => {
    const v = parseFloat(val);
    if (v < 18.5) return { text: 'Underweight', color: 'text-blue-600' };
    if (v < 25) return { text: 'Normal weight', color: 'text-green-600' };
    if (v < 30) return { text: 'Overweight', color: 'text-orange-600' };
    return { text: 'Obese', color: 'text-red-600' };
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* BMI Calculator */}
      <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
        <div className="flex items-center gap-2 mb-4">
          <Scale className="text-purple-600" />
          <h2 className="text-lg font-bold text-gray-800">BMI Calculator</h2>
        </div>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm text-gray-600 mb-1">Weight (kg)</label>
            <input
              type="number"
              value={weight}
              onChange={(e) => setWeight(parseFloat(e.target.value) || '')}
              className="w-full p-2 border border-gray-300 rounded focus:ring-purple-500 focus:border-purple-500"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-1">Height (cm)</label>
            <input
              type="number"
              value={height}
              onChange={(e) => setHeight(parseFloat(e.target.value) || '')}
              className="w-full p-2 border border-gray-300 rounded focus:ring-purple-500 focus:border-purple-500"
            />
          </div>

          {bmi && (
            <div className="mt-4 p-4 bg-purple-50 rounded-lg text-center">
              <span className="block text-3xl font-bold text-purple-900">{bmi}</span>
              <span className={`text-sm font-medium ${getBmiCategory(bmi).color}`}>
                {getBmiCategory(bmi).text}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Dosage Calculator */}
      <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
        <div className="flex items-center gap-2 mb-4">
          <Syringe className="text-teal-600" />
          <h2 className="text-lg font-bold text-gray-800">Pediatric Dosage</h2>
        </div>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm text-gray-600 mb-1">Patient Weight (kg)</label>
            <input
              type="number"
              value={weight}
              onChange={(e) => setWeight(parseFloat(e.target.value) || '')}
              className="w-full p-2 border border-gray-300 rounded focus:ring-teal-500 focus:border-teal-500"
              placeholder="Use same weight as BMI or new"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-600 mb-1">Dose (mg/kg)</label>
              <input
                type="number"
                value={dosage}
                onChange={(e) => setDosage(parseFloat(e.target.value) || '')}
                className="w-full p-2 border border-gray-300 rounded focus:ring-teal-500 focus:border-teal-500"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1">Conc. (mg/mL)</label>
              <input
                type="number"
                value={concentration}
                onChange={(e) => setConcentration(parseFloat(e.target.value) || '')}
                className="w-full p-2 border border-gray-300 rounded focus:ring-teal-500 focus:border-teal-500"
              />
            </div>
          </div>

          {volume && (
            <div className="mt-4 p-4 bg-teal-50 rounded-lg text-center">
              <span className="block text-xs text-teal-800 uppercase tracking-wide">Administer</span>
              <span className="block text-3xl font-bold text-teal-900">{volume} mL</span>
              <span className="text-xs text-teal-700">Total Dose: {((weight as number) * (dosage as number)).toFixed(1)} mg</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Calculators;
