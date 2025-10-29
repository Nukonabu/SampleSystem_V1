import axios, { AxiosError } from "axios";
import { sampleStore } from "./sampleStore";

axios.interceptors.response.use(
  (response) => {
    return response;
  },
  (responseError: AxiosError) => {

		// エラーをセット
    sampleStore.getState().setText('errorだよ');

		// エラーをそのまま返す
    return Promise.reject(responseError);
  }
);