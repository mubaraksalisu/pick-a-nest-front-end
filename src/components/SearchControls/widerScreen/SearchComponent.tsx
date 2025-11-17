import React, { useEffect, useState } from "react";
import Bedroom from "./Bedroom";
import Category from "./Category";
import Location from "./Location";
import PropertyType from "./PropertyType";
import SearchButton from "./SearchButton";
import clsx from "clsx";
import { PropertyTypeData } from "../../../services/propertyTypeServices";
import { omit } from "lodash";

export interface LocationHandlerParam {
  state: string;
  lga: string;
}

type Filter = {
  bedroom: number;
  transactionType: string;
  categoryId: string;
  state?: string;
  city?: string;
};

function WiderSreenSearchBar({
  ...otherProps
}: React.HTMLAttributes<HTMLDivElement>) {
  const [filter, setFilter] = useState<Filter>({
    bedroom: 0,
    transactionType: "rent",
    categoryId: "",
    state: "",
    city: "",
  });

  const categoryHandler = (cat: string) => {
    const selectedCategory = cat;
    setFilter({
      ...filter,
      transactionType: selectedCategory,
    });
  };

  const bedroomHandler = (bedroomCount: string) => {
    const selectedBedroomCount =
      bedroomCount === "5+" ? 5 : parseInt(bedroomCount);
    setFilter({ ...filter, bedroom: selectedBedroomCount });
  };

  const propertyTypeHandler = (propertyType: PropertyTypeData) => {
    setFilter({ ...filter, categoryId: propertyType._id });
  };

  const locationHandler = (location: LocationHandlerParam) => {
    if (!location.state && !location.lga) {
      setFilter((prevState) => omit(prevState, "state"));
      setFilter((prevState) => omit(prevState, "city"));
    }

    if (location.state && !location.lga) {
      setFilter({ ...filter, state: location.state });
      setFilter((prevState) => omit(prevState, "city"));
    }

    if (location.state && location.lga) {
      setFilter({ ...filter, state: location.state, city: location.lga });
    }
  };

  useEffect(() => {
    console.log(filter);
  }, [filter]);

  return (
    <div className="flex flex-col items-center">
      <Category
        handleSelect={categoryHandler}
        selected={filter.transactionType}
      />
      <div
        {...otherProps}
        className={clsx(
          otherProps.className,
          "flex items-center gap-3 w-170 border-1",
          "border-gray-300 shadow-md rounded-2xl"
        )}
      >
        <Location handleSelect={locationHandler} />
        <div className="h-10 w-px bg-gray-300"></div>
        <Bedroom handleSelect={bedroomHandler} />
        <div className="h-10 w-px bg-gray-300"></div>
        <PropertyType handleSelect={propertyTypeHandler} />
        <SearchButton />
      </div>
    </div>
  );
}

export default WiderSreenSearchBar;
