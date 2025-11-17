import Paragraph from "../Paragraph/Paragraph";
import Button from "../Button/Button";
import { AiOutlineReload } from "react-icons/ai";

type Props = {
  handleClick: () => void;
};

function RetryOnError({ handleClick }: Props) {
  return (
    <div className="flex flex-col items-center self-center m-3 justify-self-center">
      <Paragraph className="text-center">
        An error happened while fetching the data. Please click the button below
        to retry
      </Paragraph>
      <Button onClick={handleClick} className="px-4">
        <AiOutlineReload size={25} />
      </Button>
    </div>
  );
}

export default RetryOnError;
