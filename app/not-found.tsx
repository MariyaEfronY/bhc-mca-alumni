import Link from "next/link";

export default function NotFound() {
  return (
    <div className="route-loading">
      <h2>Page not found</h2>
      <p>This page doesn’t exist. Head back to the alumni home page.</p>
      <Link href="/" className="nav-button">Go to home</Link>
    </div>
  );
}
