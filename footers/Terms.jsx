import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function Terms() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <section className="max-w-4xl mx-auto px-6 pt-24">
        <h1 className="text-4xl font-semibold tracking-tight mb-8">
          {t("terms.title")}
        </h1>

        <p className="text-gray-600 mb-6">
          {t("terms.intro")}
        </p>

        <h2 className="text-xl font-semibold mt-10 mb-3">
          {t("terms.useOfServicesTitle")}
        </h2>
        <p className="text-gray-600">
          {t("terms.useOfServicesText")}
        </p>

        <h2 className="text-xl font-semibold mt-10 mb-3">
          {t("terms.accountResponsibilityTitle")}
        </h2>
        <p className="text-gray-600">
          {t("terms.accountResponsibilityText")}
        </p>

        <h2 className="text-xl font-semibold mt-10 mb-3">
          {t("terms.transactionsTitle")}
        </h2>
        <p className="text-gray-600">
          {t("terms.transactionsText")}
        </p>

        <h2 className="text-xl font-semibold mt-10 mb-3">
          {t("terms.serviceAvailabilityTitle")}
        </h2>
        <p className="text-gray-600">
          {t("terms.serviceAvailabilityText")}
        </p>

        <h2 className="text-xl font-semibold mt-10 mb-3">
          {t("terms.liabilityTitle")}
        </h2>
        <p className="text-gray-600">
          {t("terms.liabilityText")}
        </p>

        <p className="text-sm text-gray-500 mt-16">
          {t("terms.updates")}
        </p>
      </section>
      
      <footer className="mt-32 py-10 border-t border-gray-200 text-center text-xs text-gray-500 px-6">
        <p>
          © {new Date().getFullYear()} Kings Bank. {t("footer.rights")}
        </p>

        <div className="mt-3 flex justify-center gap-6">
          <a href="/" className="hover:text-green-700 transition">
            {t("footer.home")}
          </a>
          <a href="/security" className="hover:text-green-700 transition">
            {t("footer.security")}
          </a>
          <a href="/privacy" className="hover:text-green-700 transition">
            {t("footer.privacy")}
          </a>
        </div>
      </footer>
    </div>
  );
}
