export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-primary text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            About the Institute
          </h1>
          <p className="text-green-100 text-lg max-w-2xl mx-auto">
            Building a generation grounded in knowledge, faith, and noble
            character.
          </p>
        </div>
      </section>

      {/* Vision & Goals */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-primary mb-6">
            Our Vision & Goals
          </h2>
          <div className="prose prose-lg max-w-none text-text-light leading-relaxed space-y-4">
            <p>
              Tarbiya Institute was founded with a clear vision: to establish an
              accessible, authentic, and engaging Islamic learning environment in
              the Twin Cities community. We believe that every Muslim—regardless
              of age or background—deserves the opportunity to study their
              religion under qualified scholarship.
            </p>
            <p>Our goals include:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                Providing systematic Islamic education based on the Quran and
                Sunnah
              </li>
              <li>
                Developing students who embody Islamic values in their daily
                lives
              </li>
              <li>
                Creating a supportive learning community that fosters spiritual
                growth
              </li>
              <li>
                Equipping students with the knowledge to navigate contemporary
                challenges with Islamic wisdom
              </li>
              <li>
                Building a bridge between classical Islamic scholarship and
                modern educational methods
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-16 bg-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-primary mb-6">
            Philosophy of Islamic Education
          </h2>
          <div className="text-text-light leading-relaxed space-y-4 text-lg">
            <p>
              At Tarbiya Institute, we understand that Islamic education is not
              merely the transfer of information—it is the holistic development
              of the human being. The word <em>&quot;Tarbiya&quot;</em> itself
              comes from the Arabic root meaning to nurture, cultivate, and
              raise.
            </p>
            <p>
              Our educational philosophy is rooted in the understanding that true
              Islamic learning transforms both the mind and the heart. We aim to
              produce students who don&apos;t just know about Islam, but who
              live it—embodying the beautiful character that the Prophet Muhammad
              (peace be upon him) exemplified.
            </p>
            <p>
              We emphasize understanding over memorization, application over
              theory, and character development alongside intellectual growth.
              Every lesson is designed to connect students with their Creator and
              inspire them to be beacons of goodness in their communities.
            </p>
          </div>
        </div>
      </section>

      {/* Instructor */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-primary mb-8">
            Instructor Background
          </h2>
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="w-40 h-40 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
              <span className="text-5xl text-primary font-bold">DN</span>
            </div>
            <div className="text-text-light leading-relaxed space-y-4">
              <h3 className="text-2xl font-bold text-primary">Daud Nooh</h3>
              <p className="text-gold font-semibold">
                Graduate of the Islamic University of Madinah — Faculty of
                Da&apos;wah
              </p>
              <p>
                Ustadh Daud Nooh completed his Islamic studies at one of the
                most respected institutions in the Muslim world—the Islamic
                University of Madinah. Specializing in Da&apos;wah (Islamic
                outreach and education), he gained a deep understanding of how
                to convey Islamic knowledge effectively to diverse audiences.
              </p>
              <p>
                His years of study in the blessed city of Madinah, combined with
                practical teaching experience, have equipped him with both the
                scholarly depth and pedagogical skills needed to deliver
                meaningful Islamic education. He is passionate about making
                authentic knowledge accessible and relevant to Muslims living in
                the West.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Importance of Tarbiyah */}
      <section className="py-16 bg-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-primary mb-6">
            The Importance of Tarbiyah
          </h2>
          <div className="text-text-light leading-relaxed space-y-4 text-lg">
            <p>
              <em>Tarbiyah</em>—Islamic character development—is at the core of
              everything we do. In a world filled with competing influences,
              grounding our youth and community members in strong Islamic values
              is more important than ever.
            </p>
            <p>
              The Prophet Muhammad (peace be upon him) said:{" "}
              <strong>
                &quot;I was sent to perfect noble character.&quot;
              </strong>{" "}
              This hadith encapsulates the mission of Tarbiya Institute. We
              don&apos;t just teach subjects—we nurture souls, build
              character, and develop individuals who will be assets to their
              families, communities, and society at large.
            </p>
            <p>
              Through structured learning, mentorship, and a supportive
              environment, we help students develop:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              {[
                "Strong connection with Allah",
                "Love for the Quran and Sunnah",
                "Excellent moral character",
                "Respect for parents and elders",
                "Responsibility and accountability",
                "Community consciousness",
              ].map((item) => (
                <div
                  key={item}
                  className="bg-white rounded-lg p-4 border border-cream-dark"
                >
                  <p className="text-primary font-medium">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
