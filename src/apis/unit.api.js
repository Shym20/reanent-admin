import { getTokenLocal } from "utils/localStorage.util";
import ApiRoutes from "../configs/endpoints.config";
import HttpClient from "./index.api";
const baseURL = process.env.REACT_APP_API_URL;

class UnitApi extends HttpClient {
  constructor() {
    super(baseURL);
    this._initializeRequestInterceptor();
    this._initializeResponseInterceptor();
  }

  _initializeRequestInterceptor = () => {
    this.instance.interceptors.request.use((config) => {
      config.headers["Authorization"] = `Bearer ${getTokenLocal()}`;
      config.headers["ngrok-skip-browser-warning"] = "true";
      return config;
    });
  };

  _initializeResponseInterceptor = () => {
    this.instance.interceptors.response.use(
      (response) => {
        return response;
      },
      (response) => {
        return Promise.resolve(response);
      }
    );
  };

  AllUnitConfig = ApiRoutes.Unit.AllUnit;
  UnitByIdConfig = ApiRoutes.Unit.UnitById;
  AddUnitConfig = ApiRoutes.Unit.AddUnit;
  EditUnitConfig = ApiRoutes.Unit.EditUnit;
  DeleteUnitConfig = ApiRoutes.Unit.DeleteUnit;

  allUnit = async (data) => {
    return this.instance({
      method: this.AllUnitConfig.Method,
      url: this.AllUnitConfig.Endpoint,
      headers: {},
      data: data,
    });
  };
  unitById = async (data) => {
    return this.instance({
      method: this.UnitByIdConfig.Method,
      url: this.UnitByIdConfig.Endpoint(data?.unitId),
      headers: {},
      data: data,
    });
  };
  addUnit = async (data) => {
    return this.instance({
      method: this.AddUnitConfig.Method,
      url: this.AddUnitConfig.Endpoint,
      headers: {},
      data: data,
    });
  };
  editUnit = async (data) => {
    return this.instance({
      method: this.EditUnitConfig.Method,
      url: this.EditUnitConfig.Endpoint(data?.unitId),
      headers: {},
      data: data,
    });
  };
  deleteUnit = async (data) => {
    return this.instance({
      method: this.DeleteUnitConfig.Method,
      url: this.DeleteUnitConfig.Endpoint(data?.unitId),
      headers: {},
      data: data,
    });
  };
}

export default UnitApi;
