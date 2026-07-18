import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { LibraryKey } from "../types";
import type { Book, BookSchemaType } from "../types/book";
import type { Member, MemberSchemaType } from "../types/member";
import { cookieUtils } from "../utils/cookie";
import { useAuth } from "./useAuth";
import type { LoanSchemaType } from "../types/loan";

interface UseLibraryMutationProps {
  key: LibraryKey;
  editValues?: Book | Member;
  onSuccess?: () => void;
  onError?: (error: Error) => void;
}

type DataParams =
  | BookSchemaType
  | MemberSchemaType
  | LoanSchemaType
  | { id: string };

export default function useLibraryMutation({
  key,
  editValues,
  onSuccess,
  onError,
}: UseLibraryMutationProps) {
  const queryClient = useQueryClient();
  const { user } = useAuth();

  return useMutation({
    mutationKey: [key, editValues?.id, "mutation"],

    mutationFn: async (data: DataParams) => {
      const token = cookieUtils.auth();
      const isEditMode = !!editValues;

      let url, method, body;
      if (isEditMode) {
        url = `${import.meta.env.VITE_API_BASE_URL}/${key}/${editValues.id}`;
        method = "PATCH";
        body = data;
      } else if ("id" in data) {
        if (key === "loans") {
          url = `${import.meta.env.VITE_API_BASE_URL}/${key}/${data.id}/return`;
          method = "PATCH";
        } else {
          url = `${import.meta.env.VITE_API_BASE_URL}/${key}/${data.id}`;
          method = "DELETE";
        }
      } else {
        url = `${import.meta.env.VITE_API_BASE_URL}/${key}`;
        method = "POST";
        body = { ...data, id: user?.id };
      }

      const res = await fetch(url, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        method,
        body: JSON.stringify(body),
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
    },

    onSuccess: () => {
      onSuccess?.();
    },

    onError: (error) => {
      onError?.(error);
    },

    onSettled: (data) => {
      queryClient.invalidateQueries({ queryKey: [key] });

      if (editValues?.id) {
        queryClient.setQueryData([key, editValues.id], data);
      }
    },
  });
}
