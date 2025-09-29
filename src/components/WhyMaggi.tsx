import family1Img from "@/assets/imgs/family-1.jpg";
import family2Img from "@/assets/imgs/family-2.jpg";
import jollofRiceImg from "@/assets/imgs/jollof-rice.jpg";
import friedRiceImg from "@/assets/imgs/fried-rice.jpg";
import fufuSoupImg from "@/assets/imgs/fufu-soup.jpg";
import moiMoiImg from "@/assets/imgs/moi-moi.jpg";
import { whyMaggi } from "@/data/why-maggi.datat";

export default function WhyMaggi() {
  return (
    <section className="space-y-16">
      <div className="flex flex-col gap-32 p-4">
        <h1 className="uppercase max-w-[65pc]">
          Every meal you prepare is a moment of care and joy
        </h1>
        <div className="grid grid-cols-12 gap-4">
          <img
            src={family1Img}
            alt="Family"
            className="mt-auto aspect-[5/3] col-span-4 object-cover"
          />
          <img
            src={family2Img}
            alt="Family"
            className="col-span-8 aspect-[932/559] object-cover"
          />
        </div>
      </div>
      <div className="w-full h-screen relative flex items-center justify-center p-4">
        <h1 className="relative z-[2] uppercase max-w-[70pc] text-center">
          With Maggi, every dish comes to life
        </h1>
        <div className="absolute top-0 left-0 w-full h-full flex items-start justify-start gap-4 px-8 flex-col">
          <div className="w-full flex items-center justify-between gap-4">
            <img
              src={moiMoiImg}
              alt="Moi Moi"
              className="aspect-[1.67] -rotate-[15deg] h-40 object-cover"
            />
            <img
              src={friedRiceImg}
              alt="Fried Rice"
              className="aspect-[1.67] rotate-[15deg] h-40 object-cover"
            />
          </div>
          <div className="w-full flex items-center justify-between gap-4 mt-auto">
            <img
              src={jollofRiceImg}
              alt="Jollof Rice"
              className="aspect-[1.67] rotate-[15deg] h-40 object-cover"
            />
            <img
              src={fufuSoupImg}
              alt="Fufu and Soup"
              className="aspect-[1.67] -rotate-[15deg] h-40 object-cover"
            />
          </div>
        </div>
      </div>

      <div>
        {whyMaggi.map(({ title, img }, i) => (
          <div key={i} className="w-full h-screen relative">
            <img
              src={img}
              alt={title}
              className="absolute top-0 left-0 w-full h-full object-cover"
            />
            <div className="w-full h-full flex items-end justify-start relative z-[2] bg-black/40 p-4">
              <h1 className="uppercase text-sec max-w-[60pc]">{title}</h1>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
