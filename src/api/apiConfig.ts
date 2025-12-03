type apiConfigProps = {
  baseUrl: string;
};

const apiConfig: apiConfigProps = {
  baseUrl: import.meta.env.VITE_URLS,
};

export default apiConfig;
