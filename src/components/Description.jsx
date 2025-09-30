import React from 'react';

const Description = ({ isActive, onShow }) => {
  return (
    <div className="w-3/4 md:w-1/2 bg-white text-black rounded-lg shadow-lg p-4 mb-4">
      <h3 className="text-lg font-semibold mb-2">Description</h3>
      {isActive ? (
        <p>
         Ahmedabad, also known as Amdavad, is the largest city in the Indian state of Gujarat. In 2017, it was recognized as India’s first UNESCO World Heritage City. The city is located on the banks of the Sabarmati River, which divides it into two parts. On the eastern side is the historic walled city, with narrow streets, old buildings, traditional markets, and many cultural landmarks. On the western side is the modern part of the city, with wide roads, tall buildings, shopping centers, and industrial areas. Ahmedabad has a rich history that dates back to 1411 when it was founded by Sultan Ahmed Shah. The city played an important role during India’s independence movement and has been home to many social and cultural developments. It is also famous for its festivals, traditional crafts, delicious food, and lively atmosphere, making it a city where the old and new exist together.
        </p>
      ) : (
        <button
          onClick={onShow}
          className="px-3 py-1 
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

export default Description;
