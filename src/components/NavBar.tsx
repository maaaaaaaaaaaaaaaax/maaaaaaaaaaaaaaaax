import Link from "next/link";
import LargeWrapper from "./LargeWrapper";
import SmallWrapper from "./SmallWrapper";

const links = [
  { label: "Home", href: "/" },
  { label: "Github", href: "https://github.com/maaaaaaaaaaaaaaaax" },
  { label: "Mail", href: "mailto:maximilian.schmalenbach@hotmail.com" },
  { label: "Thesis", href: "https://saaabot.xyz/" },
];

export default function NavBar() {
  return (
    <LargeWrapper>
      <nav className="flex flex-row gap-4">
        {links.map(({ label, href }) => (
          <Link key={label} href={href}>
            <SmallWrapper>{label}</SmallWrapper>
          </Link>
        ))}
      </nav>
    </LargeWrapper>
  );
}
