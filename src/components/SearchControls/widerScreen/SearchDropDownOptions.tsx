import clsx from "clsx";
import React from "react";

type Props = {
  display: boolean;
  options: string[];
  handleSelect: (value: string) => void;
} & React.HTMLAttributes<HTMLDivElement>;

function SearchDropDownOptions({
  display,
  options,
  handleSelect,
  ...otherProps
}: Props) {
  return (
    <div
      {...otherProps}
      className={clsx(
        otherProps.className,
        "flex flex-col",
        display ? "block" : "hidden",
        "absolute py-2 overflow-hidden rounded-2xl bg-white text-lg",
        "text-gray-600 left-0 top-16 border-1 shadow-lg border-gray-300"
      )}
    >
      {options.map((cat, index) => (
        <button
          key={index}
          onClick={() => handleSelect(cat)}
          className={clsx(
            "text-left w-full hover:bg-primary py-2 px-5",
            "hover:cursor-pointer hover:text-white transition-all",
            "duration-200"
          )}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}

export default SearchDropDownOptions;
