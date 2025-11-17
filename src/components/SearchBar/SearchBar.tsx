import clsx from "clsx";
import React from "react";
import { LuSearch, LuSlidersHorizontal } from "react-icons/lu";

type Props = {
  handleClick: () => void;
} & React.HTMLAttributes<HTMLDivElement>;

function SearchBar({ handleClick, ...otherProps }: Props) {
  return (
    <div
      {...otherProps}
      onClick={handleClick}
      className={clsx(
        otherProps.className,
        "flex pl-3 hover:cursor-pointer items-center justify-between",
        "h-12 shadow-sm hover:shadow-md w-100 rounded-2xl border-1 border-gray-300"
      )}
    >
      <span className="flex items-center gap-1 text-gray-400 ">
        <LuSearch />
        Search with specification
      </span>
      <div className="p-3 text-lg m-0.5 bg-primary text-white rounded-2xl">
        <LuSlidersHorizontal />
      </div>
    </div>
  );
}

export default SearchBar;
