import React, { ReactNode } from "react";

type Props = {
  children: ReactNode;
  link: string;
} & React.AnchorHTMLAttributes<HTMLAnchorElement>;

function Link({ children, link, ...otherProps }: Props) {
  return (
    <a
      href={link}
      {...otherProps}
      className={`${otherProps.className} text-gray-600 hover:text-primary`}
    >
      {children}
    </a>
  );
}

export default Link;
