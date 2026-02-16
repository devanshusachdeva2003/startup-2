import React from "react";

function Blog() {
  return (
    <div className="min-h-screen bg-[#0b1220] flex items-center justify-center px-4 py-10">
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        <div className="lg:col-span-2 bg-[#121a2a] rounded-xl p-8 shadow-lg">
          <h1 className="text-white text-3xl font-bold">
            Need Help? Open a Ticket
          </h1>

          <p className="text-gray-300 mt-2">
            Our support team will get back to you ASAP via email.
          </p>

          <form className="mt-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-white text-sm font-medium block mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full bg-[#1b2436] text-white px-4 py-3 rounded-md outline-none border border-transparent focus:border-blue-500"
                />
              </div>

              <div>
                <label className="text-white text-sm font-medium block mb-2">
                  Your Email
                </label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full bg-[#1b2436] text-white px-4 py-3 rounded-md outline-none border border-transparent focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="text-white text-sm font-medium block mb-2">
                Your Message
              </label>
              <textarea
                placeholder="Enter your Message"
                rows={6}
                className="w-full bg-[#1b2436] text-white px-4 py-3 rounded-md outline-none border border-transparent focus:border-blue-500 resize-none"
              />
            </div>

            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md font-semibold transition"
            >
              Submit Ticket
            </button>
          </form>
        </div>

        <div className="bg-[#121a2a] rounded-xl p-8 shadow-lg">
          <h2 className="text-white text-2xl font-bold">
            Subscribe to receive future updates
          </h2>

          <p className="text-gray-400 mt-3 text-sm leading-relaxed">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Maiores
            nulla quis lectus.
          </p>

          <div className="mt-6 border-t border-gray-700 pt-6 space-y-4">
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full bg-[#1b2436] text-white px-4 py-3 rounded-md outline-none border border-transparent focus:border-blue-500"
            />

            <input
              type="email"
              placeholder="Enter your email"
              className="w-full bg-[#1b2436] text-white px-4 py-3 rounded-md outline-none border border-transparent focus:border-blue-500"
            />

            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-md font-semibold transition">
              Subscribe
            </button>

            <p className="text-gray-400 text-xs text-center mt-3">
              No spam guaranteed. So please don’t send any spam mail.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Blog;
