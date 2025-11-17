import { LuHouse } from "react-icons/lu";
import Paragraph from "../Paragraph/Paragraph";

interface Props {
  title: string;
  subtitle: string;
}

function AuthHeader({ title, subtitle }: Props) {
  return (
    <div className="flex flex-col items-center mb-3">
      <span className="text-7xl text-primary mb-5">
        <LuHouse />
      </span>
      <h1 className="text-2xl font-bold mb-1">{title}</h1>
      <Paragraph className="text-center">{subtitle}</Paragraph>
    </div>
  );
}

export default AuthHeader;
