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
  });
  const { data: booksData } = useBooks();
  const { data: membersData } = useMembers();
  const { mutate, isPending, error } = useLibraryMutation({
    key: "loans",
    onSuccess: () => {
      successToast("امانت جدید ثبت شد.");
      reset();
      onCloseModal();
    },
  });

  return (
    <div className="overlay">
      <form className="modal" onSubmit={handleSubmit((data) => mutate(data))}>
        <div className="modal-head">
          <h2>ثبت امانت جدید</h2>
          <button className="modal-close" onClick={() => onCloseModal()}>
            ✕
          </button>
        </div>

        <div className="modal-body">
          <div className="field">
            <label htmlFor="book">کتاب</label>
            <select
              id="book"
              {...register("bookId")}
              disabled={isPending || isSubmitting}
            >
              {booksData?.books.map(
                (book) =>
                  book.available && (
                    <option value={book.id} key={book.id}>
                      {book.title} ({book.available} موجود)
                    </option>
                  ),
              )}
            </select>
            <div className="err">{errors.bookId?.message}</div>
          </div>
          <div className="field" id="f-member">
            <label htmlFor="member">عضو</label>
            <select
              id="member"
              {...register("memberId")}
              disabled={isPending || isSubmitting}
            >
              {membersData?.members.map((member) => (
                <option value={member.id} key={member.id}>
                  {member.name}
                </option>
              ))}
            </select>
            <div className="err">{errors.memberId?.message}</div>
          </div>
          <div className="field" id="f-due">
            <label htmlFor="days">مدت امانت (روز)</label>
            <input
              id="days"
              type="number"
              min="1"
              defaultValue="30"
              {...register("days", {
                setValueAs: (value) => Number(value),
                min: 1,
              })}
              disabled={isPending || isSubmitting}
            />
            <div className="err">{errors.days?.message}</div>
            <div className="err">{errors.form?.message}</div>
            <div className="err">{error?.message}</div>
          </div>
        </div>

        <div className="modal-foot">
          <button className="btn btn-primary" type="submit">
            {(isPending || isSubmitting) && <Spinner />}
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
