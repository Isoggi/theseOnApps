import { isRouteErrorResponse, useRouteError } from "react-router";
import { Link } from "../shared/components/ui";

function ErrorPage() {
  const error = useRouteError();
  const status = isRouteErrorResponse(error) ? error.status : undefined;

  return (
    <main className="flex flex-1 flex-col items-center justify-center p-8 text-center">
      <p className="text-overline">Application error</p>
      <h1 className="text-heading-1 mt-2 text-content">
        {status ? `Error ${status}` : "Something went wrong"}
      </h1>
      <p className="text-body-muted mt-3 max-w-xl">
        {isRouteErrorResponse(error)
          ? error.statusText || "The requested page could not be loaded."
          : "The page could not be displayed. Please try again or return home."}
      </p>
      <Link
        href="/"
        displayText="Return Home"
        variant="primary"
        className="mt-6 font-semibold"
      />
    </main>
  );
}

export { ErrorPage };
