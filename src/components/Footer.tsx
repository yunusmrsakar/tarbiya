import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-primary text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-8 h-8 bg-gold rounded-full flex items-center justify-center">
                <span className="text-primary font-bold text-sm">T</span>
              </div>
              <span className="text-lg font-bold">Tarbiya Institute</span>
            </div>
            <p className="text-sm text-green-200 leading-relaxed">
              Nurturing faith, knowledge, and character through authentic Islamic
              education in the Twin Cities, Minnesota.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-gold font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="hover:text-gold transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/programs" className="hover:text-gold transition-colors">
                  Programs
                </Link>
              </li>
              <li>
                <Link href="/registration" className="hover:text-gold transition-colors">
                  Registration
                </Link>
              </li>
              <li>
                <Link href="/payments" className="hover:text-gold transition-colors">
                  Payments
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-gold transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-gold font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-2 text-sm text-green-200">
              <li>Twin Cities, Minnesota</li>
              <li>
                Email:{" "}
                <a
                  href="mailto:info@tarbiyainstitute.org"
                  className="hover:text-gold transition-colors"
                >
                  info@tarbiyainstitute.org
                </a>
              </li>
              <li>
                Phone:{" "}
                <a
                  href="tel:+16125551234"
                  className="hover:text-gold transition-colors"
                >
                  (612) 555-1234
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-green-800 mt-8 pt-8 text-center text-sm text-green-300">
          <p>&copy; {new Date().getFullYear()} Tarbiya Institute. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
