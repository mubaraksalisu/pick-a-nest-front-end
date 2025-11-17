import { useRef, useState } from "react";
import { LuAlignJustify, LuUserRound } from "react-icons/lu";
import Link from "../Link/Link";
import useClickOutside from "../../hooks/usClickOutside";

interface Props {
  overFlow: (value: boolean) => void;
}

function ProfileComponent({ overFlow }: Props) {
  const [displayDropdown, setDisplayDropdown] = useState(false);
  const dropDownRef = useRef<HTMLDivElement>(null);

  useClickOutside(dropDownRef, () => setDisplayDropdown(false));

  const handleDropDownDisplay = () => {
    setDisplayDropdown(!displayDropdown);
    overFlow(true);
  };

  return (
    <div className="relative" ref={dropDownRef}>
      <button
        onClick={handleDropDownDisplay}
        className="flex items-center text-3xl gap-2 text-gray-300 hover:cursor-pointer hover:shadow-md border-1 p-2 rounded-2xl"
      >
        <span className="text-gray-600">
          <LuUserRound />
        </span>
        <span className="text-xl text-gray-600">
          <LuAlignJustify />
        </span>
      </button>
      <div
        className={`flex flex-col gap-3 w-50 absolute shadow-xl ${
          displayDropdown ? "block" : "hidden"
        } border-1 border-gray-300 rounded-2xl right-0 top-13 bg-white p-3`}
      >
        <Link link="#">Login</Link>
        <Link link="#">Create Account</Link>
        <div className="my-1.5 -mx-3 h-px bg-gray-300"></div>
        <Link link="#">Account Settings</Link>
        <Link link="#">List your property</Link>
        <Link link="#">Help Center</Link>
        <div className="my-1.5 -mx-3 h-px bg-gray-300"></div>
        <Link link="#">Logout</Link>
      </div>
    </div>
  );
}

export default ProfileComponent;
