import React, { useState } from 'react';
import './App.css';
import About from './components/About';
import Description from './components/Description';

// first as we know app.jsx is main so everything we take inside this, to centralized, now initially the active index state is 0, it is state var, as it's value will change, now if it is 0 it render about, else for 1 it render the description page, we pass the isActive and onShow, as the prop to the abt, and desc component, and inside both component, recieve the props, as we know in the app.jsx isActive checks if it is 0 or 1, so here inside components we say, if check if isActive T or F, if T show the para abt that, else show the btn.


function App() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="flex flex-col items-center justify-center gap-6 min-h-screen bg-[#bd5959] text-white">
      <h2 className="text-2xl font-bold">The City Ahmedabad</h2>

      <About isActive={activeIndex === 0} onShow={() => setActiveIndex(0)} />
      <Description isActive={activeIndex === 1} onShow={() => setActiveIndex(1)} />
    </div>
  );
}

export default App;
