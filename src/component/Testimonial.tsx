
import React from "react";

function Testimonials() {
  const testimonials = [
    {
      name: "Musharof Chy",
      role: "Founder @TailGrids",
      quote:
        "Our members are so impressed. It's intuitive. It's clean. It's distraction free. If you're building a community.",
      rating: 5,
    },
    {
      name: "Devid Weilium",
      role: "Founder @Uldeck",
      quote:
        "Our members are so impressed. It's intuitive. It's clean. It's distraction free. If you're building a community.",
      rating: 5,
    },
    {
      name: "Lithium Frenci",
      role: "Founder @Lineicons",
      quote:
        "Our members are so impressed. It's intuitive. It's clean. It's distraction free. If you're building a community.",
      rating: 5,
    },
  ];

  return (
    <section className="bg-darkBlue py-16">
      <div className="text-center text-amber-300 mb-10">
        <h2 className="text-3xl font-bold">What Our Users Say</h2>
        <p className="text-xl mt-4">
          There are many variations of passages of Lorem Ipsum available but
          the majority have suffered alteration in some form.
        </p>
      </div>

      <div className="flex justify-center space-x-8">
        {testimonials.map((testimonial, index) => (
          <div
            key={index}
            className="bg- p-8 rounded-lg shadow-xl text-center max-w-xs"
          >
            <div className="flex justify-center mb-4">
              <div className="flex items-center space-x-2">
                <div className="text-yellow-400">
                  {"★".repeat(testimonial.rating)}
                </div>
              </div>
            </div>
            <p className="text-lg mb-4">{testimonial.quote}</p>
            <div className="font-semibold text-sm">{testimonial.name}</div>
            <div className="text-gray-500">{testimonial.role}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
