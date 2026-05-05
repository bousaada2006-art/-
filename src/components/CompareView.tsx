/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { X, Cpu, Zap, Smartphone, Database, MemoryStick } from "lucide-react";
import { Phone } from "../types";

interface CompareViewProps {
  phones: Phone[];
  onRemove: (id: string) => void;
  onClear: () => void;
}

export default function CompareView({ phones, onRemove, onClear }: CompareViewProps) {
  const categories = [
    { label: "BRAND", key: "brand", icon: Smartphone },
    { label: "CPU", key: "cpu", icon: Cpu },
    { label: "RAM", key: "ram", icon: MemoryStick },
    { label: "STORAGE", key: "storage", icon: Database },
    { label: "BATTERY", key: "battery", icon: Zap },
    { label: "DISPLAY", key: "screen", icon: Smartphone },
  ];

  if (phones.length === 0) return null;

  const getSummary = () => {
    if (phones.length < 2) return "";
    const p1 = phones[0];
    const p2 = phones[1];
    return `⚖️ Comparison\n\n${p1.name} VS ${p2.name}\n\n` +
           `RAM: ${p1.ram} VS ${p2.ram}\n` +
           `Storage: ${p1.storage} VS ${p2.storage}\n` +
           `Battery: ${p1.battery} VS ${p2.battery}\n` +
           `CPU: ${p1.cpu} VS ${p2.cpu}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed bottom-0 left-0 right-0 z-40 bg-[#121214]/95 backdrop-blur-xl border-t border-[#1F1F23] shadow-[0_-10px_40px_rgba(0,0,0,0.5)]"
    >
      <div className="max-w-7xl mx-auto p-6">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-4">
            <h2 className="text-lg font-semibold tracking-tight text-blue-400">
              {phones.length === 2 ? `${phones[0].name} vs ${phones[1].name}` : "Hardware Comparison"}
            </h2>
            <span className="tech-label bg-blue-500/10 px-2 py-0.5 rounded">{phones.length} devices active</span>
          </div>
          <button
            onClick={onClear}
            className="text-xs tech-label hover:text-white transition-colors"
          >
            Clear All
          </button>
        </div>

        {phones.length >= 2 && (
          <div className="mb-6 p-4 bg-[#0A0A0B] border border-[#1F1F23] rounded-xl">
             <span className="tech-label block mb-2">Technical Summary</span>
             <pre className="tech-value whitespace-pre-wrap text-blue-400/80 leading-relaxed font-mono text-xs">
               {getSummary()}
             </pre>
          </div>
        )}

        <div className="overflow-x-auto pb-4">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr>
                <th className="p-4 tech-label min-w-[150px]">SPECIFICATION</th>
                {phones.map(phone => (
                  <th key={phone.id} className="p-4 min-w-[200px]">
                    <div className="flex justify-between items-center bg-[#1F1F23] p-3 rounded-lg">
                      <span className="font-medium text-sm truncate">{phone.name}</span>
                      <button
                        onClick={() => onRemove(phone.id)}
                        className="p-1 hover:bg-red-500/20 hover:text-red-400 rounded transition-colors"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1F1F23]">
              {categories.map((cat) => (
                <tr key={cat.label} className="hover:bg-[#1F1F23]/30 transition-colors">
                  <td className="p-4 flex items-center gap-3">
                    <cat.icon className="w-4 h-4 text-[#8E9299]" />
                    <span className="tech-label">{cat.label}</span>
                  </td>
                  {phones.map(phone => (
                    <td key={phone.id} className="p-4 tech-value">
                      {phone[cat.key as keyof Phone]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}
