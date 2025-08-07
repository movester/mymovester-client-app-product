import axios from 'axios';
import { StretchingItem, StretchingListResponse } from '../types/model/stretching';

const client = axios.create({
  baseURL: 'https://movester.kr/api/v1',
  // baseURL: 'https://2d5d52274290.ngrok-free.app/api/v1',
  timeout: 5000,
});

/**
 * 스트레칭 목록 조회
 * @param id
 * @returns
 */
export const apiFetchGetStretchings = async (page = 2, size = 10): Promise<StretchingListResponse> => {
  const res = await client.get('/stretchings', {
    params: {
      page,
      size,
      title: '',
      mainCategory: undefined,
      subCategory: undefined,
      effect: undefined,
      orderFilter: 'RECENT',
    },
  });
  return res.data;
};

/**
 * 특정 스트레칭 상세 조회
 * @param id 스트레칭 ID
 * @returns StretchingItem 상세 데이터
 */
export const apiFetchStretchingDetail = async (id: string): Promise<StretchingItem> => {
  const res = await client.get(`/stretchings/${id}`);
  return res.data;
};
