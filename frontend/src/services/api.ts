import axios from 'axios';
import type {
  Sanction,
  CreateSanctionDto,
  UpdateSanctionStatusDto,
  ApiResponse,
} from '../types/sanction.types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const sanctionApi = {
  // Create new sanction
  createSanction: async (data: CreateSanctionDto): Promise<Sanction> => {
    const response = await api.post<ApiResponse<Sanction>>('/api/sanctions', data);
    return response.data.data;
  },

  // Get all sanctions
  getAllSanctions: async (): Promise<Sanction[]> => {
    const response = await api.get<ApiResponse<Sanction[]>>('/api/sanctions');
    return response.data.data;
  },

  // Get sanction by ID
  getSanctionById: async (id: string): Promise<Sanction> => {
    const response = await api.get<ApiResponse<Sanction>>(`/api/sanctions/${id}`);
    return response.data.data;
  },

  // Update sanction status
  updateSanctionStatus: async (
    id: string,
    data: UpdateSanctionStatusDto
  ): Promise<Sanction> => {
    const response = await api.patch<ApiResponse<Sanction>>(
      `/api/sanctions/${id}/status`,
      data
    );
    return response.data.data;
  },
};

export default api;
