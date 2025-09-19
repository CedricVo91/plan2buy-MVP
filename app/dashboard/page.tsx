'use client';

import { Card } from '@/app/ui/dashboard/cards';
import { lusitana } from '@/app/ui/fonts';
import { fetchPlans, countValidatedPlans } from '@/app/lib/plans-data';
import { PlanCard } from '@/app/ui/plans/PlanCard';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import type { Plan } from '@/app/lib/supabase';

export default function DashboardPage() {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [validatedCount, setValidatedCount] = useState(0);
  const [loading, setLoading] = useState(true);

  // Load data
  const loadData = async () => {
    try {
      const userId = 'demo-user-id'; // TODO: Replace with real auth
      const [plansData, validatedCountData] = await Promise.all([
        fetchPlans(userId),
        countValidatedPlans(userId)
      ]);
      setPlans(plansData || []);
      setValidatedCount(validatedCountData);
    } catch (error) {
      console.error('Failed to load data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Calculate statistics
  const activePlans = plans.filter(plan => plan.status === 'planned').length;
  const completedPlans = plans.filter(plan => plan.status === 'completed').length;
  const totalPlans = plans.length;

  if (loading) {
    return (
      <main>
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded mb-4 w-48"></div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-6">
            {[1,2,3,4].map(i => (
              <div key={i} className="h-24 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </main>
    );
  }

  return (
    <main>
      <h1 className={`${lusitana.className} mb-4 text-xl md:text-2xl`}>
        Plan2Buy Dashboard
      </h1>
      
      {/* Summary Cards */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <Card title="Active Plans" value={activePlans} type="invoices" />
        <Card title="Completed Plans" value={completedPlans} type="customers" />
        <Card title="Total Plans" value={totalPlans} type="pending" />
        <Card title="T-Shirt Progress" value={`${validatedCount}/3`} type="collected" />
      </div>

      {/* Add New Plan Button */}
      <div className="mt-6 flex items-center justify-between">
        <h2 className={`${lusitana.className} text-xl md:text-2xl`}>
          Your Purchase Plans
        </h2>
        <Link
          href="/dashboard/plans/create"
          className="flex h-10 items-center rounded-lg bg-blue-600 px-4 text-sm font-medium text-white transition-colors hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          Add New Plan
        </Link>
      </div>

      {/* Plans List */}
      <div className="mt-6 grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {plans.length > 0 ? (
          plans.map((plan) => (
            <PlanCard 
              key={plan.id} 
              plan={plan} 
              onUpdate={loadData}
            />
          ))
        ) : (
          <div className="col-span-full text-center py-10">
            <p className="text-gray-500 text-lg">No plans yet!</p>
            <p className="text-gray-400 text-sm mt-2">Create your first purchase plan to get started.</p>
          </div>
        )}
      </div>

      {/* Progress Section */}
      {validatedCount >= 3 && (
        <div className="mt-6 rounded-lg bg-green-50 p-6 text-center">
          <h3 className="text-lg font-semibold text-green-800">Congratulations!</h3>
          <p className="text-green-600">You've completed 3 validated purchases and earned your T-shirt!</p>
          <button className="mt-2 rounded bg-green-600 px-4 py-2 text-white hover:bg-green-500">
            Claim Reward
          </button>
        </div>
      )}
    </main>
  );
}
