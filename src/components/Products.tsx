import { products } from "@/data/products.data";
import { Star } from "./icons";

export default function Products() {
  return (
    <section className="flex items-center justify-center flex-col mt-16 gap-8">
      <div className="flex items-center justify-center flex-col">
        <h1 className="uppercase max-w-[40pc] text-center">
          make every dish yours
        </h1>
        <p className="max-w-[25pc] text-center">
          From classic cubes to rich seasonings, Maggi gives you the tools to
          add your personal touch and turn every meal into something special.
        </p>
      </div>

      <div className="w-full grid grid-cols-4 gap-4 p-4">
        {products.map(({ img, price, title }, i) => (
          <div
            key={i}
            className="flex items-start justify-start gap-4 w-full flex-col"
          >
            <div className="w-full bg-[#FFF4BE] p-4">
              <img
                src={img}
                alt={title}
                className="w-full aspect-square object-contain"
              />
            </div>

            <div className="w-full space-y-3">
              <p className="font-semibold text-2xl">{title}</p>

              <div className="w-full flex items-center justify-between gap-4">
                <p>₦{price}</p>

                <div className="flex items-center gap-0.5">
                  <Star className="text-[#FFC800] size-4" />
                  <Star className="text-[#FFC800] size-4" />
                  <Star className="text-[#FFC800] size-4" />
                  <Star className="text-[#FFC800] size-4" />
                  <Star className="text-[#FFC800] size-4" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
