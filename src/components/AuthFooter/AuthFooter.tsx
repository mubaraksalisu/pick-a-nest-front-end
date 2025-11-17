import React from "react";
import Paragraph from "../Paragraph/Paragraph";
import Link from "../Link/Link";

type Props = {
  link: string;
  anchorText: string;
  paragraphText: string;
} & React.AnchorHTMLAttributes<HTMLAnchorElement>;

function AuthFooter({ link, anchorText, paragraphText, ...otherProps }: Props) {
  return (
    <Paragraph>
      {paragraphText}{" "}
      <Link link={link} {...otherProps} className={`${otherProps.className}`}>
        {anchorText}
      </Link>
    </Paragraph>
  );
}

export default AuthFooter;
