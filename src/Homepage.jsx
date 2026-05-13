import { Outlet } from "react-router-dom";

export default function Products() {
  return (
    <div className="flex flex-col items-center">
      <h1 className=" text-5xl text-black mt-5">Home page</h1>
      <Outlet />
    </div>
  );
}
