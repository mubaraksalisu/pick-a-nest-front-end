import Link from "../Link/Link";
import ProfileComponent from "../ProfileComponent/ProfileComponent";
import SearchBar from "../SearchBar/SearchBar";
import WiderSreenSearchBar from "../SearchControls/widerScreen/SearchComponent";
import NavLogo from "../Logo/NavLogo";
import { useEffect, useRef, useState } from "react";
import useClickOutside from "../../hooks/usClickOutside";
import clsx from "clsx";

interface Props {
  displayMobileSearch: () => void;
}

function Header({ displayMobileSearch }: Props) {
  const [showSearchBar, setShowSearchBar] = useState(false);
  const [overFlowVisible, setOverFlowVisible] = useState(false);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const searchRef = useRef<HTMLDivElement>(null);

  useClickOutside(searchRef, () => {
    setShowSearchBar(false);
    setOverFlowVisible(false);
  });

  const handleResize = () => {
    setWindowWidth(window.innerWidth);
  };

  const handleDesktopSearchBarClick = () => {
    setTimeout(() => {
      setOverFlowVisible(true);
    }, 500);
    setShowSearchBar(!showSearchBar);
  };

  const handleSearchBarClick = () => {
    if (windowWidth <= 768) {
      // Mobile screen size (typically under 768px)
      displayMobileSearch();
    } else {
      handleDesktopSearchBarClick();
    }
  };

  useEffect(() => {
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div
      className={clsx(
        "flex flex-col",
        showSearchBar && "max-h-110",
        "max-h-18 transition-height gap-10 lg:shadow",
        overFlowVisible ? "overflow-visible" : "overflow-hidden"
      )}
    >
      <div
        className={clsx(
          "flex items-center justify-center lg:justify-between",
          "justify-self-start px-5 lg:px-10 py-3"
        )}
      >
        <NavLogo />

        <SearchBar
          handleClick={handleSearchBarClick}
          className={clsx(
            "transition-all transform duration-500",
            !showSearchBar
              ? "scale-100 opacity-100"
              : "scale-40 opacity-0 -mt-22"
          )}
        />

        <div className="lg:flex lg:items-center hidden ">
          <Link
            link="/listingPage"
            className={clsx(
              "text-md mr-5 hover:border-primary text-gray-800 rounded-2xl"
            )}
          >
            List your property
          </Link>
          <ProfileComponent
            overFlow={(visibility) => setOverFlowVisible(visibility)}
          />
        </div>
      </div>

      <div
        ref={searchRef}
        className={clsx(
          "transition-all transform duration-500",
          showSearchBar
            ? "scale-100 opacity-100 -mt-22"
            : "scale-60 opacity-0 ",
          "mb-8 self-center"
        )}
      >
        <WiderSreenSearchBar />
      </div>
    </div>
  );
}

export default Header;
