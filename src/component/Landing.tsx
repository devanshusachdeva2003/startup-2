import React from 'react'
import Hero from "./Hero";
import Testimonials from "./Testimonial";
import Ie from "./Iframe";
import Mainfeature from "./Mainfeature";
import Blog from "./Blog";


const Landing = () => {
  return (
    <>
      <main>
        <Hero />

        
        <section className="py-20">
          <div className="max-w-6xl mx-auto px-6 text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-white">
              We are ready to help
            </h1>

            <p className="text-gray-300 mt-4 max-w-2xl mx-auto">
              There are many variations of passages of Lorem Ipsum available but
              the majority have suffered alteration in some form.
            </p>

            <div className="flex justify-center mt-10">
              <Ie />
            </div>
          </div>
        </section>

        <Mainfeature />
        <Blog />

        <Testimonials />
      </main>
      

    </>
  )
}

export default Landing