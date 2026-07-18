import Spinner from "./Spinner";

export default function RemoveModal({
  title,
  description,
  onCloseModal,
  onDelete,
  loading,
}: {
  title: string;
  description: string;
  onCloseModal: () => void;
  onDelete: () => void;
  loading: boolean;
}) {
  return (
    <div className="overlay">
      <div className="modal">
        <div className="modal-head">
          <h2>{title}</h2>
          <button className="modal-close" onClick={() => onCloseModal()}>
            ✕
          </button>
        </div>
        <div className="modal-body">
          <p className="confirm-text">{description}</p>
        </div>
        <div className="modal-foot">
          <button
            className="btn btn-danger"
            onClick={() => onDelete()}
            disabled={loading}
          >
            {loading && <Spinner />}
            حذف کن
          </button>
          <button className="btn btn-ghost" onClick={() => onCloseModal()}>
            انصراف
          </button>
        </div>
      </div>
    </div>
  );
}
