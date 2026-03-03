import { useState, ElementType } from 'react';
import { LayoutDashboard, Dna, Pill, Calculator, Menu, X } from 'lucide-react';
import DnaAnalyzer from './components/DnaAnalyzer';
import MedSearch from './components/MedSearch';
import Calculators from './components/Calculators';

type Tab = 'dashboard' | 'dna' | 'meds' | 'calc';

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div 
              onClick={() => setActiveTab('dna')}
              className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow cursor-pointer group"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="p-3 bg-blue-100 rounded-lg group-hover:bg-blue-200 transition-colors">
                  <Dna className="text-blue-600" size={24} />
                </div>
                <h3 className="font-semibold text-gray-800">Genomic Analysis</h3>
              </div>
              <p className="text-sm text-gray-600">Analyze DNA sequences, calculate GC content, and perform transcription.</p>
            </div>

            <div 
              onClick={() => setActiveTab('meds')}
              className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow cursor-pointer group"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="p-3 bg-red-100 rounded-lg group-hover:bg-red-200 transition-colors">
                  <Pill className="text-red-600" size={24} />
                </div>
                <h3 className="font-semibold text-gray-800">Drug Database</h3>
              </div>
              <p className="text-sm text-gray-600">Quick reference for common medications, classifications, and usages.</p>
            </div>

            <div 
              onClick={() => setActiveTab('calc')}
              className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow cursor-pointer group"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="p-3 bg-purple-100 rounded-lg group-hover:bg-purple-200 transition-colors">
                  <Calculator className="text-purple-600" size={24} />
                </div>
                <h3 className="font-semibold text-gray-800">Clinical Calculators</h3>
              </div>
              <p className="text-sm text-gray-600">BMI assessment tools and pediatric dosage calculators.</p>
            </div>
          </div>
        );
      case 'dna':
        return <DnaAnalyzer />;
      case 'meds':
        return <MedSearch />;
      case 'calc':
        return <Calculators />;
      default:
        return null;
    }
  };

  const NavItem = ({ tab, icon: Icon, label }: { tab: Tab; icon: ElementType; label: string }) => (
    <button
      onClick={() => {
        setActiveTab(tab);
        setIsMobileMenuOpen(false);
      }}
      className={`flex items-center gap-2 px-4 py-2 rounded-md transition-colors w-full md:w-auto ${
        activeTab === tab 
          ? 'bg-slate-800 text-white' 
          : 'text-slate-600 hover:bg-slate-100'
      }`}
    >
      <Icon size={18} />
      <span>{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveTab('dashboard')}>
              <div className="bg-slate-900 text-white p-1.5 rounded">
                <LayoutDashboard size={20} />
              </div>
              <h1 className="font-bold text-xl tracking-tight text-slate-900">BioCS Suite</h1>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-2">
              <NavItem tab="dashboard" icon={LayoutDashboard} label="Dashboard" />
              <NavItem tab="dna" icon={Dna} label="Genomics" />
              <NavItem tab="meds" icon={Pill} label="Medications" />
              <NavItem tab="calc" icon={Calculator} label="Calculators" />
            </nav>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-md"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white px-4 py-2 space-y-1">
            <NavItem tab="dashboard" icon={LayoutDashboard} label="Dashboard" />
            <NavItem tab="dna" icon={Dna} label="Genomics" />
            <NavItem tab="meds" icon={Pill} label="Medications" />
            <NavItem tab="calc" icon={Calculator} label="Calculators" />
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-slate-800">
            {activeTab === 'dashboard' && 'Welcome Back'}
            {activeTab === 'dna' && 'Genomic Sequence Analysis'}
            {activeTab === 'meds' && 'Pharmaceutical Database'}
            {activeTab === 'calc' && 'Clinical Calculators'}
          </h2>
          <p className="text-slate-500">
            {activeTab === 'dashboard' && 'Select a tool to begin your analysis.'}
            {activeTab === 'dna' && 'Process and analyze DNA sequences.'}
            {activeTab === 'meds' && 'Search for medication information.'}
            {activeTab === 'calc' && 'Calculate clinical values.'}
          </p>
        </div>
        
        {renderContent()}
      </main>

      <footer className="bg-white border-t border-slate-200 mt-auto py-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-400 text-sm">
          <p>&copy; {new Date().getFullYear()} BioCS Utility Suite. For educational and reference purposes only.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
