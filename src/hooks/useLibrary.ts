import { useQuery, type UseQueryResult } from "@tanstack/react-query";
import type { BooksResponse } from "../types/book";
import type { LoansResponse } from "../types/loan";
import type { MembersResponse } from "../types/member";
import { cookieUtils } from "../utils/cookie";
import type { DashboardResponse } from "../types/dashboard";

async function fetchLibrary<T>(key: string, query?: string): Promise<T> {
  const token = cookieUtils.auth();

  const isSearchMode = !!query;
  const url = isSearchMode
    ? `${import.meta.env.VITE_API_BASE_URL}/${key}/search?q=${query}`
    : `${import.meta.env.VITE_API_BASE_URL}/${key}`;

  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!res.ok) {
    let errorMessage = "خطا در انجام عملیات.";
    try {
      const data = await res.json();
      errorMessage = data.error || errorMessage;
    } catch {
      errorMessage = res.statusText || errorMessage;
    }
    throw new Error(errorMessage);
  }

  return res.json();
}

export function useBooks(query?: string): UseQueryResult<BooksResponse> {
  return useQuery({
    queryKey: ["books", query],
    queryFn: () => fetchLibrary<BooksResponse>("books", query),
  });
}

export function useMembers(query?: string): UseQueryResult<MembersResponse> {
  return useQuery({
    queryKey: ["members", query],
    queryFn: () => fetchLibrary<MembersResponse>("members", query),
  });
}

export function useLoans(query?: string): UseQueryResult<LoansResponse> {
  return useQuery({
    queryKey: ["loans", query],
    queryFn: () => fetchLibrary<LoansResponse>("loans", query),
  });
}

export function useDashboard(): UseQueryResult<DashboardResponse> {
  return useQuery({
    queryKey: ["dashboard"],
    queryFn: () => fetchLibrary<DashboardResponse>("dashboard"),
  });
}
