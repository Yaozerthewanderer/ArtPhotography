import Navigation from "@/app/_components/Navigation";
import Logo from "@/app/_components/Logo";

function Header() {
  return (
    <header className="w-full border-b border-primary-900 px-4 py-3 md:px-8 md:py-5">
      <div className="flex flex-row justify-between items-center gap-4 md:flex-col md:items-start">
        <Logo />
        <Navigation />
      </div>
    </header>
  );
}

export default Header;
