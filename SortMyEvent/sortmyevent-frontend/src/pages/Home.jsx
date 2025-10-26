export default function Home() {
  const cards = [
    { title: "Weddings", desc: "Full planning & coordination" },
    { title: "Corporate", desc: "Conferences, offsites, launches" },
    { title: "Birthdays", desc: "Themes, decor, catering" },
  ];
  const brands = ["Acme Hotels","BrightLights","CaterPro","SoundMax","FloraCo","SnapPix"];

  return (
    <div>
      <section className="bg-gradient-to-br from-indigo-50 to-white">
        <div className="container-px py-16 lg:py-24 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold">Plan perfect events with <span className="text-indigo-600">SortMyEvent</span></h1>
            <p className="mt-4 text-gray-600">Book services, assign vendors, track approvals, and pay securely.</p>
            <div className="mt-6 flex gap-3">
              <a href="/signup" className="btn-primary">Get Started</a>
              <a href="#about" className="btn">Learn more</a>
            </div>
          </div>
          <div className="rounded-xl bg-white shadow p-6">
            <div className="aspect-[16/9] rounded-lg bg-gray-100 grid place-items-center text-gray-500">
              Slideshow: project intro
            </div>
          </div>
        </div>
      </section>

      <section className="container-px py-12">
        <h2 className="text-2xl font-semibold">Events we manage</h2>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map(c => (
            <div key={c.title} className="rounded-xl bg-white border shadow-sm p-5">
              <h3 className="font-semibold">{c.title}</h3>
              <p className="text-sm text-gray-600 mt-2">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white border-y">
        <div className="container-px py-10">
          <h3 className="text-center text-gray-500 text-sm">Trusted by partners</h3>
          <div className="mt-4 overflow-hidden">
            <div className="flex gap-10 whitespace-nowrap animate-[scroll_30s_linear_infinite]">
              {brands.concat(brands).map((b,i)=>(
                <div key={i} className="text-gray-700 font-medium">{b}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="container-px py-16">
        <h2 className="text-2xl font-semibold">About us</h2>
        <p className="mt-2 text-gray-600">We connect customers with vetted vendors, with admin approvals, invoicing and payments.</p>
      </section>

      <section id="contact" className="container-px py-16">
        <h2 className="text-2xl font-semibold">Contact</h2>
        <p className="mt-2 text-gray-600">hello@sortmyevent.example</p>
      </section>
    </div>
  );
}
