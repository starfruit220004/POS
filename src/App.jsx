import React from "react";
import Cart from "./components/Cart";
import FoodList from "./components/FoodList";

function App() {
  return (
    <div className="flex flex-col items-center font-poppins bg-gray-100 min-h-screen">
      <header className="bg-black text-white w-full text-left py-4">
        <h2 className="text-2xl font-bold">KUYA VINCE KARINDERYA</h2>
      </header>

      <div className="flex justify-between w-[90%] gap-5 mt-6 flex-col lg:flex-row">
        <FoodList />
        <Cart />
      </div>
    </div>
  );
}
export default App;