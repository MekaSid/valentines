import { ValentineButtons } from "./ValentineButtons";

export default function Home() {
  return (
    <div className="valentine-page">
      <main className="valentine-card">
        <h1 className="valentine-heading">Will you be my valentine?</h1>
        <p className="valentine-signature">- Sid :D</p>
        <ValentineButtons />
      </main>
    </div>
  );
}
