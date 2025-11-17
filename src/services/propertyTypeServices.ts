import apiClient from "./apiClient";

export interface PropertyTypeData {
  _id: string;
  name: string;
  icon: string;
}

class PropertyType {
  endpoint = "/categories";

  getAll = () =>
    apiClient
      .get<PropertyTypeData[]>(this.endpoint)
      .then((response) => response.data);
}

export default new PropertyType();
