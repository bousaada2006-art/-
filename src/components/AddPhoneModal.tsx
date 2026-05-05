/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Sparkles, Loader2, Search, Smartphone } from "lucide-react";
import { Phone } from "../types";
import { suggestSpecs } from "../services/geminiService";
import { searchPhones, mapToPhone, ApiNinjasPhone } from "../services/apiNinjasService";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (phone: Phone) => void;
}

export default function AddPhoneModal({ isOpen, onClose, onAdd }: ModalProps) {
  const [loading, setLoading] = useState(false);
  const [searchResults, setSearchResults] = useState<ApiNinjasPhone[]>([]);
  const [showResults, setShowResults] = useState(false);
  
  const [formData, setFormData] = useState({
    name: "",
    brand: "",
    ram: "",
    storage: "",
    battery: "",
    cpu: "",
    screen: "",
    description: "",
  });

  const handleRealSearch = async () => {
    if (!formData.name) return;
    setLoading(true);
    const results = await searchPhones(formData.name);
    setSearchResults(results);
    setShowResults(true);
    setLoading(false);
  };

  const selectResult = (ninja: ApiNinjasPhone) => {
    const phone = mapToPhone(ninja);
    setFormData({
      name: phone.name,
      brand: phone.brand,
      ram: phone.ram,
      storage: phone.storage,
      battery: phone.battery,
      cpu: phone.cpu,
      screen: phone.screen,
      description: phone.description || "",
    });
    setShowResults(false);
  };

  const handleSuggest = async () => {
    if (!formData.name) return;
    setLoading(true);
    const specs = await suggestSpecs(formData.name);
    setFormData(prev => ({
      ...prev,
      ...specs as any,
    }));
    setLoading(false);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onAdd({
      ...formData,
      id: Math.random().toString(36).substr(2, 9),
    });
    setFormData({ name: "", brand: "", ram: "", storage: "", battery: "", cpu: "", screen: "", description: "" });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-xl bg-[#121214] border border-[#1F1F23] rounded-2xl p-8 shadow-2xl overflow-y-auto max-h-[90vh]"
        >
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-semibold">Track New Device</h2>
            <button onClick={onClose} className="p-2 hover:bg-[#1F1F23] rounded-full transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="tech-label block mb-2">Device Name</label>
                  <input
                    required
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-[#0A0A0B] border border-[#1F1F23] rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500 text-sm"
                    placeholder="e.g. S24 Ultra"
                  />
                </div>
                <div>
                  <label className="tech-label block mb-2">Brand</label>
                  <input
                    required
                    value={formData.brand}
                    onChange={e => setFormData({ ...formData, brand: e.target.value })}
                    className="w-full bg-[#0A0A0B] border border-[#1F1F23] rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500 text-sm"
                    placeholder="e.g. Samsung"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={handleRealSearch}
                  disabled={loading || !formData.name}
                  className="px-4 py-2 rounded-lg bg-[#1F1F23] text-white hover:bg-blue-600/20 hover:text-blue-400 transition-all flex items-center gap-2 disabled:opacity-50 text-xs font-mono border border-transparent hover:border-blue-500/30"
                >
                  <Search className="w-3 h-3" />
                  Live Search
                </button>
                <button
                  type="button"
                  onClick={handleSuggest}
                  disabled={loading || !formData.name}
                  className="px-4 py-2 rounded-lg bg-blue-600/10 text-blue-400 border border-blue-500/20 hover:bg-blue-600/20 transition-all flex items-center gap-2 disabled:opacity-50 text-xs font-mono"
                >
                  {loading ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                  AI Estimate
                </button>
              </div>

              <AnimatePresence>
                {showResults && searchResults.length > 0 && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden bg-[#0A0A0B] border border-[#1F1F23] rounded-xl"
                  >
                    <div className="flex justify-between items-center p-3 border-b border-[#1F1F23]">
                      <span className="text-[10px] tech-label">Matches Found ({searchResults.length})</span>
                      <button onClick={() => setShowResults(false)} className="text-[#8E9299] hover:text-white">
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                    <div className="max-h-48 overflow-y-auto">
                      {searchResults.map((result, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => selectResult(result)}
                          className="w-full p-3 text-left hover:bg-[#1F1F23] transition-colors border-b border-[#1F1F23] last:border-0 flex items-center justify-between group"
                        >
                          <div>
                            <div className="text-xs font-medium">{result.name}</div>
                            <div className="text-[10px] text-[#8E9299]">{result.brand} • {result.display.split(',')[0]}</div>
                          </div>
                          <Smartphone className="w-3 h-3 text-[#1F1F23] group-hover:text-blue-500 transition-colors" />
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="tech-label block mb-2">CPU</label>
                  <input
                    required
                    value={formData.cpu}
                    onChange={e => setFormData({ ...formData, cpu: e.target.value })}
                    className="w-full bg-[#0A0A0B] border border-[#1F1F23] rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500 text-sm"
                  />
                </div>
                <div>
                  <label className="tech-label block mb-2">RAM</label>
                  <input
                    required
                    value={formData.ram}
                    onChange={e => setFormData({ ...formData, ram: e.target.value })}
                    className="w-full bg-[#0A0A0B] border border-[#1F1F23] rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="tech-label block mb-2">Storage</label>
                  <input
                    required
                    value={formData.storage}
                    onChange={e => setFormData({ ...formData, storage: e.target.value })}
                    className="w-full bg-[#0A0A0B] border border-[#1F1F23] rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500 text-sm"
                  />
                </div>
                <div>
                  <label className="tech-label block mb-2">Battery</label>
                  <input
                    required
                    value={formData.battery}
                    onChange={e => setFormData({ ...formData, battery: e.target.value })}
                    className="w-full bg-[#0A0A0B] border border-[#1F1F23] rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="tech-label block mb-2">Display</label>
                <input
                  required
                  value={formData.screen}
                  onChange={e => setFormData({ ...formData, screen: e.target.value })}
                  className="w-full bg-[#0A0A0B] border border-[#1F1F23] rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500 text-sm"
                />
              </div>

              <div>
                <label className="tech-label block mb-2">Description</label>
                <textarea
                  rows={3}
                  value={formData.description}
                  onChange={e => setFormData({ ...formData, description: e.target.value })}
                  className="w-full bg-[#0A0A0B] border border-[#1F1F23] rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500 text-sm"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-xl bg-blue-600 hover:bg-blue-500 font-semibold transition-all shadow-lg shadow-blue-600/20"
            >
              Add to Catalog
            </button>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
