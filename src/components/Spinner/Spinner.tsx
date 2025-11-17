import React from "react";
import { CgSpinner } from "react-icons/cg";

type Props = {
  size?: number;
} & React.HTMLAttributes<HTMLDivElement>;

const Spinner = ({ size = 40, ...otherProps }: Props) => {
  return (
    <div {...otherProps}>
      <CgSpinner className="animate-spin" size={size} />
    </div>
  );
};

export default Spinner;
