"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  DollarSign, 
  Package, 
  Activity, 
  Search, 
  Settings, 
  ChevronRight, 
  Download,
  Filter
} from 'lucide-react';
import AnalyticsCard from './AnalyticsCard';
import { products } from '@/data/products';
import { formatPrice } from '@/utils/formatPrice';

const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('Overview');

  const navItems = [
    { id: 'Overview', icon: Activity },
    { id: 'Orders', icon: Package },
    { id: 'Customers', icon: Users },
    { id: 'Revenue', icon: DollarSign },
    { id: 'Settings', icon: Settings },
  ];

  const recentOrders = [
    { id: '#ORD-7241', customer: 'Arjun Mehra', items: 'Almond Stick x2', status: 'Delivered', amount: 500, date: 'Mar 24' },
    { id: '#ORD-7242', customer: 'Sanya Gupta', items: 'Choco Chip x1, Walnut x1', status: 'Processing', amount: 540, date: 'Mar 25' },
    { id: '#ORD-7243', customer: 'Rohan Sharma', items: 'Muesli Cookies x3', status: 'Shipped', amount: 720, date: 'Mar 25' },
    { id: '#ORD-7244', customer: 'Priya Iyer', items: 'Shrewsbury x2', status: 'Processing', amount: 600, date: 'Mar 26' },
  ];

  return (
    <div className="min-h-screen bg-brand-cream/10 flex">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 bottom-0 w-64 bg-white border-r border-brand-cream/50 z-20 hidden lg:flex flex-col">
        <div className="p-8 border-b border-brand-cream/30">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-brand-brown rounded-xl flex items-center justify-center text-white font-bold">C</div>
            <div>
              <p className="font-outfit font-bold text-brand-brown-dark leading-none">Crumb & Canvas</p>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">Admin Portal</p>
            </div>
          </div>
        </div>
        
        <nav className="flex-1 p-6 space-y-2">
          {navItems.map((item) => (
            <button 
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-xl font-medium transition-all duration-300 ${activeTab === item.id ? 'bg-brand-brown text-white shadow-lg shadow-brand-brown/30 translate-x-2' : 'hover:bg-brand-cream/30 text-gray-500'}`}
            >
              <item.icon className="w-5 h-5" />
              {item.id}
              {activeTab === item.id && <ChevronRight className="w-4 h-4 ml-auto" />}
            </button>
          ))}
        </nav>
        
        <div className="p-6 border-t border-brand-cream/30">
          <div className="p-4 bg-brand-gold/10 rounded-xl border border-brand-gold/20 flex flex-col items-center text-center space-y-2">
            <p className="text-xs font-bold text-brand-brown-dark">Professional Plan</p>
            <p className="text-[10px] text-brand-brown-dark/60">Upgrade for advanced AI insights.</p>
            <button className="text-xs bg-brand-gold text-white px-4 py-2 rounded-lg font-bold hover:bg-brand-brown hover:shadow-lg transition-all w-full">Upgrade</button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 lg:ml-64 p-4 md:p-8 space-y-8">
        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-outfit font-bold text-brand-brown-dark">Marketplace Overview</h1>
            <p className="text-gray-500 text-sm">Welcome back, Cookie Architect. Here's what's happening today.</p>
          </div>
          
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input 
                placeholder="Search orders, customers..." 
                className="w-full bg-white border border-brand-cream/50 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-brand-brown/20 transition-all shadow-sm"
              />
            </div>
            <button className="p-2.5 bg-white border border-brand-cream/50 rounded-xl hover:bg-brand-cream/20 shadow-sm">
              <Filter className="w-5 h-5 text-brand-brown" />
            </button>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          <AnalyticsCard 
            label="Total Revenue" 
            value={formatPrice(124500)} 
            trend="+12.5%" 
            isUp={true} 
            icon={DollarSign} 
            delay={0.1}
          />
          <AnalyticsCard 
            label="Active Orders" 
            value="34" 
            trend="+8.2%" 
            isUp={true} 
            icon={Package} 
            delay={0.2}
          />
          <AnalyticsCard 
            label="Conversion Rate" 
            value="4.2%" 
            trend="-0.5%" 
            isUp={false} 
            icon={Activity} 
            delay={0.3}
          />
          <AnalyticsCard 
            label="Daily Visitors" 
            value="1,842" 
            trend="+24%" 
            isUp={true} 
            icon={Users} 
            delay={0.4}
          />
        </div>

        {/* Sales Chart (Mockup with Tailwind) */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2 bg-white p-8 rounded-3xl border border-brand-cream/30 shadow-sm space-y-8">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold font-outfit text-brand-brown-dark">Daily Units Sold</h2>
              <div className="flex items-center gap-2 bg-brand-cream/20 px-3 py-1.5 rounded-lg text-xs font-bold text-brand-brown uppercase">
                Last 7 Days
              </div>
            </div>
            
            <div className="h-64 flex items-end justify-between gap-4 pt-4">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, idx) => {
                const height = [45, 65, 55, 85, 75, 100, 90][idx];
                return (
                  <div key={day} className="flex-1 flex flex-col items-center gap-4 group">
                    <div className="relative w-full h-full flex items-end justify-center rounded-xl overflow-hidden">
                      <motion.div 
                        initial={{ height: 0 }}
                        animate={{ height: `${height}%` }}
                        transition={{ delay: 0.5 + idx * 0.05, duration: 1, ease: 'easeOut' }}
                        className="w-full bg-gradient-to-t from-brand-brown to-brand-gold rounded-t-xl opacity-80 hover:opacity-100 transition-all duration-300 relative group"
                      >
                        <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-brand-brown-dark text-white text-[10px] font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                          {height}k
                        </div>
                      </motion.div>
                    </div>
                    <span className="text-xs font-bold text-gray-400 group-hover:text-brand-brown transition-colors">{day}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-brand-cream/30 shadow-sm space-y-8">
            <h2 className="text-xl font-bold font-outfit text-brand-brown-dark">Popularity Ratio</h2>
            <div className="space-y-6">
              {products.slice(0, 4).map((p, idx) => (
                <div key={p.id} className="space-y-2">
                  <div className="flex justify-between text-xs font-bold uppercase tracking-wider">
                    <span className="text-brand-brown-dark">{p.name}</span>
                    <span className="text-gray-400">{[85, 72, 64, 48][idx]}%</span>
                  </div>
                  <div className="w-full h-2 bg-brand-cream/30 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${[85, 72, 64, 48][idx]}%` }}
                      transition={{ delay: 0.8 + idx * 0.1, duration: 1 }}
                      className="h-full bg-brand-brown rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
            
            <button className="w-full py-3 bg-brand-cream/20 text-brand-brown-dark rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-brand-cream/40 transition-all">
              View All Inventory
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Recent Orders Table */}
        <div className="bg-white rounded-3xl border border-brand-cream/30 shadow-sm overflow-hidden">
          <div className="p-8 border-b border-brand-cream/10 flex justify-between items-center bg-white">
            <h2 className="text-xl font-bold font-outfit text-brand-brown-dark">Recent Orders</h2>
            <button className="text-xs font-bold text-brand-brown flex items-center gap-2 hover:bg-brand-cream/20 px-4 py-2 rounded-lg transition-colors">
              <Download className="w-4 h-4" />
              Export Report
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-brand-cream/10 text-xs font-bold uppercase tracking-widest text-gray-400">
                  <th className="px-8 py-4">ID</th>
                  <th className="px-8 py-4">Customer</th>
                  <th className="px-8 py-4">Items</th>
                  <th className="px-8 py-4">Status</th>
                  <th className="px-8 py-4">Amount</th>
                  <th className="px-8 py-4">Date</th>
                  <th className="px-8 py-4"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-cream/10">
                {recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-brand-cream/5 transition-colors group">
                    <td className="px-8 py-6 font-bold text-brand-brown-dark text-sm">{order.id}</td>
                    <td className="px-8 py-6 flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-brand-gold/20 flex items-center justify-center font-bold text-brand-brown text-xs">
                        {order.customer[0]}
                      </div>
                      <span className="font-medium text-brand-brown-dark text-sm">{order.customer}</span>
                    </td>
                    <td className="px-8 py-6 text-gray-500 text-sm">{order.items}</td>
                    <td className="px-8 py-6">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                        order.status === 'Delivered' ? 'bg-green-100 text-green-700' : 
                        order.status === 'Processing' ? 'bg-amber-100 text-amber-700' :
                        'bg-blue-100 text-blue-700'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-8 py-6 font-bold text-brand-brown-dark text-sm">{formatPrice(order.amount)}</td>
                    <td className="px-8 py-6 text-gray-400 text-sm">{order.date}</td>
                    <td className="px-8 py-6">
                      <button className="p-2 hover:bg-brand-cream rounded-lg transition-colors opacity-0 group-hover:opacity-100">
                        <ChevronRight className="w-4 h-4 text-brand-brown" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-4 bg-brand-cream/5 text-center border-t border-brand-cream/10">
             <button className="text-xs font-bold text-gray-500 hover:text-brand-brown transition-colors">Load More Orders</button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
