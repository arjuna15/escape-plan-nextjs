import axiosClient from "@/lib/axios";
import { AdminGlamping, DashboardStats, PayoutRequest } from "@/types/api";

export const AdminService = {
  getStats: async (): Promise<DashboardStats> => {
    const { data } = await axiosClient.get("/api/admin/stats");
    return data.data;
  },

  getPendingGlampings: async (): Promise<AdminGlamping[]> => {
    // Assuming backend supports filtering by status
    const { data } = await axiosClient.get("/api/admin/glampings?status=pending");
    return data.data;
  },

  updateGlampingStatus: async (
    id: number,
    status: "active" | "rejected",
    rejection_reason?: string
  ): Promise<void> => {
    await axiosClient.patch(`/api/admin/glampings/${id}/status`, {
      status,
      rejection_reason,
    });
  },

  getPayouts: async (): Promise<PayoutRequest[]> => {
    const { data } = await axiosClient.get("/api/admin/withdrawals");
    return data.data;
  },

  approvePayout: async (id: number): Promise<void> => {
    await axiosClient.post(`/api/admin/withdrawals/${id}/approve`);
  },
};
