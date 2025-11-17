import { LuHouse } from "react-icons/lu";

function NavLogo() {
  return (
    <div>
      <div className="hidden lg:flex lg:items-center text-primary">
        <span className="text-4xl mr-1">
          <LuHouse />
        </span>
        <h2 className="text-2xl font-bold">Pick a nest</h2>
      </div>
    </div>
  );
}

export default NavLogo;
