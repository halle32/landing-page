export default function Home() {
  return (
    <main className="bg-gray-50 text-gray-800">
      {/* HERO */}
      <section className="text-center py-20 px-6">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Build Better Products Faster
        </h1>
        <p className="text-lg text-gray-600 mb-6">
          A modern platform to help you manage, analyze, and scale your business.
        </p>
        <button className="bg-blue-600 text-white px-6 py-3 rounded-lg">
          Get Started
        </button>
      </section>

      {/* FEATURES */}
      <section className="grid md:grid-cols-3 gap-6 px-6 py-16 max-w-6xl mx-auto">
        {[
          {
            title: "Fast Performance",
            desc: "Optimized for speed and efficiency.",
          },
          {
            title: "Secure Platform",
            desc: "Your data is safe and encrypted.",
          },
          {
            title: "Easy Integration",
            desc: "Connect with your favorite tools.",
          },
        ].map((feature, i) => (
          <div key={i} className="bg-white p-6 rounded-xl shadow">
            <h3 className="font-semibold text-xl mb-2">
              {feature.title}
            </h3>
            <p className="text-gray-600">{feature.desc}</p>
          </div>
        ))}
      </section>

      {/* PRICING */}
      <section className="bg-white py-16 px-6 text-center">
        <h2 className="text-3xl font-bold mb-10">Pricing</h2>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {[
            { name: "Basic", price: "$0", desc: "For beginners" },
            { name: "Pro", price: "$10/mo", desc: "For professionals" },
            { name: "Enterprise", price: "$50/mo", desc: "For teams" },
          ].map((plan, i) => (
            <div
              key={i}
              className="border p-6 rounded-xl shadow-sm"
            >
              <h3 className="text-xl font-semibold mb-2">
                {plan.name}
              </h3>
              <p className="text-2xl font-bold mb-4">
                {plan.price}
              </p>
              <p className="text-gray-600 mb-4">
                {plan.desc}
              </p>
              <button className="bg-blue-600 text-white px-4 py-2 rounded">
                Choose Plan
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-600 text-white text-center py-16 px-6">
        <h2 className="text-3xl font-bold mb-4">
          Ready to get started?
        </h2>
        <p className="mb-6">
          Join thousands of users building better products.
        </p>
        <button className="bg-white text-blue-600 px-6 py-3 rounded-lg">
          Sign Up Now
        </button>
      </section>

      {/* FOOTER */}
      <footer className="text-center py-6 text-gray-500 text-sm">
        © 2026 Your Company. All rights reserved.
      </footer>
    </main>
  );
}