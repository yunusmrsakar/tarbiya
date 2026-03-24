import Link from "next/link";

const highlights = [
  {
    title: "Aqidah & Fiqh",
    description:
      "Comprehensive study of Islamic creed and jurisprudence rooted in authentic sources.",
    icon: "📖",
  },
  {
    title: "Quran & Tajweed",
    description:
      "Learn to recite the Quran with proper pronunciation and understanding.",
    icon: "🕌",
  },
  {
    title: "Hadith Studies",
    description:
      "Study the Prophetic traditions and their practical applications in daily life.",
    icon: "📚",
  },
  {
    title: "Islamic Character",
    description:
      "Develop noble manners and character traits inspired by the Sunnah.",
    icon: "🌟",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-primary text-white pattern-bg">
        <div className="absolute inset-0 bg-primary/90" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-block bg-gold/20 text-gold px-4 py-1 rounded-full text-sm font-medium mb-6">
              Weekend Islamic Education in the Twin Cities
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Nurturing Faith,
              <br />
              <span className="text-gold">Knowledge & Character</span>
            </h1>
            <p className="text-lg md:text-xl text-green-100 mb-8 leading-relaxed">
              Tarbiya Institute is dedicated to providing authentic Islamic
              education that builds a strong foundation of faith, understanding,
              and righteous character for students of all ages.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/registration"
                className="bg-gold text-primary px-8 py-3 rounded-lg text-lg font-bold hover:bg-gold-light transition-colors"
              >
                Register Now
              </Link>
              <Link
                href="/programs"
                className="border-2 border-white/30 px-8 py-3 rounded-lg text-lg font-medium hover:bg-white/10 transition-colors"
              >
                View Programs
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
              Our Mission
            </h2>
            <p className="text-lg text-text-light leading-relaxed">
              Tarbiya Institute strives to cultivate a generation grounded in
              Islamic knowledge, guided by the Quran and Sunnah, and committed
              to excellence in character. We provide a structured weekend
              learning environment where students develop their understanding of
              Islam and grow in their relationship with Allah.
            </p>
          </div>
        </div>
      </section>

      {/* Program Highlights */}
      <section className="py-16 md:py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              What We Teach
            </h2>
            <p className="text-text-light text-lg">
              A comprehensive curriculum rooted in authentic Islamic scholarship
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow border border-cream-dark"
              >
                <div className="text-3xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold text-primary mb-2">
                  {item.title}
                </h3>
                <p className="text-text-light text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Instructor Section */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-8">
            <div className="w-32 h-32 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-4xl text-primary font-bold">DN</span>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-primary mb-2">
                Meet the Instructor
              </h2>
              <h3 className="text-xl text-gold font-semibold mb-4">
                Daud Nooh
              </h3>
              <p className="text-text-light leading-relaxed">
                A graduate of the prestigious{" "}
                <strong>Islamic University of Madinah</strong>, Faculty of
                Da&apos;wah, Ustadh Daud Nooh brings years of dedicated Islamic
                scholarship and teaching experience. His approach combines
                authentic knowledge with practical application, making Islamic
                learning accessible and meaningful for students at every level.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Schedule Highlight */}
      <section className="py-16 md:py-20 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Weekend Classes
          </h2>
          <p className="text-green-100 text-lg mb-2">Every Weekend</p>
          <p className="text-gold text-2xl font-bold mb-8">
            9:00 AM – 12:30 PM
          </p>
          <p className="text-green-100 mb-8">Twin Cities, Minnesota</p>
          <Link
            href="/registration"
            className="inline-block bg-gold text-primary px-8 py-3 rounded-lg text-lg font-bold hover:bg-gold-light transition-colors"
          >
            Register Now
          </Link>
        </div>
      </section>

      {/* Tuition Section */}
      <section className="py-16 md:py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Tuition
          </h2>
          <div className="bg-white rounded-xl p-8 max-w-md mx-auto shadow-sm border border-cream-dark">
            <p className="text-5xl font-bold text-primary mb-2">$120</p>
            <p className="text-text-light text-lg mb-6">
              per student / month
            </p>
            <p className="text-sm text-text-light mb-6">
              Convenient automatic monthly payments available via credit card or
              bank transfer.
            </p>
            <Link
              href="/payments"
              className="inline-block bg-primary text-white px-6 py-3 rounded-lg font-bold hover:bg-primary-dark transition-colors"
            >
              Set Up Payment
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
