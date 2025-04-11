import React, { useState, useEffect } from 'react';
import { FaRegHeart, FaHeart } from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

const Main = () => {
  const [cars, setCars] = useState([]);
  const [likedItems, setLikedItems] = useState({});
  const [showCard, setShowCard] = useState(false);

  useEffect(() => {
    fetch("car.json")
      .then((res) => res.json())
      .then((data) => setCars(data))
      .catch((err) => console.error("Error fetching car data:", err));
  }, []);

  const handleLike = (index) => {
    if (!likedItems[index]) {
      setLikedItems((prev) => ({ ...prev, [index]: true }));
      setShowCard(true);
      toast.success("Added to favorites!");
    }
  };

  const handleRemove = (index) => {
    const updated = { ...likedItems };
    delete updated[index];
    setLikedItems(updated);
    toast.info("Removed from favorites");
    if (Object.keys(updated).length === 0) setShowCard(false);
  };

  const totalBidAmount = Object.keys(likedItems)
    .reduce((total, index) => total + Number(cars[index]?.currentBidPrice || 0), 0);

  return (
    <div>
      <div className='bg-gray-300 px-12 pt-10 text-gray-700'>
      <h1 className='text-4xl font-semibold'>Active Auctions</h1>
      <p className='text-lg'>Discover and bid on extraordinary items</p>
      </div>
      <div className='bg-gray-300 py-7 flex'>
      {/* Left side - Car Table */}
      <div className="p-4 w-7/12 bg-white rounded-3xl mx-10 mt-10 ">
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded-lg shadow-md">
            <thead className="bg-white text-gray-700 text-left text-sm border-b-[1px] border-gray-300">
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
                  <td className="px-6 py-4 font-medium">${car.currentBidPrice}</td>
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

      {/* Right side - Favorites Card */}
      <div className='mt-10'>
        <div className="bg-white rounded-2xl w-96 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-200">
            <h2 className="flex justify-center items-center gap-2 text-blue-900 text-[16px] font-semibold">
              <FaRegHeart /> Favorite Items
            </h2>
          </div>

          {showCard && Object.keys(likedItems).length > 0 ? (
            <div className="max-h-auto overflow-y-auto">
              {Object.keys(likedItems).map((index) => (
                <div key={index} className="flex items-center gap-4 px-5 py-3 border-b text-sm">
                  <img
                    src={cars[index].image}
                    alt={cars[index].name}
                    className="h-14 w-14 object-cover rounded-md"
                  />
                  <div className="flex flex-col flex-grow">
                    <span className="font-semibold text-gray-800">{cars[index]?.name}</span>
                    <span className="text-gray-600 text-sm font-bold">${cars[index]?.currentBidPrice}</span>
                    <span className="text-gray-600 text-sm font-bold">Bids: {cars[index]?.bidsCount}</span>
                  </div>
                  <button
                    className="text-red-500 hover:text-red-700 text-lg"
                    onClick={() => handleRemove(index)}
                  >
                    ❌
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-8 px-5 text-center text-gray-600">
              <p className="font-semibold text-sm text-black">No favorites yet</p>
              <p className="text-xs mt-1 text-gray-400">
                Click the heart icon on any item<br />to add it to your favorites
              </p>
            </div>
          )}

          <div className="border-t border-gray-200 px-5 py-3 flex justify-between items-center text-sm font-semibold">
            <span>Total bids Amount</span>
            <span className="text-black text-[16px] font-bold">
              ${totalBidAmount.toFixed(2)}
            </span>
          </div>
        </div>
      </div>

      <ToastContainer position="top-right" autoClose={2000} />
    </div>
    </div>
  );
};

export default Main;
