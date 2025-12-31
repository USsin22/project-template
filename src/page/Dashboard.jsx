import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addItem, removeItem } from '../store/templateSlice';
import Layout from '../components/Layout';
import Card from '../components/Card';
import Placeholder from '../components/Placeholder';

const Dashboard = () => {
  const dispatch = useDispatch();
  const { items } = useSelector((state) => state.template);

  const handleAddItem = () => {
    const newItem = {
      id: Date.now(),
      name: `New Item ${items.length + 1}`,
      createdAt: new Date().toLocaleTimeString(),
    };
    dispatch(addItem(newItem));
  };

  return (
    <Layout>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        {/* Summary Widgets */}
        <Card title="Total Employees">
             <div className="text-3xl font-bold text-blue-600">124</div>
        </Card>
        <Card title="Active Projects">
             <div className="text-3xl font-bold text-green-600">8</div>
        </Card>
         <Card title="Pending Requests">
             <div className="text-3xl font-bold text-orange-600">12</div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
         {/* Redux Interaction Demo */}
        <Card 
          title="Redux State Management" 
          footer={
            <button 
                onClick={handleAddItem}
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
            >
                Add Test Item
            </button>
          }
        >
          <div className="space-y-2 max-h-60 overflow-y-auto">
            {items.length === 0 ? (
                <p className="text-gray-400 italic">No items in store. Click add to test.</p>
            ) : (
                items.map((item) => (
                    <div key={item.id} className="flex justify-between items-center bg-gray-50 p-2 rounded">
                        <span>{item.name} <span className="text-xs text-gray-400">({item.createdAt})</span></span>
                        <button 
                            onClick={() => dispatch(removeItem(item.id))}
                            className="text-red-500 hover:text-red-700 text-sm"
                        >
                            Remove
                        </button>
                    </div>
                ))
            )}
          </div>
        </Card>

        {/* Wireframe Area */}
        <Card title="Performance Graph (Wireframe)">
             <Placeholder height="200px" text="Graph Visualization Placeholder" />
        </Card>
      </div>
    </Layout>
  );
};

export default Dashboard;
