import { Link } from "react-router-dom";
import { ArrowRight, Shield, DollarSign } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function Landing() {
  const { t } = useTranslation(); // Translation function

  return (
    <>
      {/* Fixed Top Navbar */}
    

      {/* Hero Section */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center px-4 pt-33">
        <h1 className="text-5xl md:text-7xl font-bold">
          {t("landing.title")}
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 max-w-2xl mx-auto mb-12 leading-relaxed pt-5">
          {t("landing.subtitle")}
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            to="/register"
            className="group flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-green-500 to-green-700 text-white rounded-2xl font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300"
          >
            {t("landing.cta")}
            <ArrowRight className="group-hover:translate-x-2 transition-transform" />
          </Link>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mt-32 max-w-6xl w-full">
          <div className="group p-8 bg-white/5 backdrop-blur-lg rounded-3xl border border-white/20 hover:bg-white/10 transition-all">
            <Shield className="w-16 h-16 text-green-400 mx-auto mb-6" />
            <h3 className="text-2xl font-bold mb-4">{t("features.secure.title")}</h3>
            <p>{t("features.secure.desc")}</p>
          </div>

          <div className="group p-8 bg-white/5 backdrop-blur-lg rounded-3xl border border-white/20 hover:bg-white/10 transition-all">
            <DollarSign className="w-16 h-16 text-green-400 mx-auto mb-6" />
            <h3 className="text-2xl font-bold mb-4">{t("features.instant.title")}</h3>
            <p>{t("features.instant.desc")}</p>
          </div>

          <div className="group p-8 bg-white/5 backdrop-blur-lg rounded-3xl border border-white/20 hover:bg-white/10 transition-all">
            <DollarSign className="w-16 h-16 text-green-400 mx-auto mb-6" />
            <h3 className="text-2xl font-bold mb-4">{t("features.transparent.title")}</h3>
            <p>{t("features.transparent.desc")}</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-32 py-10 border-t border-gray-200 text-center text-xs text-gray-500 px-6">
        <p> {t("footer.rights", { year: new Date().getFullYear() })} </p>

        <div className="mt-3 flex justify-center gap-6">
          <Link to="/security" className="hover:text-green-700 transition">
            {t("footer.security")}
          </Link>
          <Link to="/terms" className="hover:text-green-700 transition">
            {t("footer.terms")}
          </Link>
          <Link to="/privacy" className="hover:text-green-700 transition">
            {t("footer.privacy")}
          </Link>
        </div>
      </footer>
    </>
  );
}
