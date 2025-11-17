import React, { ReactNode } from "react";

type Props = {
  children: ReactNode;
} & React.HTMLAttributes<HTMLParagraphElement>;

function Paragraph({ children, ...otherProps }: Props) {
  return (
    <p {...otherProps} className={`${otherProps.className} text-gray-700`}>
      {children}
    </p>
  );
}

export default Paragraph;
