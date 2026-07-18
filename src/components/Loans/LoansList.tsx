import { useLoans } from "../../hooks/useLibrary";
import LoanItem from "./LoanItem";

export default function LoansList({ query }: { query?: string }) {
  const { data, isPending, isError, error, refetch } = useLoans(query);

  if (isPending) {
    return (
      <tr className="loading-container">
        <td>در حال بارگذاری...</td>
      </tr>
    );
  }

  if (isError) {
    return (
      <tr className="error-container">
        <td>خطا: {error.message}</td>
        <button className="btn btn-primary" onClick={() => refetch()}>
          تلاش مجدد
        </button>
      </tr>
    );
  }

  if (!data.loans || data.loans.length === 0) {
    return (
      <tr className="empty-note">
        <td colSpan={6}>امانتی یافت نشد.</td>
      </tr>
    );
  }

  return data.loans.map((loan) => <LoanItem loan={loan} key={loan.id} />);
}
