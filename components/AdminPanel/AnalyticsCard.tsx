"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDownRight, LucideIcon } from 'lucide-react';

interface AnalyticsCardProps {
  label: string;
  value: string;
  trend: string;
  isUp: boolean;
  icon: LucideIcon;
  delay?: number;
}

const AnalyticsCard: React.FC<AnalyticsCardProps> = ({ 
  label, 
  value, 
  trend, 
  isUp, 
  icon: Icon,
  delay = 0 
}) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      className="p-6 rounded-2xl bg-white border border-brand-cream/50 shadow-sm hover:shadow-lg transition-all group"
    >
      <div className="flex justify-between items-start mb-4">
        <div className="p-3 rounded-xl bg-brand-cream/20 text-brand-brown group-hover:scale-110 transition-transform">
          <Icon className="w-6 h-6" />
        </div>
        <div className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${isUp ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
          {isUp ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
          {trend}
        </div>
      </div>
      
      <div className="space-y-1">
        <p className="text-sm font-medium text-gray-400 uppercase tracking-widest">{label}</p>
        <h3 className="text-3xl font-outfit font-black text-brand-brown-dark">{value}</h3>
      </div>
      
      <div className="mt-4 w-full h-1 bg-brand-cream/10 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: '70%' }}
          transition={{ delay: delay + 0.3, duration: 1 }}
          className={`h-full ${isUp ? 'bg-brand-brown' : 'bg-brand-gold'}`}
        />
      </div>
    </motion.div>
  );
};

export default AnalyticsCard;
