const clypLogo = "/clypme-logo.webp";

const Footer = () => (
  <footer className="border-t border-border py-10 px-6">
    <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
      <a href="https://tickets.clyp.me/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
        <img src={clypLogo} alt="ClypMe logo" className="w-8 h-8 rounded-lg" />
        <span className="text-foreground font-bold">ClypMe</span>
      </a>
      <p className="text-muted-foreground text-sm">© 2026 ClypMe — All rights reserved.</p>
      <a href="mailto:support@clyp.me" className="text-muted-foreground text-sm hover:text-primary transition-colors">
        support@clyp.me
      </a>
    </div>
  </footer>
);

export default Footer;
