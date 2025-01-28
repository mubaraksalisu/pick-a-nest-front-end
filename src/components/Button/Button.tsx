import { ReactNode } from "react";

type Props = {
  ButtonIcon?: ReactNode;
  children: ReactNode;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

function Button({ ButtonIcon, children, ...otherProps }: Props) {
  return (
    <div className="relative flex items-center my-5">
      <span className="absolute text-gray-50 text-xl left-40">
        {ButtonIcon && ButtonIcon}
      </span>
      <button
        {...otherProps}
        className={`${otherProps.className} ${
          ButtonIcon && "pl-15"
        } w-full bg-blue-500 text-gray-50 p-3.5 border-none rounded-md hover:bg-blue-600 hover:cursor-pointer`}
      >
        {children}
      </button>
    </div>
  );
}

export default Button;
