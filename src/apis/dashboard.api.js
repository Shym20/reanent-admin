import { getTokenLocal } from "utils/localStorage.util";
import ApiRoutes from "../configs/endpoints.config";
import HttpClient from "./index.api";
const baseURL = process.env.REACT_APP_API_URL;

class Dashboard extends HttpClient {
  constructor() {
    super(baseURL);
    this._initializeRequestInterceptor();
    this._initializeResponseInterceptor();
  }

   _initializeRequestInterceptor = () => {
      this.instance.interceptors.request.use((config) => {
        config.headers["Authorization"] = `Bearer ${getTokenLocal()}`;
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

  DashboardConfig = ApiRoutes.Dashboard.DashboardData;
  SuperDashboardConfig = ApiRoutes.Dashboard.SuperData;

  getDashboard = async () => {
    return this.instance({
      method: this.DashboardConfig.Method,
      url: this.DashboardConfig.Endpoint,
      headers: {},
      
    });
  };

  getSuperDashboard = async (data) => {
    return this.instance({
      method: this.SuperDashboardConfig.Method,
      url: this.SuperDashboardConfig.Endpoint,
      headers: {},
      data: data,
    });
  };
}

export default Dashboard;
