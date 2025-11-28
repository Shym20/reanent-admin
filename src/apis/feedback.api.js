import { getTokenLocal } from "utils/localStorage.util";
import ApiRoutes from "../configs/endpoints.config";
import HttpClient from "./index.api";
const baseURL = process.env.REACT_APP_API_URL;

class FeedbackApi extends HttpClient {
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

  GetFeedbacksOfStudentConfig = ApiRoutes.Feedback.GetFeedbacksOfStudent;
  GetCourseByIdConfig = ApiRoutes.Properties.GetCourseById;

  getFeedbacksOfStudent = async (reqBody) => {
    return this.instance({
      method: this.GetFeedbacksOfStudentConfig.Method,
      url: this.GetFeedbacksOfStudentConfig.Endpoint(reqBody),
      headers: {},
      data: reqBody,
    });
  };
  addCourse = async (reqBody) => {
    return this.instance({
      method: this.AddCourseConfig.Method,
      url: this.AddCourseConfig.Endpoint,
      headers: {},
      data: reqBody,
    });
  };
}

export default FeedbackApi;
