import React from "react";
import { ReactNode } from "react";

type Props = {
  LeftIcon?: ReactNode;
} & React.InputHTMLAttributes<HTMLInputElement>;

function TextIput({ LeftIcon, ...otherProps }: Props) {
  return (
    <div className="relative flex items-center my-5">
      <input
        {...otherProps}
        className={`${
          otherProps.className
        } transition duration-150 text-gray-600 w-full ${
          LeftIcon ? "pl-10 " : "px-5"
        } peer py-3 border-2 border-gray-300 rounded-md focus:outline-none focus:shadow-lg focus:border-blue-500`}
      />
      <span className="absolute left-3 text-xl text-gray-400 peer-focus:text-blue-500">
        {LeftIcon && LeftIcon}
      </span>
    </div>
  );
}

export default TextIput;
