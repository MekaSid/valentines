import Link from "next/link";

export default function YesPage() {
  return (
    <div className="valentine-page">
      <main className="valentine-card valentine-yes-card">
        <h1 className="valentine-yes-heading">Yay! You said yes!</h1>
        <div className="valentine-gif-placeholder" aria-hidden>
          <img src="/tmp.gif" alt="" className="valentine-gif" />
        </div>
        <Link href="/" className="valentine-back">
          Back
        </Link>
      </main>
    </div>
  );
}
