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
          <h2>کتاب جدید</h2>
          <button
            className="modal-close"
            type="button"
            onClick={() => onCloseModal()}
          >
            ✕
          </button>
        </div>

        <form
          onSubmit={handleSubmit((data) => {
            console.log(data);
            mutate(data);
          })}
        >
          <div className="modal-body">
            <div className={`field ${errors.title && "invalid"}`}>
              <label htmlFor="title">عنوان کتاب</label>
              <input
                defaultValue={editValues?.title}
                id="title"
                minLength={2}
                {...register("title", {
                  minLength: 2,
                  required: { value: true, message: "نام کتاب الزامی است." },
                })}
                disabled={isPending || isSubmitting}
              />
              <div className="err">{errors.title?.message}</div>
            </div>

            <div className={`field ${errors.author && "invalid"}`}>
              <label htmlFor="author">نویسنده</label>
              <input
                defaultValue={editValues?.author}
                id="author"
                minLength={2}
                {...register("author", {
                  minLength: 2,
                  required: { value: true, message: "نام نویسنده الزامی است." },
                })}
                disabled={isPending || isSubmitting}
              />
              <div className="err">{errors.author?.message}</div>
            </div>

            <div className={`field ${errors.category && "invalid"}`}>
              <label htmlFor="category">دسته‌بندی</label>
              <input
                defaultValue={editValues?.category}
                id="category"
                minLength={2}
                maxLength={10}
                {...register("category", {
                  minLength: 2,
                  maxLength: 10,
                  required: { value: true, message: "دسته بندی الزامی است." },
                })}
                disabled={isPending || isSubmitting}
              />
              <div className="err">{errors.category?.message}</div>
            </div>

            <div className={`field ${errors.callNo && "invalid"}`}>
              <label htmlFor="callno">شماره ثبت (Call No)</label>
              <input
                defaultValue={editValues?.callNo}
                id="callno"
                style={{ direction: "ltr", textAlign: "left" }}
                minLength={2}
                maxLength={6}
                {...register("callNo", {
                  minLength: 2,
                  maxLength: 6,
                  required: { value: true, message: "شماره ثبت الزامی است." },
                })}
                disabled={isPending || isSubmitting}
              />
              <div className="err">{errors.callNo?.message}</div>
            </div>

            <div className={`field ${errors.copies && "invalid"}`}>
              <label htmlFor="copies">تعداد نسخه</label>
              <input
                id="copies"
                type="number"
                defaultValue={editValues?.copies || 1}
                min={1}
                max={1000}
                {...register("copies", {
                  setValueAs: (value) => Number(value),
                  min: 0,
                  max: 1000,
                  required: { value: true, message: "تعداد نسخه الزامی است." },
                })}
                disabled={isPending || isSubmitting}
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
