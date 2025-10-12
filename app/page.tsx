export default function Home() {
  return (
    <main className="font-sans">
      {/* Navigation */}
      <header className="sticky top-0 z-50">
        <div className="padding-global">
          <div className="container-large">
            <div className="flex items-center justify-between py-4">
              <a className="inline-block" href="#">
                <div className="text-[24px] leading-none tracking-tight font-zodiak">KL</div>
              </a>
              <nav className="hidden md:flex items-center gap-6">
                <a className="text-[14px] uppercase" href="#ranch">Ranch life</a>
                <a className="text-[14px] uppercase" href="#about">About us</a>
                <a className="text-[14px] uppercase" href="#events">Events</a>
                <a className="text-[14px] uppercase" href="#features">Directions</a>
                <a className="text-[14px] uppercase" href="#house">Houses</a>
              </nav>
              <a className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-transparent px-4 py-2 text-[14px] uppercase" href="#contact">
                Book a Visit
                <img
                  alt="Kaleo Icon"
                  className="h-4 w-4"
                  src="https://cdn.prod.website-files.com/685077c466f113761c6d796b/6853ff8bb7215267b2f31695_Kaleo_Icon.svg"
                />
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative">
        <div className="padding-global">
          <div className="container-large">
            <div className="min-h-[70vh] grid content-end pb-10">
              <div className="max-w-[960px]">
                <div className="flex items-center gap-3 mb-4">
                  <img
                    src="https://cdn.prod.website-files.com/685077c466f113761c6d796b/6853ff8bb7215267b2f31695_Kaleo_Icon.svg"
                    alt="Kaleo Icon"
                    className="h-8 w-8"
                  />
                  <h1 className="font-zodiak text-[22vw] leading-none tracking-tight">Kaleo</h1>
                </div>
                <p className="text-[16px] max-w-[760px]">
                  Kaleo is a modern ranch retreat designed for quiet escapes, outdoor living, and meaningful gatherings. From scenic views to curated experiences, Kaleo offers a place to slow down, reconnect, and enjoy nature with intention.
                </p>
              </div>
              <a href="#ranch" className="mt-8 text-[14px]">Discover</a>
            </div>
          </div>
        </div>
        {/* Background video */}
        <div className="absolute inset-0 -z-10">
          <video
            className="h-full w-full object-cover"
            autoPlay
            loop
            muted
            playsInline
            poster="https://cdn.prod.website-files.com/685077c466f113761c6d796b%2F6853faef5001118df686eef0_Hero%20video_Compressed-poster-00001.jpg"
          >
            <source src="https://cdn.prod.website-files.com/685077c466f113761c6d796b%2F6853faef5001118df686eef0_Hero%20video_Compressed-transcode.mp4" />
            <source src="https://cdn.prod.website-files.com/685077c466f113761c6d796b%2F6853faef5001118df686eef0_Hero%20video_Compressed-transcode.webm" />
          </video>
          <div className="absolute inset-0 bg-black/10"></div>
        </div>
      </section>
    </main>
  );
}
