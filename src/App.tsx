/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo, useEffect } from "react";
import { Plus, Search, Smartphone, ShieldCheck, Sparkles, SlidersHorizontal } from "lucide-react";
import { Phone, SortField } from "./types";
import { INITIAL_PHONES } from "./constants";
import PhoneCard from "./components/PhoneCard";
import AddPhoneModal from "./components/AddPhoneModal";
import CompareView from "./components/CompareView";
import { generateInitialData } from "./services/geminiService";

export default function App() {
  const [phones, setPhones] = useState<Phone[]>(INITIAL_PHONES);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDiscovering, setIsDiscovering] = useState(false);

  useEffect(() => {
    // Optionally discovery more phones on load
    const discovery = async () => {
      setIsDiscovering(true);
      const aiPhones = await generateInitialData();
      setPhones(prev => {
        const existingNames = new Set(prev.map(p => p.name.toLowerCase()));
        const uniqueAiPhones = aiPhones.filter(p => !existingNames.has(p.name.toLowerCase()));
        return [...prev, ...uniqueAiPhones];
      });
      setIsDiscovering(false);
    };

    discovery();
  }, []);

  const [sortBy, setSortBy] = useState<SortField>("name");

  const filteredPhones = useMemo(() => {
    return phones.filter(p =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.cpu.toLowerCase().includes(search.toLowerCase())
    );
  }, [phones, search]);

  const sortedPhones = useMemo(() => {
    return [...filteredPhones].sort((a, b) => {
      if (sortBy === "name") return a.name.localeCompare(b.name);
      return a[sortBy].localeCompare(b[sortBy]);
    });
  }, [filteredPhones, sortBy]);

  const selectedPhones = useMemo(() => {
    return phones.filter(p => selectedIds.includes(p.id));
  }, [phones, selectedIds]);

  const handleToggleCompare = (phone: Phone) => {
    setSelectedIds(prev =>
      prev.includes(phone.id)
        ? prev.filter(id => id !== phone.id)
        : [...prev, phone.id].slice(-4) // Max 4 for comparison
    );
  };

  const handleAddPhone = (newPhone: Phone) => {
    setPhones(prev => [newPhone, ...prev]);
  };

  return (
    <div className="min-h-screen pb-64">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-[#0A0A0B]/80 backdrop-blur-md border-b border-[#1F1F23]">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-600/20">
              <Smartphone className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">PhoneSpec <span className="text-blue-500">Explorer</span></h1>
              <div className="flex items-center gap-1.5 overflow-hidden">
                <ShieldCheck className="w-3 h-3 text-emerald-500" />
                <span className="text-[10px] tech-label text-emerald-500">Verified Database</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative group hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8E9299] group-focus-within:text-blue-400 transition-colors" />
              <input
                type="text"
                placeholder="Search specs or devices..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="bg-[#121214] border border-[#1F1F23] rounded-full pl-10 pr-4 py-2 text-sm w-64 focus:outline-none focus:border-blue-500 transition-all focus:w-80"
              />
            </div>
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 px-5 py-2.5 rounded-full text-sm font-semibold transition-all shadow-lg shadow-blue-600/10"
            >
              <Plus className="w-4 h-4" />
              Track Device
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8">
          <div>
            <h2 className="text-4xl font-bold tracking-tight mb-3 font-mono uppercase text-blue-500/50">Registry</h2>
            <p className="text-[#8E9299] text-lg max-w-xl leading-relaxed">
              Detailed technical ledger of authenticated mobile hardware. Use the compare interface for side-by-side analysis.
            </p>
          </div>
          
          <div className="flex items-center gap-4 bg-[#121214] p-1.5 rounded-xl border border-[#1F1F23]">
            <div className="flex items-center gap-2 px-3 text-[#8E9299]">
              <SlidersHorizontal className="w-4 h-4" />
              <span className="tech-label text-[10px]">Sort By</span>
            </div>
            {(['name', 'brand', 'ram', 'storage', 'battery'] as SortField[]).map((field) => (
              <button
                key={field}
                onClick={() => setSortBy(field)}
                className={`px-4 py-2 rounded-lg text-xs font-mono uppercase transition-all ${
                  sortBy === field 
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' 
                    : 'text-[#8E9299] hover:text-white hover:bg-[#1F1F23]'
                }`}
              >
                {field}
              </button>
            ))}
          </div>

          {isDiscovering && (
            <div className="flex items-center gap-2 text-blue-400 text-sm animate-pulse">
              <Sparkles className="w-4 h-4" />
              <span>AI Core synchronizing data...</span>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sortedPhones.map((phone) => (
            <PhoneCard
              key={phone.id}
              phone={phone}
              onSelect={handleToggleCompare}
              isComparing={selectedIds.includes(phone.id)}
            />
          ))}

          {sortedPhones.length === 0 && !isDiscovering && (
            <div className="col-span-full py-32 text-center border-2 border-dashed border-[#1F1F23] rounded-3xl">
              <div className="bg-[#1F1F23] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="w-8 h-8 text-[#8E9299]" />
              </div>
              <h3 className="text-xl font-medium mb-2 text-[#8E9299]">No hardware matches your parameters</h3>
              <p className="text-sm text-[#4E4E54]">Try adjusting your search or track a new device manually.</p>
            </div>
          )}
        </div>
      </main>

      {/* Overlays */}
      <CompareView
        phones={selectedPhones}
        onRemove={(id) => setSelectedIds(ids => ids.filter(i => i !== id))}
        onClear={() => setSelectedIds([])}
      />

      <AddPhoneModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={handleAddPhone}
      />
    </div>
  );
}
