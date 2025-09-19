'use client';

import { useState } from 'react';
import { createPlan } from '@/app/lib/plans-data';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function CreatePlanPage() {
  const [formData, setFormData] = useState({
    item_name: '',
    price: '',
    merchant_link: '',
    target_date: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  
  const router = useRouter();

  // Calculate minimum date (10 days from now)
  const getMinDate = () => {
    const date = new Date();
    date.setDate(date.getDate() + 10);
    return date.toISOString().split('T')[0];
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      // Basic validation
      const price = parseFloat(formData.price);
      if (price < 30) {
        throw new Error('Price must be at least €30');
      }

      if (!formData.item_name || !formData.merchant_link || !formData.target_date) {
        throw new Error('Please fill in all fields');
      }

      // Create the plan
      await createPlan({
        user_id: 'demo-user-id',
        item_name: formData.item_name,
        price: price,
        merchant_link: formData.merchant_link,
        target_date: formData.target_date
      });

      // Redirect back to dashboard
      router.push('/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <main>
      <div className="mb-6">
        <Link
          href="/dashboard"
          className="flex items-center text-sm text-gray-500 hover:text-gray-700"
        >
          ← Back to Dashboard
        </Link>
      </div>

      <h1 className="mb-8 text-2xl font-bold">Add New Purchase Plan</h1>

      <div className="max-w-md">
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="rounded-md bg-red-50 p-4">
              <p className="text-sm text-red-800">{error}</p>
            </div>
          )}

          <div>
            <label htmlFor="item_name" className="block text-sm font-medium text-gray-700">
              Item Name *
            </label>
            <input
              type="text"
              id="item_name"
              name="item_name"
              value={formData.item_name}
              onChange={handleChange}
              required
              className="mt-1 block w-full rounded-md border-gray-300 px-3 py-2 border focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              placeholder="e.g., MacBook Pro 14-inch"
            />
          </div>

          <div>
            <label htmlFor="price" className="block text-sm font-medium text-gray-700">
              Price (EUR) *
            </label>
            <input
              type="number"
              id="price"
              name="price"
              value={formData.price}
              onChange={handleChange}
              min="30"
              step="0.01"
              required
              className="mt-1 block w-full rounded-md border-gray-300 px-3 py-2 border focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              placeholder="30.00"
            />
            <p className="mt-1 text-xs text-gray-500">Minimum €30 required</p>
          </div>

          <div>
            <label htmlFor="merchant_link" className="block text-sm font-medium text-gray-700">
              Product Link *
            </label>
            <input
              type="url"
              id="merchant_link"
              name="merchant_link"
              value={formData.merchant_link}
              onChange={handleChange}
              required
              className="mt-1 block w-full rounded-md border-gray-300 px-3 py-2 border focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              placeholder="https://example.com/product"
            />
          </div>

          <div>
            <label htmlFor="target_date" className="block text-sm font-medium text-gray-700">
              Target Purchase Date *
            </label>
            <input
              type="date"
              id="target_date"
              name="target_date"
              value={formData.target_date}
              onChange={handleChange}
              min={getMinDate()}
              required
              className="mt-1 block w-full rounded-md border-gray-300 px-3 py-2 border focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
            <p className="mt-1 text-xs text-gray-500">Must be at least 10 days from now</p>
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50"
            >
              {isSubmitting ? 'Creating...' : 'Create Plan'}
            </button>
            <Link
              href="/dashboard"
              className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              Cancel
            </Link>
          </div>
        </form>
      </div>

      <div className="mt-8 rounded-lg bg-blue-50 p-6">
        <h3 className="text-lg font-semibold text-blue-900">How it works:</h3>
        <ul className="mt-2 text-sm text-blue-800 space-y-1">
          <li>• Plan to buy something at least €30</li>
          <li>• Set a target date at least 10 days away</li>
          <li>• When you buy it, mark it complete and upload receipt</li>
          <li>• Get a free T-shirt after 3 validated purchases!</li>
        </ul>
      </div>
    </main>
  );
}
