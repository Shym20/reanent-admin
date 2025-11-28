import { getTokenLocal } from "utils/localStorage.util";
import ApiRoutes from "../configs/endpoints.config";
import HttpClient from "./index.api";
const baseURL = process.env.REACT_APP_API_URL;

class User extends HttpClient {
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

  AllUserConfig = ApiRoutes.User.AllUsers;
  UserByIdConfig = ApiRoutes.User.UserById;
  UserStatsConfig = ApiRoutes.User.UserStats;
  GetUserReportsConfig = ApiRoutes.User.GetUserReports;
  UpdateUserReportConfig = ApiRoutes.User.UpdateUserReportStatus;
  ToggleBlockUserConfig = ApiRoutes.User.ToggleBlockUser;
  searchPeopleDetailConfig = ApiRoutes.User.SearchPeopleDetail;
  UserLessonConfig = ApiRoutes.User.UserLesson;
  AddStudentCoursesConfig = ApiRoutes.User.AddStudentCourses;
  UpdateStudentCoursesConfig = ApiRoutes.User.UpdateStudentCourses;

  getAllUser = async (data) => {
    return this.instance({
      method: this.AllUserConfig.Method,
      url: this.AllUserConfig.Endpoint,
      headers: {},
      data: data,
    });
  };
  getUserById = async (data) => {
    return this.instance({
      method: this.UserByIdConfig.Method,
      url: this.UserByIdConfig.Endpoint,
      headers: {},
      data: data,
    });
  };

  getUserReports = async () => {
    return this.instance({
      method: this.GetUserReportsConfig.Method,
      url: this.GetUserReportsConfig.Endpoint,
    });
  };

  updateUserReportStatus = async (data) => {
    return this.instance({
      method: this.UpdateUserReportConfig.Method,
      url: this.UpdateUserReportConfig.Endpoint,
      data,
    });
  };

   toggleBlockUser = async ({ userId }) => {
    return this.instance({
      method: this.ToggleBlockUserConfig.Method,
      url: this.ToggleBlockUserConfig.Endpoint(userId),
    });
  };

   searchPeopleDetail = async (userId) => {
    return this.instance({
      method: this.searchPeopleDetailConfig.Method,
      url: `${this.searchPeopleDetailConfig.Endpoint}?userId=${userId}`,
      headers: {},
    });
  };

  getUserLessons = async (data) => {
    return this.instance({
      method: this.UserLessonConfig.Method,
      url: this.UserLessonConfig.Endpoint,
      headers: {},
      data: data,
    });
  };
  getUserStats = async (data) => {
    return this.instance({
      method: this.UserStatsConfig.Method,
      url: this.UserStatsConfig.Endpoint(data),
      headers: {},
      data: data,
    });
  };
  addStudentCourses = async (data) => {
    return this.instance({
      method: this.AddStudentCoursesConfig.Method,
      url: this.AddStudentCoursesConfig.Endpoint(data?.studentId),
      headers: {},
      data: data,
    });
  };
  updateStudentCourses = async (data) => {
    return this.instance({
      method: this.UpdateStudentCoursesConfig.Method,
      url: this.UpdateStudentCoursesConfig.Endpoint(data?.studentId),
      headers: {},
      data: data,
    });
  };
}

export default User;
