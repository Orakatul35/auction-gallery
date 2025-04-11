import React from 'react';

const Banner = () => {
  return (
    <div
      className="relative min-h-screen bg-cover bg-center"
      style={{
        backgroundImage: "url(https://i.postimg.cc/t406zFCs/Banner-min.jpg)",
        
      }}
    >
   
<div className="absolute inset-0 bg-gradient-to-r from-black via-black/30 to-transparent z-0"></div>
      <div className="relative z-10 flex items-start h-full pl-12 pt-32 text-white">
        <div className="max-w-md text-left">
          <h1 className="mb-5 text-5xl font-bold leading-tight">
            Bid on Unique Items from  Around the World
          </h1>
          <p className="mb-5 text-lg">
            Discover rare collectibles, luxury goods, and vintage treasures
            in our curated auctions
          </p>
          <button className="btn rounded-full px-6 text-black text-xl bg-white bg-opacity-10 hover:bg-opacity-20 border-white border">
            Explore Auctions
          </button>
        </div>
      </div>
    </div>
  );
};

export default Banner;
