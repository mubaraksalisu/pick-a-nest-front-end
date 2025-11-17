import React from "react";
import IconRender from "../../IconRender/IconRender";
import clsx from "clsx";

type Props = {
  display: boolean;
  title: string;
  value?: string;
  label: string;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

function ControlButton({ display, value, label, title, ...otherProps }: Props) {
  return (
    <button
      {...otherProps}
      className={clsx(
        otherProps.className,
        "flex flex-col text-left",
        display && "bg-gray-100",
        "hover:cursor-pointer rounded-2xl py-2 px-4 hover:bg-gray-100"
      )}
    >
      <span className="flex items-center justify-between text-sm font-bold text-gray-600">
        {title}
        {display ? (
          <IconRender iconName="LuChevronUp" />
        ) : (
          <IconRender iconName="LuChevronDown" />
        )}
      </span>
      <span className="text-gray-400 text-sm">{value ? value : label}</span>
    </button>
  );
}

export default ControlButton;
