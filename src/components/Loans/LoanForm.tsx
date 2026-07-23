import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useBooks, useMembers } from "../../hooks/useLibrary";
import useLibraryMutation from "../../hooks/useLibraryMutation";
import type { LoanSchemaType } from "../../types/loan";
import { successToast } from "../../utils/toast";
import { loanSchema } from "../../utils/validators";
import Spinner from "../Spinner";

export default function LoanForm({
  onCloseModal,
}: {
  onCloseModal: () => void;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<LoanSchemaType>({
    resolver: zodResolver(loanSchema),
    defaultValues: {
      days: 30,
    },
  });

  const { data: booksData, isPending: booksPending } = useBooks();
  const { data: membersData, isPending: membersPending } = useMembers();
  const { mutate, isPending, error } = useLibraryMutation({
    key: "loans",
    onSuccess: () => {
      successToast("امانت جدید ثبت شد.");
      reset();
      onCloseModal();
    },
  });

  const isLoading = booksPending || membersPending || isPending || isSubmitting;

  return (
    <div className="overlay">
      <form className="modal" onSubmit={handleSubmit((data) => mutate(data))}>
        <div className="modal-head">
          <h2>ثبت امانت جدید</h2>
          <button
            className="modal-close"
            type="button"
            onClick={() => onCloseModal()}
          >
            ✕
          </button>
        </div>

        <div className="modal-body">
          <div className={`field ${errors.bookId && "invalid"}`}>
            <label htmlFor="book">کتاب</label>
            {!booksPending ? (
              <select id="book" {...register("bookId")} disabled={isLoading}>
                {booksData?.books.map(
                  (book) =>
                    book.available > 0 && (
                      <option
                        value={book.id}
                        key={book.id}
                        disabled={isLoading}
                      >
                        {book.title} ({book.available} موجود)
                      </option>
                    ),
                )}
              </select>
            ) : (
              <select disabled>
                <option>در حال بارگذاری...</option>
              </select>
            )}
            <div className="err">{errors.bookId?.message}</div>
          </div>

          <div className={`field ${errors.memberId && "invalid"}`}>
            <label htmlFor="member">عضو</label>
            {!membersPending ? (
              <select
                id="member"
                {...register("memberId")}
                disabled={isLoading}
              >
                {membersData?.members.map((member) => (
                  <option
                    value={member.id}
                    key={member.id}
                    disabled={isLoading}
                  >
                    {member.name}
                  </option>
                ))}
              </select>
            ) : (
              <select disabled>
                <option>در حال بارگذاری...</option>
              </select>
            )}
            <div className="err">{errors.memberId?.message}</div>
          </div>

          <div className={`field ${errors.days && "invalid"}`}>
            <label htmlFor="days">مدت امانت (روز)</label>
            <input
              id="days"
              type="number"
              {...register("days", {
                setValueAs: (value) => (value === "" ? 30 : Number(value)),
              })}
              disabled={isLoading}
              placeholder="تعداد روز را وارد کنید"
            />
            <div className="err">{errors.days?.message}</div>
            <div className="err">{errors.form?.message}</div>
            <div className="err">{error?.message}</div>
          </div>
        </div>

        <div className="modal-foot">
          <button
            className="btn btn-primary"
            type="submit"
            disabled={isLoading}
          >
            {(isSubmitting || isPending) && <Spinner />}
            ثبت امانت
          </button>
          <button
            className="btn btn-ghost"
            type="button"
            onClick={() => onCloseModal()}
          >
            انصراف
          </button>
        </div>
      </form>
    </div>
  );
}
