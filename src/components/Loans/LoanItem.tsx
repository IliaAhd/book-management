import useLibraryMutation from "../../hooks/useLibraryMutation";
import type { Loan } from "../../types/loan";
import { date } from "../../utils/date";
import { successToast } from "../../utils/toast";

export default function LoanItem({ loan }: { loan: Loan }) {
  const { mutate, isPending } = useLibraryMutation({
    key: "loans",
    onSuccess: () => {
      successToast("کتاب بازگردانده شد.");
    },
  });

  return (
    <tr>
      <td>{loan.bookTitle}</td>
      <td>{loan.memberName}</td>
      <td>{date(loan.borrowDate)}</td>
      <td>{date(loan.dueDate)}</td>
      <td>
        <span
          className={`stamp-badge ${loan.status === "active" || loan.status === "returned" ? "stamp-ok" : "stamp-out"}`}
        >
          {loan.status === "active"
            ? "در امانت"
            : loan.status === "returned"
              ? "بازگردانده شده"
              : "دیر کرد"}
        </span>
      </td>
      <td>
        {!(loan.status === "returned") && (
          <button
            className="btn btn-ghost btn-sm"
            style={isPending ? { opacity: "0.4" } : {}}
            type="button"
            onClick={() => mutate({ id: loan.id })}
            disabled={isPending}
          >
            ثبت بازگشت
          </button>
        )}
      </td>
    </tr>
  );
}
