export default function Topbar({
  title,
  description,
  btn,
  onClick,
}: {
  title: string;
  description: string;
  btn?: string;
  onClick?: () => void;
}) {
  return (
    <div className="topbar">
      <div>
        <h1 id="pageTitle">{title}</h1>
        <div className="sub" id="pageSub">
          {description}
        </div>
      </div>
      <div id="topbarActions">
        {btn && onClick && (
          <button
            className="btn btn-primary"
            type="button"
            onClick={() => onClick()}
          >
            {btn}
          </button>
        )}
      </div>
    </div>
  );
}
