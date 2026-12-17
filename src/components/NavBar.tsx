import Link from "next/link";
import LargeWrapper from "./LargeWrapper";
import SmallWrapper from "./SmallWrapper";

const links = [
  { label: "Home", href: "/" },
  { label: "Github", href: "https://github.com/Erpix3lt" },
  { label: "Mail", href: "mailto:maximilian.schmalenbach@hotmail.com" },
  { label: "Thesis", href: "https://git.coco.study/mschmal2/thesis" },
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
