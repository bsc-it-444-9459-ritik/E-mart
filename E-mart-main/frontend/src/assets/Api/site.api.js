import axios from "axios";

export const getSiteContentApi = async () => {
  const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/site/content`, {
    headers: { "Content-Type": "Application/json" },
    withCredentials: true,
  });

  return res.data;
};

export const submitContactApi = async (payload) => {
  const res = await axios.post(`${import.meta.env.VITE_BASE_URL}/site/contact`, payload, {
    headers: { "Content-Type": "Application/json" },
    withCredentials: true,
  });

  return res.data;
};

export const submitReportApi = async (payload) => {
  const res = await axios.post(`${import.meta.env.VITE_BASE_URL}/site/report`, payload, {
    headers: { "Content-Type": "Application/json" },
    withCredentials: true,
  });

  return res.data;
};
