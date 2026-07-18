import type z from "zod";
import type { loanSchema } from "../utils/validators";

export type LoanSchemaType = z.input<typeof loanSchema>;

export interface Loan extends LoanSchemaType {
  id: string;
  memberName: string;
  bookCallNo: string;
  bookTitle: string;
  borrowDate: Date;
  dueDate: Date;
  returnDate: Date | null;
  status: string;
}

export interface LoansResponse {
  loans: Loan[];
}
