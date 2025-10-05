import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, DollarSign, List, Save, X } from 'lucide-react';
import Modal from './src/components/Modal';

const mockPlans = [
  {
    id: '1',
    name: 'Basic',
    cost: 29,
    features: ['5 Projects', '10 GB Storage', 'Basic Support'],
    active: true
  },
  {
    id: '2',
    name: 'Professional',
    cost: 79,
    features: ['Unlimited Projects', '100 GB Storage', 'Priority Support', 'Advanced Analytics'],
    active: true
  },
  {
    id: '3',
    name: 'Enterprise',
    cost: 199,
    features: ['Unlimited Projects', '1 TB Storage', '24/7 Dedicated Support', 'Custom Integrations'],
    active: false
  }
];

export default function SubscriptionPlanManagementPage() {
  const [plans, setPlans] = useState(mockPlans);
  const [isAdding, setIsAdding] = useState(false);
  const [editingPlan, setEditingPlan] = useState<any | null>(null);
  const [newPlan, setNewPlan] = useState({ name: '', cost: '', features: '' });

  useEffect(() => {
    if (editingPlan) {
      setNewPlan({ 
        name: editingPlan.name, 
        cost: editingPlan.cost.toString(), 
        features: editingPlan.features.join(', ') 
      });
    } else {
      setNewPlan({ name: '', cost: '', features: '' });
    }
  }, [editingPlan]);

  const handleSavePlan = () => {
    if (editingPlan) {
      // Update existing plan
      const updatedPlans = plans.map(p => 
        p.id === editingPlan.id 
          ? { ...p, name: newPlan.name, cost: parseInt(newPlan.cost, 10), features: newPlan.features.split(',').map(f => f.trim()) } 
          : p
      );
      setPlans(updatedPlans);
      setEditingPlan(null);
    } else {
      // Add new plan
      const newPlanData = {
        id: (plans.length + 1).toString(),
        name: newPlan.name,
        cost: parseInt(newPlan.cost, 10),
        features: newPlan.features.split(',').map(f => f.trim()),
        active: true
      };
      setPlans([...plans, newPlanData]);
      setIsAdding(false);
    }
    setNewPlan({ name: '', cost: '', features: '' });
  };

  const handleDeletePlan = (id: string) => {
    if (window.confirm('Are you sure you want to delete this plan?')) {
      setPlans(plans.filter(p => p.id !== id));
    }
  };

  const closeModal = () => {
    setIsAdding(false);
    setEditingPlan(null);
  };

  const isModalOpen = isAdding || editingPlan !== null;
  const modalTitle = editingPlan ? 'Edit Plan' : 'Add New Plan';

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Subscription Plans</h1>
          <p className="text-gray-600 mt-1">
            Create, edit, and manage subscription tiers for your clients.
          </p>
        </div>
        <button 
          onClick={() => setIsAdding(true)}
          className="mt-4 sm:mt-0 inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium">
          <Plus className="h-5 w-5 mr-2" />
          Add New Plan
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="space-y-4">
          {plans.map(plan => (
            <div key={plan.id} className="p-4 border rounded-lg flex items-center justify-between hover:shadow-md transition-shadow duration-200">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900">{plan.name}</h3>
                <div className="flex items-center space-x-6 mt-2 text-sm text-gray-600">
                  <div className="flex items-center">
                    <DollarSign className="h-4 w-4 mr-1.5 text-gray-400" />
                    <span>${plan.cost} / month</span>
                  </div>
                  <div className="flex items-center">
                    <List className="h-4 w-4 mr-1.5 text-gray-400" />
                    <span>{plan.features.length} features</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${plan.active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                  {plan.active ? 'Active' : 'Inactive'}
                </span>
                <button onClick={() => setEditingPlan(plan)} className="p-2 text-gray-500 hover:text-blue-600 hover:bg-gray-100 rounded-lg">
                  <Edit className="h-4 w-4" />
                </button>
                <button onClick={() => handleDeletePlan(plan.id)} className="p-2 text-gray-500 hover:text-red-600 hover:bg-gray-100 rounded-lg">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={modalTitle}
        size="md"
      >
        <form onSubmit={(e) => { e.preventDefault(); handleSavePlan(); }} className="space-y-4">
          <div>
            <label htmlFor="plan-name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Plan Name
            </label>
            <input
              id="plan-name"
              type="text"
              value={newPlan.name}
              onChange={(e) => setNewPlan({ ...newPlan, name: e.target.value })}
              className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-gray-900 dark:text-white"
              required
              aria-describedby="plan-name-help"
            />
            <p id="plan-name-help" className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Enter a descriptive name for the subscription plan.
            </p>
          </div>

          <div>
            <label htmlFor="plan-cost" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Cost (USD per month)
            </label>
            <input
              id="plan-cost"
              type="number"
              value={newPlan.cost}
              onChange={(e) => setNewPlan({ ...newPlan, cost: e.target.value })}
              className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-gray-900 dark:text-white"
              min="0"
              step="0.01"
              required
              aria-describedby="plan-cost-help"
            />
            <p id="plan-cost-help" className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Monthly cost in USD (e.g., 29.99).
            </p>
          </div>

          <div>
            <label htmlFor="plan-features" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Features (comma-separated)
            </label>
            <textarea
              id="plan-features"
              value={newPlan.features}
              onChange={(e) => setNewPlan({ ...newPlan, features: e.target.value })}
              className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-gray-900 dark:text-white"
              rows={3}
              placeholder="e.g., 5 Projects, 10 GB Storage, Basic Support"
              required
              aria-describedby="plan-features-help"
            />
            <p id="plan-features-help" className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              List the features included in this plan, separated by commas.
            </p>
          </div>

          <div className="flex justify-end space-x-4 pt-4">
            <button
              type="button"
              onClick={closeModal}
              className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600 font-medium transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 shadow-sm font-medium transition-colors"
            >
              <Save className="h-4 w-4 mr-2" />
              Save Plan
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}