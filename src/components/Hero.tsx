import Button from "./Button";
import heroImg from "@/assets/imgs/hero.jpg";

export default function Hero() {
  return (
    <section className="flex items-center justify-center flex-col gap-8">
      <div className="w-full flex items-center justify-center flex-col gap-4">
        <h1 className="uppercase !text-[13vw] text-pri text-center">
          Meals That Feel Like Home
        </h1>
        <p className="max-w-80 text-center">
          Wherever you are, whatever you are cooking, Maggi helps you serve
          meals that feel like home
        </p>
        <Button btnType="primary">Explore all recipes</Button>
      </div>
      <img
        src={heroImg}
        alt="Jollof rice"
        className="aspect-video w-full object-cover"
      />
    </section>
  );
}
