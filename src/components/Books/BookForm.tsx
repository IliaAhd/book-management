import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import useLibraryMutation from "../../hooks/useLibraryMutation";
import type { Book, BookSchemaType } from "../../types/book";
import { errorToast, successToast } from "../../utils/toast";
import { bookSchema } from "../../utils/validators";
import Spinner from "../Spinner";

export default function BookForm({
  onCloseModal,
  editValues,
}: {
  onCloseModal: () => void;
  editValues?: Book;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<BookSchemaType>({
    resolver: zodResolver(bookSchema),
    defaultValues: {
      title: editValues?.title || "",
      author: editValues?.author || "",
      category: editValues?.category || "",
      callNo: editValues?.callNo || "",
      copies: editValues?.copies || 1,
    },
  });

  const { mutate, isPending, error } = useLibraryMutation({
    key: "books",
    editValues,
    onSuccess: () => {
      successToast(
        editValues ? "کتاب با موفقیت ویرایش شد." : "کتاب با موفقیت ایجاد شد.",
      );
      reset();
      onCloseModal();
    },
    onError: (error) => {
      errorToast(error.message);
    },
  });

  return (
    <div className="overlay">
      <div className="modal">
        <div className="modal-head">
          <h2>{editValues ? "ویرایش کتاب" : "کتاب جدید"}</h2>
          <button
            className="modal-close"
            type="button"
            onClick={() => onCloseModal()}
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit((data) => mutate(data))}>
          <div className="modal-body">
            <div className={`field ${errors.title && "invalid"}`}>
              <label htmlFor="title">عنوان کتاب</label>
              <input
                id="title"
                {...register("title")}
                disabled={isPending || isSubmitting}
                placeholder="بوف کور"
              />
              <div className="err">{errors.title?.message}</div>
            </div>

            <div className={`field ${errors.author && "invalid"}`}>
              <label htmlFor="author">نویسنده</label>
              <input
                id="author"
                {...register("author")}
                disabled={isPending || isSubmitting}
                placeholder="صادق هدایت"
              />
              <div className="err">{errors.author?.message}</div>
            </div>

            <div className={`field ${errors.category && "invalid"}`}>
              <label htmlFor="category">دسته‌بندی</label>
              <input
                id="category"
                {...register("category")}
                disabled={isPending || isSubmitting}
                placeholder="رمان"
              />
              <div className="err">{errors.category?.message}</div>
            </div>

            <div className={`field ${errors.callNo && "invalid"}`}>
              <label htmlFor="callno">شماره ثبت (Call No)</label>
              <input
                id="callno"
                style={{ direction: "ltr", textAlign: "left" }}
                {...register("callNo")}
                disabled={isPending || isSubmitting}
                placeholder="مثال: 123456"
              />
              <div className="err">{errors.callNo?.message}</div>
            </div>

            <div className={`field ${errors.copies && "invalid"}`}>
              <label htmlFor="copies">تعداد نسخه</label>
              <input
                id="copies"
                type="number"
                {...register("copies", {
                  setValueAs: (value) => (value === "" ? 1 : Number(value)),
                })}
                disabled={isPending || isSubmitting}
                min={1}
              />
              <div className="err">{errors.copies?.message}</div>
              <div className="err">{error?.message}</div>
            </div>
          </div>

          <div className="modal-foot">
            <button
              className="btn btn-primary"
              type="submit"
              disabled={isPending || isSubmitting}
            >
              {(isPending || isSubmitting) && <Spinner />}
              {editValues ? "ویرایش کتاب" : "افزودن کتاب"}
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
    </div>
  );
}
