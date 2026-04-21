import {
  getSiteContentApi,
  submitContactApi,
  submitReportApi,
} from "@/assets/Api/site.api";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export const useGetSiteContentHook = () => {
  return useQuery({
    queryKey: ["site-content"],
    queryFn: getSiteContentApi,
  });
};

export const useSubmitContactHook = () => {
  return useMutation({
    mutationFn: submitContactApi,
    onSuccess: (data) => {
      toast.success(data.message);
    },
    onError: (err) => {
      toast.error(err.response?.data?.message || "Failed to send message");
    },
  });
};

export const useSubmitReportHook = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: submitReportApi,
    onSuccess: (data) => {
      toast.success(data.message);
      queryClient.invalidateQueries({ queryKey: ["site-content"] });
    },
    onError: (err) => {
      toast.error(err.response?.data?.message || "Failed to submit report");
    },
  });
};
