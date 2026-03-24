const subjects = [
  {
    title: "Aqidah (Islamic Creed)",
    description:
      "Study the foundational beliefs of Islam including the oneness of Allah (Tawheed), the attributes of Allah, belief in the angels, divine books, prophets, the Day of Judgment, and divine decree. Students develop a clear, authentic understanding of Islamic theology.",
    topics: [
      "Tawheed (Oneness of Allah)",
      "Names and Attributes of Allah",
      "Pillars of Iman",
      "Common misconceptions",
    ],
  },
  {
    title: "Fiqh (Islamic Jurisprudence)",
    description:
      "Learn the practical rulings of Islam covering worship, daily life, and interactions. Students gain confidence in performing their religious obligations correctly and understanding the wisdom behind Islamic rulings.",
    topics: [
      "Purification and Prayer",
      "Fasting and Zakat",
      "Daily life rulings",
      "Contemporary Fiqh issues",
    ],
  },
  {
    title: "Hadith Studies",
    description:
      "Explore the sayings, actions, and approvals of the Prophet Muhammad (peace be upon him). Students study key collections of hadith, learn to appreciate the Prophetic wisdom, and apply these teachings in their daily lives.",
    topics: [
      "Study of key ahadith",
      "Hadith sciences introduction",
      "Practical applications",
      "Prophetic character and conduct",
    ],
  },
  {
    title: "Quran & Tajweed",
    description:
      "Develop proper Quran recitation skills with correct pronunciation (Tajweed) and gain deeper understanding of Quranic meanings. Students learn to connect with the Book of Allah through both recitation and reflection.",
    topics: [
      "Rules of Tajweed",
      "Proper pronunciation (Makharij)",
      "Quran memorization support",
      "Tafseer (Quranic explanation)",
    ],
  },
  {
    title: "Islamic Manners & Character",
    description:
      "Study the beautiful character traits emphasized in Islam and learn how to embody them. From respect for parents to kindness to neighbors, students develop the noble qualities that define a true believer.",
    topics: [
      "Adab (Islamic etiquette)",
      "Rights of parents and family",
      "Community relations",
      "Character of the Prophet (PBUH)",
    ],
  },
];

export default function ProgramsPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-primary text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Programs & Curriculum
          </h1>
          <p className="text-green-100 text-lg max-w-2xl mx-auto">
            A structured, comprehensive Islamic education program designed for
            meaningful learning.
          </p>
        </div>
      </section>

      {/* Schedule */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-cream rounded-xl p-8 text-center">
            <h2 className="text-2xl font-bold text-primary mb-4">
              Class Schedule
            </h2>
            <div className="flex flex-col md:flex-row justify-center gap-8">
              <div>
                <p className="text-text-light text-sm uppercase tracking-wide mb-1">
                  Days
                </p>
                <p className="text-xl font-bold text-primary">
                  Every Weekend
                </p>
              </div>
              <div className="hidden md:block w-px bg-cream-dark" />
              <div>
                <p className="text-text-light text-sm uppercase tracking-wide mb-1">
                  Time
                </p>
                <p className="text-xl font-bold text-primary">
                  9:00 AM – 12:30 PM
                </p>
              </div>
              <div className="hidden md:block w-px bg-cream-dark" />
              <div>
                <p className="text-text-light text-sm uppercase tracking-wide mb-1">
                  Location
                </p>
                <p className="text-xl font-bold text-primary">
                  Twin Cities, MN
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Subjects */}
      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-primary mb-8 text-center">
            Subjects Taught
          </h2>
          <div className="space-y-6">
            {subjects.map((subject, index) => (
              <div
                key={subject.title}
                className="bg-white rounded-xl p-6 md:p-8 shadow-sm border border-cream-dark"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary text-white rounded-lg flex items-center justify-center font-bold flex-shrink-0">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl md:text-2xl font-bold text-primary mb-3">
                      {subject.title}
                    </h3>
                    <p className="text-text-light leading-relaxed mb-4">
                      {subject.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {subject.topics.map((topic) => (
                        <span
                          key={topic}
                          className="bg-cream text-primary text-sm px-3 py-1 rounded-full font-medium"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tuition CTA */}
      <section className="py-16 bg-primary text-white text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-4">Ready to Enroll?</h2>
          <p className="text-green-100 text-lg mb-2">
            Monthly Tuition: <span className="text-gold font-bold">$120</span>{" "}
            per student
          </p>
          <p className="text-green-200 mb-8">
            Automatic monthly payments available for your convenience.
          </p>
          <a
            href="/registration"
            className="inline-block bg-gold text-primary px-8 py-3 rounded-lg text-lg font-bold hover:bg-gold-light transition-colors"
          >
            Register Now
          </a>
        </div>
      </section>
    </>
  );
}
