import { useQuery } from "@tanstack/react-query";
import { CACHE_KEY_PROPERTY_TYPE } from "../constants";
import propertyTypeServices, {
  PropertyTypeData,
} from "../services/propertyTypeServices";

const usePropertyType = () => {
  return useQuery<PropertyTypeData[], Error>({
    queryKey: CACHE_KEY_PROPERTY_TYPE,
    queryFn: propertyTypeServices.getAll,
    staleTime: 60 * 1000 * 10, // 10min
  });
};

export default usePropertyType;
