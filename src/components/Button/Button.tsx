import { ReactNode } from "react";

type Props = {
  ButtonIcon?: ReactNode;
  children: ReactNode;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

function Button({ ButtonIcon, children, ...otherProps }: Props) {
  return (
    <button
      {...otherProps}
      className={`${otherProps.className} flex items-center justify-center gap-2 my-5 bg-primary text-gray-50 p-3.5 border-none rounded-2xl hover:bg-primary-dark hover:cursor-pointer hover:shadow-lg`}
    >
      {ButtonIcon && <span className="text-gray-50 text-xl">{ButtonIcon}</span>}
      {children}
    </button>
  );
}

export default Button;
