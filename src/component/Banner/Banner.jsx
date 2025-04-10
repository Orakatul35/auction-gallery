import React from 'react';
const Banner = () => {
    return (
        <div>
<div
  className="blackhero min-h-screen"
  style={{
    backgroundImage: "url(https://i.postimg.cc/t406zFCs/Banner-min.jpg)",
    
  }}>
  <div className="blackhero-overlay"></div>
  <div className="blackhero-content text-neutral-content text-center">
    <div className="max-w-md">
      <h1 className="mb-5 text-5xl font-bold">Hello there</h1>
      <p className="mb-5">
        Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem
        quasi. In deleniti eaque aut repudiandae et a id nisi.
      </p>
      <button className="blackbtn blackbtn-primary">Get Started</button>
    </div>
  </div>
</div>
        </div>
    );
};

export default Banner;