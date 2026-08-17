import React from 'react';

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-white p-6">
      
     
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
        
        </h1>
        <p className="text-gray-500 mt-1">
          
        </p>
      </div>

   
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

       
        <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-200 hover:shadow-lg transition">
          <p className="text-sm font-medium text-gray-500">
            
          </p>

          <h3 className="text-3xl font-bold text-gray-800 mt-2">
            
          </h3>

          <p className="text-sm text-green-600 mt-2">
            
          </p>
        </div>

        
        <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-200 hover:shadow-lg transition">
          <p className="text-sm font-medium text-gray-500">
            
          </p>

          <h3 className="text-3xl font-bold text-gray-800 mt-2">
            
          </h3>

          <p className="text-sm text-blue-600 mt-2">
           
          </p>
        </div>

       
        <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-200 hover:shadow-lg transition">
          <p className="text-sm font-medium text-gray-500">
            
          </p>

          <h3 className="text-3xl font-bold text-gray-800 mt-2">
           
          </h3>

          <p className="text-sm text-red-500 mt-2">
            
          </p>
        </div>

      </div>

     
      <div className="mt-8 bg-white rounded-2xl shadow-md border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">
       
        </h2>

        <div className="space-y-4">

          <div className="flex justify-between items-center border-b border-gray-100 pb-3">
            <div>
              <p className="font-medium text-gray-700">
                
              </p>
              <p className="text-sm text-gray-400">
               
              </p>
            </div>

            <span className="font-semibold text-green-600">
              
            </span>
          </div>

          <div className="flex justify-between items-center border-b border-gray-100 pb-3">
            <div>
              <p className="font-medium text-gray-700">
                
              </p>
              <p className="text-sm text-gray-400">
               
              </p>
            </div>

            <span className="font-semibold text-blue-600">
             
            </span>
          </div>

          <div className="flex justify-between items-center">
            <div>
              <p className="font-medium text-gray-700">
                
              </p>
              <p className="text-sm text-gray-400">
                
              </p>
            </div>

            <span className="text-sm text-gray-500">
            
            </span>
          </div>

        </div>
      </div>

    </div>
  );
};

export default Dashboard;