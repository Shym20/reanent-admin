import { getTokenLocal } from "utils/localStorage.util";
import ApiRoutes from "../configs/endpoints.config";
import HttpClient from "./index.api";
const baseURL = process.env.REACT_APP_API_URL;

class CategoryApi extends HttpClient {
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

  AllCategorysConfig = ApiRoutes.Category.AllCategories;
  CategoryByIdConfig = ApiRoutes.Category.CategoryById;
  EditCategoryConfig = ApiRoutes.Category.EditCategory;
  AddCategoryConfig = ApiRoutes.Category.AddCategory;
  DeleteCategoryConfig = ApiRoutes.Category.DeleteCategory;

  allCategory = async () => {
    return this.instance({
      method: this.AllCategorysConfig.Method,
      url: this.AllCategorysConfig.Endpoint,
      headers: {},
      data: null,
    });
  };
  categoryById = async (data) => {
    return this.instance({
      method: this.CategoryByIdConfig.Method,
      url: this.CategoryByIdConfig.Endpoint(data),
      headers: {},
      data: data,
    });
  };
  addCategory = async (data) => {
    return this.instance({
      method: this.AddCategoryConfig.Method,
      url: this.AddCategoryConfig.Endpoint,
      headers: {},
      data: data,
    });
  };
  editCategory = async (data) => {
    return this.instance({
      method: this.EditCategoryConfig.Method,
      url: this.EditCategoryConfig.Endpoint(data?.categoryId),
      headers: {},
      data: data?.formData,
    });
  };
  deleteCategory = async (data) => {
    // console.log("Body: ", data);
    return this.instance({
      method: this.DeleteCategoryConfig.Method,
      url: this.DeleteCategoryConfig.Endpoint(data?.categoryId),
      headers: {},
      data: data,
    });
  };
}

export default CategoryApi;
