import React from 'react';
import { AlertTriangle, Clock, CheckCircle, TrendingUp, List, Map as MapIcon } from 'lucide-react';
import { StatCard } from '../component/shared';

const Dashboard = () => {
  return (
    <div className="space-y-6 pb-20">
      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <StatCard 
          icon={<AlertTriangle className="w-5 h-5 text-red-500" />} 
          label="Total Reports" 
          value="0" 
          bg="bg-red-50"
        />
        <StatCard 
          icon={<Clock className="w-5 h-5 text-orange-500" />} 
          label="Pending" 
          value="0" 
          bg="bg-orange-50"
        />
        <StatCard 
          icon={<CheckCircle className="w-5 h-5 text-green-500" />} 
          label="Resolved" 
          value="0" 
          bg="bg-green-50"
        />
        <StatCard 
          icon={<TrendingUp className="w-5 h-5 text-blue-500" />} 
          label="This Week" 
          value="0" 
          bg="bg-blue-50"
        />
      </div>

      {/* Reports Management Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold text-blue-900">Reports Management</h3>
        <div className="flex bg-gray-100 p-1 rounded-lg">
          <button className="px-3 py-1 bg-white rounded shadow-sm text-sm font-medium text-gray-700 flex items-center gap-1">
            <List className="w-3 h-3" /> List
          </button>
          <button className="px-3 py-1 text-sm font-medium text-gray-500 flex items-center gap-1 hover:bg-gray-200 rounded transition-colors">
            <MapIcon className="w-3 h-3" /> Map
          </button>
        </div>
      </div>

      {/* Empty State */}
      <div className="text-center py-10 text-gray-400 bg-gray-50 rounded-xl border border-dashed border-gray-200">
        <p>No reports found. Start by capturing a billboard image.</p>
      </div>
    </div>
  );
};

export default Dashboard;