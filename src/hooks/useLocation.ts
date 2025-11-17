import { useQuery } from "@tanstack/react-query";
import locationServices, { LocationData } from "../services/locationServices";
import { CACHE_KEY_LOCATIONS } from "../constants";

const useLocation = () => {
  return useQuery<LocationData[], Error>({
    queryKey: CACHE_KEY_LOCATIONS,
    queryFn: locationServices.getAll,
    staleTime: 60 * 1000 * 10, // 10min
  });
};

export default useLocation;
