import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
export default function HeroSection() {
  return (
    <section className="hero-shell">
      <div className="mx-auto grid min-h-[500px] max-w-7xl items-center gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[0.86fr_1.14fr] lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="hero-copy"
        >
          <h1>
            Bringing India's Timeless Art & Culture to Your Home
          </h1>
          <p>
            Empowering rural artisans. Preserving heritage. Enriching lives.
          </p>
          <a href="#collections" className="primary-button mt-7">
            Explore All Arts <ArrowRight size={17} />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.1 }}
          className="hero-logo-stage"
        >
          <img src="/logo.jpeg" alt="Shilp Sangam artisan handicraft marketplace" />
        </motion.div>
      </div>
    </section>
  );
}
