'use client';

import { useState } from 'react';
import { supabase } from '@/app/lib/supabase';

export default function TestDB() {
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const testConnection = async () => {
    setLoading(true);
    try {
      // Test basic connection
      const { data, error } = await supabase
        .from('plans')
        .select('count(*)', { count: 'exact' })
        .limit(1);

      if (error) {
        setResult(`Error: ${error.message}`);
      } else {
        setResult(`Success! Connection works. Plans table exists.`);
      }
    } catch (err) {
      setResult(`Failed: ${err}`);
    } finally {
      setLoading(false);
    }
  };

  const testInsert = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('plans')
        .insert([{
          user_id: 'test-user',
          item_name: 'Test Item',
          price: 50.00,
          merchant_link: 'https://example.com',
          target_date: '2024-12-25'
        }])
        .select()
        .single();

      if (error) {
        setResult(`Insert Error: ${error.message}`);
      } else {
        setResult(`Insert Success! Created plan with ID: ${data.id}`);
      }
    } catch (err) {
      setResult(`Insert Failed: ${err}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Database Connection Test</h1>
      
      <div className="space-y-4">
        <button
          onClick={testConnection}
          disabled={loading}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-500 disabled:opacity-50"
        >
          {loading ? 'Testing...' : 'Test Connection'}
        </button>
        
        <button
          onClick={testInsert}
          disabled={loading}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-500 disabled:opacity-50"
        >
          {loading ? 'Testing...' : 'Test Insert'}
        </button>
        
        <div className="mt-4 p-4 bg-gray-100 rounded">
          <strong>Result:</strong>
          <pre>{result}</pre>
        </div>
      </div>
    </div>
  );
}
