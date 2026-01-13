"use client";

import Link from "next/link";
import {
  Dumbbell,
  Flame,
  Zap,
  HeartPulse,
} from "lucide-react";

const OBJECTIVES = [
  {
    title: "GANAR MÚSCULO",
    icon: Dumbbell,
    href: "/productos?objetivo=masa",
  },
  {
    title: "BAJAR GRASA",
    icon: Flame,
    href: "/productos?objetivo=definicion",
  },
  {
    title: "RENDIMIENTO",
    icon: Zap,
    href: "/productos?objetivo=rendimiento",
  },
  {
    title: "RECUPERACIÓN",
    icon: HeartPulse,
    href: "/productos?objetivo=recuperacion",
  },
];

export default function ObjectivesSection() {
  return (
    <section className="bg-black py-24" id="objetivos">
      <div className="mx-auto max-w-7xl px-6">

        <h2 className="mb-14 text-center text-3xl md:text-4xl font-bold tracking-widest text-white">
          ELEGÍ TU OBJETIVO
        </h2>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {OBJECTIVES.map((obj) => {
            const Icon = obj.icon;

            return (
              <Link
                key={obj.title}
                href={obj.href}
                className="
                  group
                  flex h-[260px] flex-col items-center justify-center
                  border border-neutral-800
                  bg-neutral-950
                  transition
                  hover:border-yellow-400
                "
              >
                <Icon
                  size={56}
                  className="
                    mb-6
                    text-white
                    transition
                    group-hover:text-yellow-400
                    group-hover:scale-110
                  "
                />

                <h3
                  className="
                    text-sm font-bold tracking-widest text-white
                    transition
                    group-hover:text-yellow-400
                  "
                >
                  {obj.title}
                </h3>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
