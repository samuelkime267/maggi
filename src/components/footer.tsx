import { footerLinks, socialLinks } from "@/data/footer.data";

export default function Footer() {
  return (
    <footer className="w-full space-y-4">
      <div className="grid grid-cols-3 gap-4 p-4 border-t-2 border-t-black">
        <img src="/logo.png" className="size-12" alt="MAGGI logo" />

        <div className="grid grid-cols-2 gap-2">
          {footerLinks.map(({ href, label }, i) => (
            <a href={href} key={i}>
              {label}
            </a>
          ))}
        </div>

        <div className="grid grid-cols-[2rem_2rem_2rem] gap-4">
          {socialLinks.map(({ href, Icon }, i) => (
            <a href={href} key={i} className="aspect-square p-2 bg-sec">
              <Icon className="size-4 text-black" />
            </a>
          ))}
        </div>
      </div>
      <div className="w-full border-t border-t-[#D7D7D7] p-4 flex items-center justify-center">
        <p className="text-xs">© 2025 MAGGI. All Rights Reserved</p>
      </div>
    </footer>
  );
}
