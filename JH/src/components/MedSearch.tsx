import { useState } from 'react';
import { Search, Pill, FileText } from 'lucide-react';

const MED_DATA = [
  { id: 1, name: 'Amoxicillin', class: 'Antibiotic', usage: 'Bacterial infections' },
  { id: 2, name: 'Lisinopril', class: 'ACE Inhibitor', usage: 'High blood pressure, Heart failure' },
  { id: 3, name: 'Atorvastatin', class: 'Statin', usage: 'High cholesterol' },
  { id: 4, name: 'Metformin', class: 'Biguanide', usage: 'Type 2 diabetes' },
  { id: 5, name: 'Albuterol', class: 'Bronchodilator', usage: 'Asthma, COPD' },
  { id: 6, name: 'Ibuprofen', class: 'NSAID', usage: 'Pain, Inflammation, Fever' },
  { id: 7, name: 'Omeprazole', class: 'Proton Pump Inhibitor', usage: 'GERD, Acid reflux' },
  { id: 8, name: 'Gabapentin', class: 'Anticonvulsant', usage: 'Seizures, Nerve pain' },
  { id: 9, name: 'Levothyroxine', class: 'Hormone', usage: 'Hypothyroidism' },
  { id: 10, name: 'Amlodipine', class: 'Calcium Channel Blocker', usage: 'High blood pressure, Angina' },
];

const MedSearch = () => {
  const [query, setQuery] = useState('');

  const filteredMeds = MED_DATA.filter(med => 
    med.name.toLowerCase().includes(query.toLowerCase()) ||
    med.class.toLowerCase().includes(query.toLowerCase()) ||
    med.usage.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 h-full">
      <div className="flex items-center gap-2 mb-4">
        <Pill className="text-red-500" />
        <h2 className="text-xl font-bold text-gray-800">Pharmaceutical Reference</h2>
      </div>

      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
        <input
          type="text"
          placeholder="Search by name, class, or usage..."
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-red-500"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
        {filteredMeds.length > 0 ? (
          filteredMeds.map(med => (
            <div key={med.id} className="p-4 border border-gray-100 rounded-lg hover:bg-gray-50 transition-colors">
              <div className="flex justify-between items-start">
                <h3 className="font-bold text-gray-900">{med.name}</h3>
                <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full font-medium">
                  {med.class}
                </span>
              </div>
              <div className="mt-2 flex items-start gap-2 text-sm text-gray-600">
                <FileText size={14} className="mt-0.5 flex-shrink-0" />
                <p>{med.usage}</p>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-8 text-gray-500">
            No medications found matching "{query}"
          </div>
        )}
      </div>
    </div>
  );
};

export default MedSearch;
