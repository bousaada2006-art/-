/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Cpu, Zap, Smartphone, Database, MemoryStick, ChevronRight } from "lucide-react";
import { Phone } from "../types";

interface PhoneCardProps {
  phone: Phone;
  onSelect?: (phone: Phone) => void;
  isComparing?: boolean;
  key?: string | number;
}

export default function PhoneCard({ phone, onSelect, isComparing }: PhoneCardProps) {
  const specs = [
    { label: "CPU", value: phone.cpu, icon: Cpu },
    { label: "RAM", value: phone.ram, icon: MemoryStick },
    { label: "STORAGE", value: phone.storage, icon: Database },
    { label: "BATTERY", value: phone.battery, icon: Zap },
    { label: "SCREEN", value: phone.screen, icon: Smartphone },
  ];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      className={`tech-card p-6 flex flex-col h-full group ${isComparing ? 'border-blue-500 bg-blue-500/5' : ''}`}
    >
      <div className="flex justify-between items-start mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-mono text-blue-500 uppercase tracking-widest">{phone.brand}</span>
            <span className="w-1 h-1 rounded-full bg-[#1F1F23]"></span>
            <h3 className="text-xl font-medium tracking-tight">{phone.name}</h3>
          </div>
          <p className="tech-label text-[10px] text-[#4E4E54] mb-2 font-mono">
            RAM: {phone.ram} | CPU: {phone.cpu} | BAT: {phone.battery}
          </p>
          <p className="text-sm text-[#8E9299] line-clamp-2 min-h-[40px] leading-relaxed">
            {phone.description || "Flagship performance redefined."}
          </p>
        </div>
        <div className="p-2 rounded-full bg-[#1F1F23] group-hover:bg-blue-500/20 transition-colors">
          <Smartphone className="w-5 h-5 text-blue-400" />
        </div>
      </div>

      <div className="space-y-4 flex-grow">
        {specs.map((spec) => (
          <div key={spec.label} className="flex items-center gap-4">
            <div className="w-8 h-8 rounded-lg bg-[#1F1F23] flex items-center justify-center shrink-0">
              <spec.icon className="w-4 h-4 text-[#8E9299]" />
            </div>
            <div className="flex flex-col">
              <span className="tech-label">{spec.label}</span>
              <span className="tech-value truncate max-w-[200px]">{spec.value}</span>
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={() => onSelect?.(phone)}
        className="mt-8 w-full py-3 rounded-lg bg-[#1F1F23] hover:bg-blue-600 font-medium text-sm transition-all flex items-center justify-center gap-2 group-hover:shadow-[0_0_15px_rgba(59,130,246,0.3)]"
      >
        {isComparing ? "Remove From Compare" : "Compare Details"}
        <ChevronRight className="w-4 h-4" />
      </button>
    </motion.div>
  );
}
