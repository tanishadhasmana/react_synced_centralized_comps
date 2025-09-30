import React from "react";

const About = ({ isActive, onShow }) => {
  return (
    <div className="w-3/4 md:w-1/2 bg-white text-black rounded-lg shadow-lg p-4 mb-4">
      <h3 className="text-lg font-semibold mb-2">About</h3>
      {isActive ? (
        <p>
          Ahmedabad, in western India, is the largest city in the state of
          Gujarat. The Sabarmati River runs through its center. On the western
          bank is the Gandhi Ashram at Sabarmati, which displays the spiritual
          leader’s living quarters and artifacts.
        </p>
      ) : (
        <button
          onClick={onShow}
          className=" px-3 py-1 
          border-2 border-black 
          rounded 
          cursor-pointer 
          hover:text-white 
          transition-colors duration-200"
        >
          Show
        </button>
      )}
    </div>
  );
};

export default About;
