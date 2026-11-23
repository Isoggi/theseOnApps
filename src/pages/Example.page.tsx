import { Button } from "../shared/components/ui";

const ExamplePage = () => {
  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <section id="overview" className="scroll-mt-8">
        <p className="text-overline">Workspace</p>
        <h1 className="text-heading-1 mt-2 text-content">
          Welcome to theseOn
        </h1>
        <p className="text-body-muted mt-3 max-w-2xl">
          This example page shows how a shared navigation, sidebar, and footer
          can frame your app content.
        </p>
      </section>

      <section>
        <div className="flex flex-wrap gap-3">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="success">Success</Button>
          <Button variant="warning">Warning</Button>
          <Button variant="danger">Danger</Button>
          <Button variant="info">Info</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
        </div>
      </section>

      <section
        id="example"
        className="card scroll-mt-8"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h2 className="text-heading-2 text-content">
              Example page
            </h2>
            <p className="text-body-muted mt-2 text-sm">
              Use this space for a page summary, feature, or application
              workflow.
            </p>
          </div>
          <span className="inline-flex w-fit items-center rounded-full bg-success-50 px-3 py-1 text-caption text-success-700">
            Ready to customize
          </span>
        </div>
        <div className="surface-muted mt-6">
          <p className="text-label">Getting started</p>
          <p className="text-caption mt-1">
            Add your components here and use the sidebar links to organize
            sections of your app.
          </p>
        </div>
      </section>

      <section id="resources" className="scroll-mt-8">
        <h2 className="text-heading-3 text-content">Resources</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <a
            href="https://react.dev/"
            target="_blank"
            rel="noreferrer"
            className="resource-card"
          >
            <span className="text-label">React</span>
            <p className="text-caption mt-1">
              Learn about the UI library used by this project.
            </p>
          </a>
          <a
            href="https://tailwindcss.com/docs"
            target="_blank"
            rel="noreferrer"
            className="resource-card"
          >
            <span className="text-label">Tailwind CSS</span>
            <p className="text-caption mt-1">
              Browse the utility classes used to style this layout.
            </p>
          </a>
        </div>
      </section>
    </div>
  );
};

export { ExamplePage };
