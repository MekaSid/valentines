import Link from "next/link";

export function ValentineButtons() {
  return (
    <div className="valentine-buttons">
      <Link href="/yes" className="valentine-btn valentine-btn-yes">
        Yes
      </Link>
      <div className="valentine-btn-no-wrapper">
        <img
          src="/giphy.gif"
          alt=""
          className="valentine-btn-no-hover-img"
          aria-hidden
        />
        <button
          type="button"
          className="valentine-btn valentine-btn-no"
          disabled
          aria-hidden
        >
          No
        </button>
      </div>
    </div>
  );
}
