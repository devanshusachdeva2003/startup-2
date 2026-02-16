import React, { useEffect, useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";

import {
  LayoutGrid,
  Layers,
  Boxes,
  Settings,
  Monitor,
  BadgeCheck,
} from "lucide-react";

const features = [
  {
    title: "Crafted for Startups",
    desc: "Tuae nam ex similique incidunt expedita exercitationem laudantium. Repellendus quisquam numquam perferendis earum sapiente non tempore? Fugit repellat ut maiores.",
    icon: <LayoutGrid className="h-6 w-6 text-blue-500" />,
  },
  {
    title: "High-quality Design",
    desc: "Tuae nam ex similique incidunt expedita exercitationem laudantium. Repellendus quisquam numquam perferendis earum sapiente non tempore? Fugit repellat ut maiores.",
    icon: <Layers className="h-6 w-6 text-blue-500" />,
  },
  {
    title: "Next.js 13 (Latest)",
    desc: "Tuae nam ex similique incidunt expedita exercitationem laudantium. Repellendus quisquam numquam perferendis earum sapiente non tempore? Fugit repellat ut maiores.",
    icon: <Boxes className="h-6 w-6 text-blue-500" />,
  },
  {
    title: "Tailwind CSS",
    desc: "Tuae nam ex similique incidunt expedita exercitationem laudantium. Repellendus quisquam numquam perferendis earum sapiente non tempore? Fugit repellat ut maiores.",
    icon: <Settings className="h-6 w-6 text-blue-500" />,
  },
  {
    title: "Fully Customizable",
    desc: "Tuae nam ex similique incidunt expedita exercitationem laudantium. Repellendus quisquam numquam perferendis earum sapiente non tempore? Fugit repellat ut maiores.",
    icon: <Monitor className="h-6 w-6 text-blue-500" />,
  },
  {
    title: "Free and Open-Source",
    desc: "Tuae nam ex similique incidunt expedita exercitationem laudantium. Repellendus quisquam numquam perferendis earum sapiente non tempore? Fugit repellat ut maiores.",
    icon: <BadgeCheck className="h-6 w-6 text-blue-500" />,
  },
];

function Mainfeature() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 4000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="bg-[#0b1220] text-white py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          {loading ? (
            <>
              <Skeleton className="h-10 w-64 mx-auto mb-4" />
              <Skeleton className="h-4 w-[500px] mx-auto" />
            </>
          ) : (
            <>
              <h1 className="text-4xl font-bold mb-4">Main Features</h1>
              <p className="text-gray-400 max-w-2xl mx-auto">
                There are many variations of passages of Lorem Ipsum available
                but the majority have suffered alteration in some form.
              </p>
            </>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {loading
            ? Array.from({ length: 6 }).map((_, index) => (
                <div key={index} className="space-y-4">
                  <Skeleton className="w-14 h-14 rounded-xl bg-[#111b2e]" />

                  <Skeleton className="h-6 w-44" />

                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-[90%]" />
                  <Skeleton className="h-4 w-[70%]" />
                </div>
              ))
            : features.map((item, index) => (
                <div key={index} className="space-y-4">
                  <div className="w-14 h-14 rounded-xl bg-[#111b2e] flex items-center justify-center">
                    {item.icon}
                  </div>

                  <h2 className="text-xl font-semibold">{item.title}</h2>

                  <p className="text-gray-400 leading-relaxed text-sm">
                    {item.desc}
                  </p>
                </div>
              ))}
        </div>
      </div>
    </section>
  );
}

export default Mainfeature;
