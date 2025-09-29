import { recipes } from "@/data/recipes.data";
import React from "react";
import Button from "./Button";
import { Clock, Spatula } from "./icons";

export default function Recipes() {
  return (
    <section className="flex items-center justify-center flex-col py-16 gap-8 bg-pri text-ter">
      <div className="flex items-center justify-center flex-col">
        <h1 className="uppercase max-w-[40pc] text-center">
          Discover Our Flavor
        </h1>
        <p className="max-w-[25pc] text-center">
          Explore easy, tasty recipes made with Maggi and find new ways to bring
          flavor, joy, and variety to your everyday meals.
        </p>
      </div>

      <div className="w-full grid grid-cols-3 gap-4 p-4">
        {recipes.map(({ img, title, desc, level, time }, i) => (
          <div
            key={i}
            className="flex items-start justify-start gap-4 w-full flex-col bg-ter p-4"
          >
            <div className="w-full">
              <img
                src={img}
                alt={title}
                className="w-full aspect-[426.67/387.88] object-cover"
              />
            </div>

            <div className="flex items-center justify-start gap-2">
              <Button btnType="secondary" className="gap-1 px-4">
                <Clock className="size-4 text-ter" />{" "}
                <p className="text-xs text-ter">{time}</p>
              </Button>
              <Button btnType="secondary" className="gap-1 px-4">
                <Spatula className="size-4 text-ter" />{" "}
                <p className="text-xs text-ter">{level}</p>
              </Button>
            </div>

            <div className="w-full">
              <p className="font-semibold text-3xl uppercase text-pri">
                {title}
              </p>
              <p className="text-pri text-xs">{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
