import Button from "./Button";
import { Bag, Pot, Search } from "./icons";

export default function Navbar() {
  return (
    <nav className="sticky top-0 left-0 w-full z-[100000] flex items-center justify-between gap-4 p-4 border-b-2 border-b-black bg-ter">
      <Button btnType="secondary">
        <p className="text-xs">Recipes</p>
        <Pot className="size-4 " />
      </Button>

      <img src="/logo.png" className="size-12" alt="MAGGI logo" />

      <div className="flex items-center justify-center gap-4">
        <Button btnType="secondary">
          <p className="text-xs">Search</p>
          <Search className="size-4 " />
        </Button>
        <Button btnType="secondary">
          <p className="text-xs">Cart</p>
          <Bag className="size-4 " />
        </Button>
      </div>
    </nav>
  );
}
