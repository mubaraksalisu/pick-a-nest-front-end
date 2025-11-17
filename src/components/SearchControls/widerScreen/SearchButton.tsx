import clsx from "clsx";
import { LuSearch } from "react-icons/lu";

function SearchButton() {
  return (
    <button
      className={clsx(
        "flex items-center gap-1 bg-primary hover:bg-primary-dark",
        "hover:cursor-pointer text-white px-4 py-4 m-0.5 rounded-2xl"
      )}
    >
      <span className="text-white">
        <LuSearch />
      </span>
      Explore
    </button>
  );
}

export default SearchButton;
