import React, { useState, useEffect } from 'react';
import { FaRegHeart, FaHeart } from "react-icons/fa"; // Import both empty and filled hearts

const Main = () => {
  const [cars, setCars] = useState([]);
  const [likedItems, setLikedItems] = useState({});

  useEffect(() => {
    fetch("car.json")
      .then((res) => res.json())
      .then((data) => setCars(data))
      .catch((err) => console.error("Error fetching car data:", err));
  }, []);

  const handleLike = (index) => {
    if (!likedItems[index]) {
      setLikedItems((prev) => ({ ...prev, [index]: true }));
    }
  };

  return (
    <div className='bg-gray-100 py-10 flex'>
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
                    <button
                      className={`text-2xl transition-colors ${
                        likedItems[index]
                          ? "text-red-500 cursor-not-allowed"
                          : "text-gray-500 hover:text-red-400"
                      }`}
                      onClick={() => handleLike(index)}
                      disabled={likedItems[index]}
                    >
                      {likedItems[index] ? <FaHeart /> : <FaRegHeart />}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className='mt-10 '>
      <div className="bg-white rounded-2xl w-80 shadow-sm overflow-hidden">
  <div className="px-5 py-4 border-b border-gray-200">
    <h2 className="flex items-center gap-2 text-blue-900 text-[16px] font-semibold">
      <FaRegHeart /> Favorite Items
    </h2>
  </div>

  <div className="flex flex-col items-center justify-center py-8 px-5 text-center text-gray-600">
    <p className="font-semibold text-sm text-black">No favorites yet</p>
    <p className="text-xs mt-1 text-gray-400">
      Click the heart icon on any item<br />to add it to your favorites
    </p>
  </div>

  <div className="border-t border-gray-200 px-5 py-3 flex justify-between items-center text-sm font-semibold">
    <span>Total bids Amount</span>
    <span className="text-black text-[16px] font-bold">$0000</span>
  </div>
</div>

      </div>
    </div>
  );
};

export default Main;
