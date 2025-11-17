import React from "react";
import clsx from "clsx";

type Props = {
  handleSelect: (value: string) => void;
  selected: string;
} & React.HTMLAttributes<HTMLDivElement>;

function Category({ handleSelect, selected, ...otherProps }: Props) {
  const options = ["rent", "buy"];

  return (
    <div {...otherProps} className={clsx(otherProps.className)}>
      {options.map((cat, index) => (
        <button
          key={index}
          className={clsx(
            "mb-5 mx-5 mt-1 capitalize transition-all duration-200",
            selected === cat
              ? "border-b-3 border-b-primary text-primary font-bold"
              : "hover:text-gray-600",
            "rounded-t-2xl hover:cursor-pointer text-gray-400"
          )}
          onClick={() => handleSelect(cat)}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}

export default Category;
