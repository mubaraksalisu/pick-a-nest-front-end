import React, { ReactNode } from "react";
import { FieldValues, UseFormRegister } from "react-hook-form";

type Props = {
  LeftIcon?: ReactNode;
  errors: FieldValues;
  fieldName: string;
  register: UseFormRegister<any>;
} & React.InputHTMLAttributes<HTMLInputElement>;

function TextIput({
  LeftIcon,
  fieldName,
  register,
  errors,
  ...otherProps
}: Props) {
  return (
    <>
      <div className="relative flex items-center mt-5">
        <input
          {...otherProps}
          {...register(fieldName)}
          className={`${
            otherProps.className
          } transition duration-200 text-gray-600 w-full ${
            LeftIcon ? "pl-10 " : "px-5"
          } peer py-3 border-1 focus:border-2 border-gray-300 rounded-2xl focus:outline-none focus:shadow-lg focus:border-primary`}
        />
        <span className="absolute left-3 text-xl text-gray-400 peer-focus:text-primary">
          {LeftIcon && LeftIcon}
        </span>
      </div>
      {errors[fieldName] && (
        <p className="text-red-500 text-sm ml-2">
          {errors[fieldName]?.message}
        </p>
      )}
    </>
  );
}

export default TextIput;
