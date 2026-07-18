import { useState } from "react";
import useLibraryMutation from "../../hooks/useLibraryMutation";
import type { Member } from "../../types/member";
import { date } from "../../utils/date";
import { errorToast, successToast } from "../../utils/toast";
import RemoveModal from "../RemoveModal";
import MemberForm from "./MemberForm";

export default function MemberItem({ member }: { member: Member }) {
  const [showRemoveModal, setShowRemoveModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);

  const { mutate, isPending } = useLibraryMutation({
    key: "members",
    onSuccess: () => {
      successToast(`کاربر ${member.name} با موفقیت حذف شد.`);
    },
    onError: (error) => {
      errorToast(error.message);
    },
  });

  const hasActiveLoan = member.activeLoans > 0;

  return (
    <>
      <div className="idx-card">
        <div className="top-row">
          <span className="call-no">عضویت {date(member.joined)}</span>
          <span
            className={`stamp-badge ${hasActiveLoan ? "stamp-out" : "stamp-ok"}`}
          >
            {hasActiveLoan ? `${member.activeLoans} امانت فعال` : "بدون امانت"}
          </span>
        </div>
        <h3>{member.name}</h3>
        <div
          className="author"
          style={{ direction: "ltr", textAlign: "right" }}
        >
          {member.phone}
        </div>
        <div className="card-actions">
          <button
            className="btn btn-ghost btn-sm"
            type="button"
            onClick={() => setShowEditModal(true)}
          >
            ویرایش
          </button>
          <button
            className="btn btn-danger btn-sm"
            type="button"
            onClick={() => setShowRemoveModal(true)}
          >
            حذف
          </button>
        </div>
      </div>

      {showRemoveModal && (
        <RemoveModal
          title="حذف کاربر"
          description={`آیا از حذف کاربر «${member.name}» مطمئن هستید؟`}
          loading={isPending}
          onCloseModal={() => setShowRemoveModal(false)}
          onDelete={() => mutate({ id: member.id })}
        />
      )}

      {showEditModal && (
        <MemberForm
          onCloseModal={() => setShowEditModal(false)}
          editValues={member}
        />
      )}
    </>
  );
}
