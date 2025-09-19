'use client';

import { useState } from 'react';
import { updatePlanStatus } from '@/app/lib/plans-data';
import type { Plan } from '@/app/lib/supabase';

interface PlanCardProps {
  plan: Plan;
  onUpdate: () => void;
}

export function PlanCard({ plan, onUpdate }: PlanCardProps) {
  const [isUpdating, setIsUpdating] = useState(false);

  const handleMarkComplete = async () => {
    setIsUpdating(true);
    try {
      await updatePlanStatus(plan.id, 'completed');
      onUpdate(); // Refresh the parent component
    } catch (error) {
      console.error('Failed to update plan:', error);
      alert('Failed to update plan. Please try again.');
    } finally {
      setIsUpdating(false);
    }
  };

  // Calculate days until target date
  const getDaysUntil = (targetDate: string) => {
    const target = new Date(targetDate);
    const today = new Date();
    const diffTime = target.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const daysUntil = getDaysUntil(plan.target_date);

  return (
    <div className="rounded-lg border bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">{plan.item_name}</h3>
        <span className={`rounded-full px-2 py-1 text-xs ${
          plan.status === 'planned' ? 'bg-blue-100 text-blue-800' :
          plan.status === 'completed' ? 'bg-yellow-100 text-yellow-800' :
          plan.status === 'validated' ? 'bg-green-100 text-green-800' :
          'bg-red-100 text-red-800'
        }`}>
          {plan.status}
        </span>
      </div>
      
      <p className="text-2xl font-bold text-green-600">€{plan.price}</p>
      
      <div className="text-sm text-gray-600">
        <p>Target: {plan.target_date}</p>
        <p className={`font-medium ${daysUntil < 0 ? 'text-red-600' : daysUntil <= 7 ? 'text-orange-600' : 'text-gray-600'}`}>
          {daysUntil < 0 ? `${Math.abs(daysUntil)} days overdue` : 
           daysUntil === 0 ? 'Today!' :
           `${daysUntil} days until target`}
        </p>
      </div>
      
      <a 
        href={plan.merchant_link} 
        target="_blank" 
        rel="noopener noreferrer"
        className="text-sm text-blue-600 hover:underline block mt-2"
      >
        View Product →
      </a>
      
      <div className="mt-4 flex gap-2">
        {plan.status === 'planned' && (
          <button 
            onClick={handleMarkComplete}
            disabled={isUpdating}
            className="rounded bg-green-600 px-3 py-1 text-xs text-white hover:bg-green-500 disabled:opacity-50"
          >
            {isUpdating ? 'Updating...' : 'Mark Complete'}
          </button>
        )}
        
        {plan.status === 'completed' && (
          <div className="rounded bg-yellow-100 px-3 py-1 text-xs text-yellow-800">
            Ready for receipt upload
          </div>
        )}
        
        {plan.status === 'validated' && (
          <div className="rounded bg-green-100 px-3 py-1 text-xs text-green-800">
            ✓ Validated - counts toward reward!
          </div>
        )}
        
        <button className="rounded bg-gray-600 px-3 py-1 text-xs text-white hover:bg-gray-500">
          Edit
        </button>
      </div>
    </div>
  );
}
