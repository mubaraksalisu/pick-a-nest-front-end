import { useRef, useState } from "react";
import ControlButton from "./ControlButton";
import useClickOutside from "../../../hooks/usClickOutside";
import usePropertyType from "../../../hooks/usePropertyType";
import clsx from "clsx";
import { PropertyTypeData } from "../../../services/propertyTypeServices";
import Spinner from "../../Spinner/Spinner";
import RetryOnError from "../../RetryOnError/RetryOnError";

type Props = {
  handleSelect: (value: PropertyTypeData) => void;
};

function PropertyType({ handleSelect }: Props) {
  const [display, setDisplay] = useState(false);
  const [selectedOption, setSelectedOption] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { data: propertyTypes, error, isLoading, refetch } = usePropertyType();

  useClickOutside(dropdownRef, () => setDisplay(false));

  const onPropertyTypeSelect = (propertyType: PropertyTypeData) => {
    setSelectedOption(propertyType.name);
    handleSelect(propertyType);
    setDisplay(!display);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <ControlButton
        onClick={() => setDisplay(!display)}
        label="Property filter"
        title="Property Type"
        display={display}
        value={selectedOption}
        className="w-40"
      />

      {/* DropDown Container */}
      {display && (
        <div
          className={clsx(
            "absolute bg-white right-0, top-16 py-2 overflow-y-auto rounded-2xl shadow-lg",
            "border-1 border-gray-300 max-h-124 text-left text-gray-600 scrollbar-thin",
            "w-70"
          )}
        >
          {isLoading && (
            <Spinner
              className="text-primary self-center justify-self-center"
              size={35}
            />
          )}
          {error && <RetryOnError handleClick={() => refetch()} />}
          {propertyTypes?.map((propertyType) => (
            <button
              onClick={() => onPropertyTypeSelect(propertyType)}
              key={propertyType._id}
              className={clsx(
                "text-left w-full hover:bg-primary py-2 px-5",
                "hover:cursor-pointer hover:text-white transition-all duration-200"
              )}
            >
              {propertyType.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default PropertyType;
