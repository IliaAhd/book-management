import { useMembers } from "../../hooks/useLibrary";
import MemberItem from "./MemberItem";

export default function MembersList({ query }: { query: string }) {
  const { data, isPending, isError, error, refetch } = useMembers(query);

  if (isPending) {
    return (
      <div className="loading-container">
        <div>در حال بارگذاری...</div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="error-container">
        <p>خطا: {error.message}</p>
        <button className="btn btn-primary" onClick={() => refetch()}>
          تلاش مجدد
        </button>
      </div>
    );
  }

  if (!data.members || data.members.length === 0) {
    return (
      <div className="empty-note">عضوی یافت نشد. یک عضو جدید اضافه کنید.</div>
    );
  }

  return (
    <div className="card-grid">
      {data.members.map((member) => (
        <MemberItem member={member} key={member.id} />
      ))}
    </div>
  );
}
