import { useState, ChangeEvent } from 'react';
import { Dna, Activity, ArrowRight } from 'lucide-react';

const DnaAnalyzer = () => {
  const [sequence, setSequence] = useState('');
  const [error, setError] = useState('');

  const cleanSequence = (seq: string) => seq.toUpperCase().replace(/[^ACGT]/g, '');

  const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value.toUpperCase();
    if (/[^ACGT\s]/.test(val)) {
      setError('Invalid characters detected. Only A, C, G, T allowed.');
    } else {
      setError('');
    }
    setSequence(val);
  };

  const calculateGC = (seq: string) => {
    const cleaned = cleanSequence(seq);
    if (!cleaned) return 0;
    const gc = cleaned.split('').filter(c => c === 'G' || c === 'C').length;
    return ((gc / cleaned.length) * 100).toFixed(2);
  };

  const getReverseComplement = (seq: string) => {
    const map: Record<string, string> = { A: 'T', T: 'A', C: 'G', G: 'C' };
    return cleanSequence(seq)
      .split('')
      .reverse()
      .map(c => map[c] || c)
      .join('');
  };

  const transcribeToRna = (seq: string) => {
    return cleanSequence(seq).replace(/T/g, 'U');
  };

  const cleaned = cleanSequence(sequence);

  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
      <div className="flex items-center gap-2 mb-4">
        <Dna className="text-blue-600" />
        <h2 className="text-xl font-bold text-gray-800">Genomic Sequence Analyzer</h2>
      </div>
      
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Input DNA Sequence (5' -&gt; 3')
        </label>
        <textarea
          className="w-full h-32 p-3 border border-gray-300 rounded-md font-mono text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="ATGCTAGCT..."
          value={sequence}
          onChange={handleChange}
        />
        {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
      </div>

      {cleaned && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-blue-50 p-4 rounded-md">
            <h3 className="text-sm font-semibold text-blue-800 mb-2 flex items-center gap-2">
              <Activity size={16} /> Statistics
            </h3>
            <div className="space-y-2 text-sm text-gray-700">
              <p>Length: <span className="font-mono font-bold">{cleaned.length} bp</span></p>
              <p>GC Content: <span className="font-mono font-bold">{calculateGC(sequence)}%</span></p>
            </div>
          </div>

          <div className="bg-emerald-50 p-4 rounded-md">
            <h3 className="text-sm font-semibold text-emerald-800 mb-2 flex items-center gap-2">
              <ArrowRight size={16} /> Transcription (RNA)
            </h3>
            <p className="font-mono text-xs break-all text-emerald-900 bg-white p-2 rounded border border-emerald-100">
              {transcribeToRna(sequence)}
            </p>
          </div>

          <div className="col-span-1 md:col-span-2 bg-gray-50 p-4 rounded-md">
            <h3 className="text-sm font-semibold text-gray-800 mb-2">Reverse Complement</h3>
            <p className="font-mono text-xs break-all text-gray-700 bg-white p-2 rounded border border-gray-200">
              {getReverseComplement(sequence)}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default DnaAnalyzer;
