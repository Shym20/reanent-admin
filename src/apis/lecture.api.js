import { getTokenLocal } from "utils/localStorage.util";
import ApiRoutes from "../configs/endpoints.config";
import HttpClient from "./index.api";
const baseURL = process.env.REACT_APP_API_URL;

class LectureApi extends HttpClient {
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

  AllLectureConfig = ApiRoutes.Lecture.AllLecture;
  LectureByIdConfig = ApiRoutes.Lecture.LectureById;
  AddLectureConfig = ApiRoutes.Lecture.AddLecture;
  EditLectureConfig = ApiRoutes.Lecture.EditLecture;
  DeleteLectureConfig = ApiRoutes.Lecture.DeleteLecture;

  allLecture = async (data) => {
    return this.instance({
      method: this.AllLectureConfig.Method,
      url: this.AllLectureConfig.Endpoint,
      headers: {},
      data: data,
    });
  };
  lectureById = async (data) => {
    return this.instance({
      method: this.LectureByIdConfig.Method,
      url: this.LectureByIdConfig.Endpoint(data?.lectureId),
      headers: {},
      data: data,
    });
  };
  addLecture = async (data) => {
    return this.instance({
      method: this.AddLectureConfig.Method,
      url: this.AddLectureConfig.Endpoint,
      headers: {},
      data: data,
    });
  };
  editLecture = async (data) => {
    return this.instance({
      method: this.EditLectureConfig.Method,
      url: this.EditLectureConfig.Endpoint(data?.lectureId),
      headers: {},
      data: data,
    });
  };
  deleteLecture = async (data) => {
    return this.instance({
      method: this.DeleteLectureConfig.Method,
      url: this.DeleteLectureConfig.Endpoint(data),
      headers: {},
      data: data,
    });
  };
}

export default LectureApi;
