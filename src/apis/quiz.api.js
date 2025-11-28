import { getTokenLocal } from "utils/localStorage.util";
import ApiRoutes from "../configs/endpoints.config";
import HttpClient from "./index.api";
const baseURL = process.env.REACT_APP_API_URL;

class QuizApi extends HttpClient {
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

  AllQuizConfig = ApiRoutes.Quiz.AllQuiz;
  QuizByIdConfig = ApiRoutes.Quiz.QuizById;
  AddQuizConfig = ApiRoutes.Quiz.AddQuiz;
  EditQuizConfig = ApiRoutes.Quiz.EditQuiz;
  DeleteQuizConfig = ApiRoutes.Quiz.DeleteQuiz;

  allQuiz = async (data) => {
    return this.instance({
      method: this.AllQuizConfig.Method,
      url: this.AllQuizConfig.Endpoint,
      headers: {},
      data: data,
    });
  };
  quizById = async (data) => {
    return this.instance({
      method: this.QuizByIdConfig.Method,
      url: this.QuizByIdConfig.Endpoint,
      headers: {},
      data: data,
    });
  };
  addQuiz = async (data) => {
    console.log("Body: ", data);
    return this.instance({
      method: this.AddQuizConfig.Method,
      url: this.AddQuizConfig.Endpoint,
      headers: {},
      data: data,
    });
  };
  editQuiz = async (data) => {
    return this.instance({
      method: this.EditQuizConfig.Method,
      url: this.EditQuizConfig.Endpoint,
      headers: {},
      data: data,
    });
  };
  deleteQuiz = async (QuizId, data) => {
    // console.log("Quiz reqBody: ", data);
    return this.instance({
      method: this.DeleteQuizConfig.Method,
      url: this.DeleteQuizConfig.Endpoint(QuizId),
      headers: {},
      data: data,
    });
  };
}

export default QuizApi;
