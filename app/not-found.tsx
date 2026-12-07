import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <span className="eyebrow">404 · PAGE NOT FOUND</span>
      <h1>
        This page wandered
        <br />
        <span>off the path.</span>
      </h1>
      <p>Let&apos;s get you back to the portfolio.</p>
      <Link className="button button-light" href="/">
        Back to home <span aria-hidden="true">↗</span>
      </Link>
    </main>
  );
}
