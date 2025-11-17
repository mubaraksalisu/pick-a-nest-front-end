import { useRef, useState } from "react";
import ControlButton from "./ControlButton";
import SearchDropDownOptions from "./SearchDropDownOptions";
import useClickOutside from "../../../hooks/usClickOutside";

type Props = {
  handleSelect: (value: string) => void;
} & React.HTMLAttributes<HTMLDivElement>;

function Bedroom({ handleSelect, ...otherProps }: Props) {
  const options = ["1", "2", "3", "4", "5+"];
  const [display, setDisplay] = useState(false);
  const [selectedOption, setSelectedOption] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);

  const triggerHandleSelect = (bedroom: string) => {
    setDisplay(false);
    setSelectedOption(bedroom);
    handleSelect(bedroom);
  };

  useClickOutside(dropdownRef, () => setDisplay(false));

  return (
    <div
      {...otherProps}
      className={`${otherProps.className} relative`}
      ref={dropdownRef}
    >
      <ControlButton
        title={"Bedrooms"}
        label="Bedrooms needed"
        display={display}
        value={selectedOption}
        onClick={() => setDisplay(!display)}
        className="w-40"
      />

      {/* DropDown Container */}
      <SearchDropDownOptions
        display={display}
        options={options}
        handleSelect={triggerHandleSelect}
        className="w-40"
      />
    </div>
  );
}

export default Bedroom;
