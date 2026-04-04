import axios, { type AxiosInstance } from "axios";
import type { mainResponse, MarksResponse, SkillsResponse } from "../Types";

class ApiService {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: import.meta.env.VITE_API_BASE_URL,
      headers: {
        "Content-Type": "application/json",
      },
    });
  }

  async getMainMessage(): Promise<mainResponse> {
    const response = await this.api.get<mainResponse>("/main");
    return response.data;
  }

  async getMarks(): Promise<MarksResponse> {
    const response = await this.api.get<MarksResponse>("/marks");
    return response.data
  }

  async getSkills(): Promise<SkillsResponse> {
    const response = await this.api.get<SkillsResponse>("/skills");
    return response.data
  }

}

const apiService = new ApiService();
export default apiService;