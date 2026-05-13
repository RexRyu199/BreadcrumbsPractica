import { Outlet } from "react-router-dom";

export default function SingleProduct() {
  return (
    <div className="bg-white p-1 w-48 h-48 flex flex-col items-center text-black">
      <h1 className=" text-2xl text-black mt-20">
          Single Product
        </h1>
      <Outlet />
    </div>
  );
}