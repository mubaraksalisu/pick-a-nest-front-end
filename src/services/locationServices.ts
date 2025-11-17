import apiClient from "./apiClient";

export interface LocationData {
  _id: string;
  name: string;
  localGovernmentAreas: string[];
}

class Location {
  endPoint = "/states";

  getAll = () =>
    apiClient
      .get<LocationData[]>(this.endPoint)
      .then((response) => response.data);
}

export default new Location();
