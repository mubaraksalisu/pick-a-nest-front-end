import { useRef, useState } from "react";
import { LuChevronLeft, LuChevronRight, LuMapPin } from "react-icons/lu";
import clsx from "clsx";
import ControlButton from "./ControlButton";
import useLocation from "../../../hooks/useLocation";
import RetryOnError from "../../RetryOnError/RetryOnError";
import useClickOutside from "../../../hooks/usClickOutside";
import { LocationData } from "../../../services/locationServices";
import Spinner from "../../Spinner/Spinner";
import { LocationHandlerParam } from "./SearchComponent";

type Props = {
  handleSelect: (value: LocationHandlerParam) => void;
};

function Location({ handleSelect }: Props) {
  const [display, setDisplay] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { data: locations, error, isLoading, refetch } = useLocation();
  const [selectedState, setSelectedState] = useState<LocationData | null>();
  const [selectedLocation, setSelectedLocation] = useState("");

  useClickOutside(dropdownRef, () => setDisplay(false));

  const onStateClick = (state: LocationData) => {
    setSelectedState(state);
    if (state.name === "All of Nigeria") {
      setSelectedLocation(state.name);
      handleSelect({ state: "", lga: "" });
      setSelectedState(null);
      setDisplay(false);
    }
  };

  const onLgaSelect = (lga: string) => {
    let handleSelectArgs = { state: "", lga: "" };

    if (selectedState && lga === `All of ${selectedState?.name}`) {
      setSelectedLocation(lga);
      handleSelectArgs = { ...handleSelectArgs, state: selectedState.name };
    }

    if (selectedState && lga !== `All of ${selectedState?.name}`) {
      setSelectedLocation(`${lga}, ${selectedState?.name}`);
      handleSelectArgs = {
        ...handleSelectArgs,
        state: selectedState.name,
        lga,
      };
    }

    handleSelect(handleSelectArgs);
    setDisplay(!display);
    setSelectedState(null);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <ControlButton
        label="Search location"
        title="Location"
        display={display}
        className="w-46"
        value={selectedLocation}
        onClick={() => setDisplay(!display)}
      />

      {/* locations Dropdown */}
      {display && (
        <div
          className={clsx(
            "absolute left-0 top-16 border-1 border-gray-300 rounded-2xl",
            "w-170 bg-white px-3 py-2 shadow-lg max-h-124 overflow-y-auto scrollbar-thin"
          )}
        >
          {!isLoading && !error && selectedState && (
            <button
              className={clsx(
                "flex items-center text-primary my-3 p-3 hover:cursor-pointer",
                "hover:bg-primary hover:text-white rounded-2xl text-lg"
              )}
              onClick={() => setSelectedState(null)}
            >
              <LuChevronLeft />
              Back
            </button>
          )}
          <div className={clsx("flex flex-wrap gap-1.5 justify-center")}>
            {isLoading && <Spinner className="text-primary" size={35} />}
            {error && <RetryOnError handleClick={() => refetch()} />}
            {selectedState
              ? [`All of ${selectedState.name}`]
                  .concat(selectedState.localGovernmentAreas)
                  .map((lga) => (
                    <button
                      onClick={() => onLgaSelect(lga)}
                      className={clsx(
                        "flex justify-between items-center transition-all duration-200",
                        "w-79 text-left p-3 text-gray-600 rounded-2xl",
                        "hover:bg-primary hover:cursor-pointer shadow-sm",
                        "hover:text-white"
                      )}
                      key={lga}
                    >
                      {lga}
                      <LuMapPin />
                    </button>
                  ))
              : locations &&
                [
                  {
                    _id: "1",
                    name: "All of Nigeria",
                    localGovernmentAreas: ["All Nigeria"],
                  },
                ]
                  .concat(locations)
                  .map((location) => (
                    <button
                      onClick={() => onStateClick(location)}
                      className={clsx(
                        "flex justify-between items-center transition-all duration-200",
                        "w-79 text-left p-3 text-gray-600 rounded-2xl",
                        "hover:bg-primary hover:cursor-pointer shadow-sm",
                        "hover:text-white"
                      )}
                      key={location._id}
                    >
                      {location.name}
                      {location.name !== "All of Nigeria" ? (
                        <LuChevronRight />
                      ) : (
                        <LuMapPin />
                      )}
                    </button>
                  ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default Location;
