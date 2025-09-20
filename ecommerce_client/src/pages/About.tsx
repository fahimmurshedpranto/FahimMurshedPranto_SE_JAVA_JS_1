const About = () => {
  return (
    <section className="relative w-full overflow-hidden pt-20 bg-white">
      {/* <!-- Spotlight / Background Gradients --> */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/2 w-[600px] h-[600px] -translate-x-1/2 bg-gradient-radial from-pink-200/10 via-pink-300/5 to-transparent rounded-full"></div>
        <div className="absolute top-1/3 left-1/3 w-[400px] h-[400px] bg-gradient-radial from-purple-200/10 via-purple-300/5 to-transparent rounded-full"></div>
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-gradient-radial from-blue-200/10 via-blue-300/5 to-transparent rounded-full"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 md:px-6">
        {/* <!-- Header Section --> */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gray-800 via-gray-900 to-gray-800 tracking-tight">
            About Us
          </h1>
          <p className="mt-6 text-xl text-gray-600">
            Building the future of web development with beautiful, reusable
            components.
          </p>
        </div>

        {/* <!-- Mission & Vision Section --> */}
        <div className="relative mx-auto mb-24 max-w-7xl grid gap-12 md:grid-cols-2">
          {/* <!-- Mission --> */}
          <div className="group relative block overflow-hidden rounded-2xl border border-gray-200 p-10 bg-gradient-to-br from-white to-gray-50 backdrop-blur-3xl hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
            <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-100 to-purple-50">
              <svg
                className="h-8 w-8 text-purple-600"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
              </svg>
            </div>
            <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-purple-400 mb-4">
              Our Mission
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Our mission is to democratize web development by providing
              high-quality, customizable components that help developers build
              stunning websites quickly and efficiently.
            </p>
          </div>

          {/* <!-- Vision --> */}
          <div className="group relative block overflow-hidden rounded-2xl border border-gray-200 p-10 bg-gradient-to-br from-white to-gray-50 backdrop-blur-3xl hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
            <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-100 to-blue-50">
              <svg
                className="h-8 w-8 text-blue-600"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
              </svg>
            </div>
            <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-400 mb-4">
              Our Vision
            </h2>
            <p className="text-gray-600 leading-relaxed">
              We envision a world where creating beautiful websites is
              accessible to everyone, regardless of their design or development
              experience.
            </p>
          </div>
        </div>

        {/* <!-- Core Values Section --> */}
        <div className="mb-24">
          <div className="mb-12 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gray-800 via-gray-900 to-gray-800">
              Our Core Values
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
              The principles that guide everything we do and every decision we
              make.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {/* <!-- Value 1 --> */}
            <div className="group relative block overflow-hidden rounded-2xl border border-gray-200 p-8 bg-gradient-to-br from-purple-50 to-purple-100 hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-100 text-purple-600">
                {/* <!-- Icon --> */}
                <svg
                  className="h-6 w-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Innovation</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                We constantly push boundaries and explore new possibilities to
                create cutting-edge solutions.
              </p>
            </div>

            {/* <!-- Value 2 --> */}
            <div className="group relative block overflow-hidden rounded-2xl border border-gray-200 p-8 bg-gradient-to-br from-blue-50 to-blue-100 hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
                <svg
                  className="h-6 w-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Collaboration</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                We believe in the power of teamwork and diverse perspectives to
                achieve extraordinary results.
              </p>
            </div>

            {/* <!-- Value 3 --> */}
            <div className="group relative block overflow-hidden rounded-2xl border border-gray-200 p-8 bg-gradient-to-br from-amber-50 to-amber-100 hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-600">
                <svg
                  className="h-6 w-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Excellence</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                We strive for perfection in everything we do, consistently
                delivering high-quality work.
              </p>
            </div>

            {/* <!-- Value 4 --> */}
            <div className="group relative block overflow-hidden rounded-2xl border border-gray-200 p-8 bg-gradient-to-br from-rose-50 to-rose-100 hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-100 text-rose-600">
                <svg
                  className="h-6 w-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Impact</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                We measure our success by the positive difference we make in
                people's lives and businesses.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
