const currentYear = new Date().getFullYear();

const FooterComponent = () => {
  return (
    <footer className="border-t border-border bg-[var(--surface-raised)] px-5 py-5 text-center text-sm text-content-muted sm:px-8">
      &copy; {currentYear} theseOn. All rights reserved.
    </footer>
  );
};

export default FooterComponent;
