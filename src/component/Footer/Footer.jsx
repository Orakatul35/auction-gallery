import React from "react";

const Footer = () => {
  return (
    <div>
      <footer className="footer footer-horizontal footer-center bg-base-200 text-base-content rounded p-4">
        <h1 className="flex gap-0">
            <span className="text-3xl font-semibold text-[#003EA4]">
              Auction
            </span>
            <span className="text-3xl font-bold text-[#FFD337]">Gallery</span>
          </h1>
          <ul className="flex gap-8 text-xl font-semibold text-gray-800">
            <li>Bid.</li>
            <li>Win.</li>
            <li>Own.</li>
          </ul>
        <nav className="grid grid-flow-col gap-10 text-lg">
          <a className="link link-hover">Home</a>
          <a className="link link-hover">Auctions</a>
          <a className="link link-hover">Categories</a>
          <a className="link link-hover">How to Work</a>
        </nav>
        <aside>
          <p>
            © {new Date().getFullYear()} AuctionsHub. All right reserved.
          </p>
        </aside>
      </footer>
    </div>
  );
};

export default Footer;