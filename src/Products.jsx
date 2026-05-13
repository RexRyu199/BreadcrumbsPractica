import Breadcrumb from "./Breadcrumb";
import { useState } from "react";



export default function Products() {
  const [sizeFilter, setSizeFilter] = useState(null);
  const [colorFilter, setColorFilter] = useState(null);

  const dogsArray = [
  { size: "S", color: "white", image: "/src/assets/small-white-dog.png", name: "Gigi", age: 1 },
  { size: "M", color: "white", image: "/src/assets/medium-white-dog.png", name: "Tom", age: 2 },
  { size: "L", color: "white", image: "/src/assets/big-white-dog.png", name: "Jake", age: 3 },
  { size: "S", color: "black", image: "/src/assets/small-black-dog.png", name: "Hill", age: 1 },
  { size: "M", color: "black", image: "/src/assets/medium-black-dog.png", name: "Jack", age: 2 },
  { size: "L", color: "black", image: "/src/assets/big-black-dog.png", name: "Jones", age: 3 },
  { size: "S", color: "brown", image: "/src/assets/small-brown-dog.png", name: "Herbert", age: 1 },
  { size: "M", color: "brown", image: "/src/assets/medium-brown-dog.png", name: "Coco", age: 2 },
  { size: "L", color: "brown", image: "/src/assets/big-brown-dog.png", name: "Benny", age: 3 },
];


    const filteredDogs = dogsArray.filter((dog) => {
    if (sizeFilter && dog.size !== sizeFilter) return false;

    if (colorFilter && dog.color !== colorFilter) return false;

    return true;
  });


  return (
    <div className="flex flex-col items-center p-2">
      <h1 className="p-4 text-black font-bold">Adopt Page</h1>
      <Breadcrumb sizeFilter={sizeFilter} colorFilter={colorFilter} />
      <main>
        <div className="relative grid grid-cols-5 gap-[100px]">
          {filteredDogs.map((dog) => (
            <div key={dog.name}>
              <div className=" w-[200px] rounded-md overflow-hidden">
                <img className="w-full " src={dog.image} alt="" />
              </div>
              <div className="grid items-center grid-cols-2 gap-2 mt-2">
                <div className="flex items-center gap-2 text-black font-bold">
                  <span>Name:</span>
                  <p className="text-center text-white bg-orange-900 border rounded-[4px] p-1.5 min-w-14.5">
                    {dog.name}
                  </p>
                </div>
                <div className="flex text-black font-bold ml-[45px]">
                  <span>Size:</span>
                  <p className="text-center text-white min-w-7">{dog.size}</p>
                </div>
                <div className="flex gap-2 text-black font-bold">
                  <span>Color:</span>
                  <p className="text-center text-white capitalize min-w-14">
                    {dog.color}
                  </p>
                </div>
                <div className="flex gap-2 text-black font-bold ml-[45px]">
                  <span>Age:</span>
                  <p className="text-center text-white min-w-14">
                    {`${dog.age + " " + "year"}${dog.age > 1 ? "s" : ""}`}
                  </p>
                </div>
              </div>
            </div>
          ))}

          <div className="absolute bottom-0 left-0 p-1 translate-y-[110%]">
            <h2 className="mb-2 text-black font-bold">Filter by</h2>
            <div className="flex items-center mb-4">
              <h3 className="w-12 text-black font-bold">Size:</h3>
              <div className="flex gap-2">
                <button
                  onClick={() => setSizeFilter(null)}
                  className={`p-2 text-center  rounded-md min-w-14 ${
                    // Dynamic background color add
                    sizeFilter === null
                      ? "bg-orange-900 text-white font-bold"
                      : "bg-white text-black font-bold"
                  }`}>
                  All
                </button>
                <button
                  onClick={() => setSizeFilter("S")}
                  className={`p-2 text-center  rounded-md min-w-14 ${
                    // Dynamic background color add
                    sizeFilter === "S"
                      ? "bg-orange-900 text-white font-bold"
                      : "bg-white text-black font-bold"
                  }`}>
                  S
                </button>
                <button
                  onClick={() => setSizeFilter("M")}
                  className={`p-2 text-center  rounded-md min-w-14 ${
                    // Dynamic background color add
                    sizeFilter === "M"
                      ? "bg-orange-900 text-white font-bold"
                      : "bg-white text-black font-bold"
                  }`}>
                  M
                </button>
                <button
                  onClick={() => setSizeFilter("L")}
                  className={`p-2 text-center  rounded-md min-w-14 ${
                    // Dynamic background color add
                    sizeFilter === "L"
                      ? "bg-orange-900 text-white font-bold"
                      : "bg-white text-black font-bold"
                  }`}>
                  L
                </button>
              </div>
            </div>
            <div className="flex items-center">
              <h3 className="w-12 text-black font-bold">Color:</h3>
              <div className="flex gap-2">
                <button
                  onClick={() => setColorFilter(null)}
                  className={`p-2 text-center   rounded-md min-w-14 ${
                    // Dynamic background color add
                    colorFilter === null
                      ? "bg-orange-900 text-white font-bold"
                      : "bg-white text-black font-bold"
                  }`}>
                  All
                </button>
                <button
                  onClick={() => setColorFilter("white")}
                  className={`p-2 text-center   rounded-md min-w-14 ${
                    // Dynamic background color add
                    colorFilter === "white"
                      ? "bg-orange-900 text-white font-bold"
                      : "bg-white text-black font-bold"
                  }`}>
                  White
                </button>
                <button
                  onClick={() => setColorFilter("brown")}
                  className={`p-2 text-center rounded-md   min-w-14 ${
                    // Dynamic background color add
                    colorFilter === "brown"
                      ? "bg-orange-900 text-white font-bold"
                      : " bg-white text-black font-bold"
                  }`}>
                  Brown
                </button>

                <button
                  onClick={() => setColorFilter("black")}
                  className={`p-2 text-center rounded-md    min-w-14 ${
                    // Dynamic background color add
                    colorFilter === "black"
                      ? "bg-orange-900 text-white font-bold"
                      : " bg-white text-black font-bold"
                  }`}>
                  Black
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}