import { Link } from "react-router";

function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center p-8 text-center">
      <h1 className="text-display text-content">404</h1>
      <p className="text-body-muted mt-2">Page not found.</p>
      <Link
        to="/"
        className="link-primary mt-4 text-sm font-medium"
      >
        Return Home
      </Link>
    </main>
  );
}

export { NotFound };
