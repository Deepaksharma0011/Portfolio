
const Footer = () => {
  return (
    <footer
      data-reveal=""
      className="py-8 border-t border-border"
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} Deepak Sharma. All rights reserved.
          </p>
          <p className="text-muted-foreground text-sm">
            <a className="hover:underline" href="https://github.com/Deepaksharma0011?tab=overview">View my GitHub activity ↗</a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
