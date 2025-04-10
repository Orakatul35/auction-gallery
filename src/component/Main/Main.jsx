import React, { useState, useEffect } from 'react';

const Main = () => {
  const [cars, setCars] = useState([]);

  useEffect(() => {
    fetch("car.json")
      .then((res) => res.json())
      .then((data) => setCars(data))
      .catch((err) => console.error("Error fetching car data:", err));
  }, []);

  return (
    <div className='bg-gray-100 py-10'>
    <div className="p-4 w-7/12 bg-white rounded-3xl mx-10 mt-10 ">
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded-lg shadow-md">
          <thead className="bg-white text-gray-700 text-left text-sm  border-b-[1px] border-gray-300">
            <tr>
              <th className="px-6 py-4 font-semibold">Items</th>
              <th className="px-6 py-4 font-semibold">Current Bid</th>
              <th className="px-6 py-4 font-semibold">Time Left</th>
              <th className="px-6 py-4 font-semibold">Bid Now</th>
            </tr>
          </thead>
          <tbody className="text-sm text-gray-800 divide-y divide-gray-200">
            {cars.map((car, index) => (
              <tr key={index} className="hover:bg-gray-50">
                <td className="flex items-center gap-2 px-6 py-4">
                  <img
                    src={car.image}
                    alt={car.name}
                    className="h-12 w-12 object-cover rounded-md"
                  />
                  <span className="font-medium">{car.name}</span>
                </td>
                <td className="px-6 py-4">{car.currentBidPrice}</td>
                <td className="px-6 py-4 text-blue-600 font-medium">{car.timeLeft}</td>
                <td className="px-6 py-4">
                  <button className="text-blue-600 hover:underline font-medium text-sm">
                    Bid Now
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
    </div>
  );
};

export default Main;
