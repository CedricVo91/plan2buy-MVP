import { supabase, type Plan } from './supabase'

// Fetch user's plans
export async function fetchPlans(userId: string) {
  const { data, error } = await supabase
    .from('plans')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Database Error:', error)
    throw new Error('Failed to fetch plans.')
  }

  return data
}

// Create a new plan
export async function createPlan(plan: {
  user_id: string
  item_name: string
  price: number
  merchant_link: string
  target_date: string
}) {
  const { data, error } = await supabase
    .from('plans')
    .insert([plan])
    .select()
    .single()

  if (error) {
    console.error('Database Error:', error)
    throw new Error('Failed to create plan.')
  }

  return data
}

// Update plan status
export async function updatePlanStatus(planId: string, status: Plan['status']) {
  const { data, error } = await supabase
    .from('plans')
    .update({ status })
    .eq('id', planId)
    .select()
    .single()

  if (error) {
    console.error('Database Error:', error)
    throw new Error('Failed to update plan.')
  }

  return data
}

// Count validated plans for progress
export async function countValidatedPlans(userId: string) {
  const { count, error } = await supabase
    .from('plans')
    .select('*', { count: 'exact', head: true })
    .eq('user_id', userId)
    .in('status', ['completed', 'validated'])


  if (error) {
    console.error('Database Error:', error)
    throw new Error('Failed to count validated plans.')
  }

  return count || 0
}
