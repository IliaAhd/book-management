import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import useLibraryMutation from "../../hooks/useLibraryMutation";
import type { Member, MemberSchemaType } from "../../types/member";
import { successToast } from "../../utils/toast";
import { memberSchema } from "../../utils/validators";
import Spinner from "../Spinner";

export default function MemberForm({
  editValues,
  onCloseModal,
}: {
  editValues?: Member;
  onCloseModal: () => void;
}) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<MemberSchemaType>({
    resolver: zodResolver(memberSchema),
  });
  const { mutate, isPending, error } = useLibraryMutation({
    key: "members",
    editValues,
    onSuccess: () => {
      successToast(
        editValues ? "کاربر با موفقیت ویرایش شد." : "کاربر با موفقیت اضافه شد.",
      );
      onCloseModal();
      reset();
    },
  });

  return (
    <div className="overlay">
      <form className="modal" onSubmit={handleSubmit((data) => mutate(data))}>
        <div className="modal-head">
          <h2>{editValues ? "ویرایش عضو" : "عضو جدید"}</h2>
          <button
            className="modal-close"
            type="button"
            onClick={() => onCloseModal()}
          >
            ✕
          </button>
        </div>
        <div className="modal-body">
          <div className="field">
            <label htmlFor="name">نام و نام خانوادگی</label>
            <input
              id="name"
              defaultValue={editValues?.name}
              minLength={2}
              maxLength={30}
              {...register("name", {
                minLength: 2,
                maxLength: 30,
              })}
              disabled={isPending || isSubmitting}
              dir="auto"
            />
            <div className="err">{errors.name?.message}</div>
          </div>
          <div className="field" id="f-phone">
            <label htmlFor="phone">شماره تماس</label>
            <input
              id="phone"
              defaultValue={editValues?.phone}
              placeholder="09xxxxxxxxx"
              minLength={11}
              maxLength={11}
              {...register("phone", {
                minLength: 11,
                maxLength: 11,
              })}
              disabled={isPending || isSubmitting}
              style={{ direction: "ltr", textAlign: "left" }}
            />
            <div className="err">{errors.phone?.message}</div>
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
            {editValues ? "ذخیره تغییرات" : "افزودن عضو"}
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
