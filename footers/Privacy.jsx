import { useTranslation } from "react-i18next";

export default function Privacy() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <section className="max-w-4xl mx-auto px-6 pt-24">
        <h1 className="text-4xl font-semibold tracking-tight mb-8">
          {t("privacy.title")}
        </h1>

        <p className="text-gray-600 mb-6">
          {t("privacy.intro")}
        </p>

        <h2 className="text-xl font-semibold mt-10 mb-3">
          {t("privacy.infoCollectTitle")}
        </h2>
        <p className="text-gray-600">
          {t("privacy.infoCollectText")}
        </p>

        <h2 className="text-xl font-semibold mt-10 mb-3">
          {t("privacy.infoUseTitle")}
        </h2>
        <p className="text-gray-600">
          {t("privacy.infoUseText")}
        </p>

        <h2 className="text-xl font-semibold mt-10 mb-3">
          {t("privacy.dataProtectionTitle")}
        </h2>
        <p className="text-gray-600">
          {t("privacy.dataProtectionText")}
        </p>

        <h2 className="text-xl font-semibold mt-10 mb-3">
          {t("privacy.dataSharingTitle")}
        </h2>
        <p className="text-gray-600">
          {t("privacy.dataSharingText")}
        </p>

        <h2 className="text-xl font-semibold mt-10 mb-3">
          {t("privacy.userResponsibilityTitle")}
        </h2>
        <p className="text-gray-600">
          {t("privacy.userResponsibilityText")}
        </p>

        <p className="text-sm text-gray-500 mt-16">
          {t("privacy.updates")}
        </p>
      </section>

      <footer className="mt-32 py-10 border-t border-gray-200 text-center text-xs text-gray-500 px-6">
        <p>
          © {new Date().getFullYear()} Kings Bank. {t("footer.rights")}
        </p>

        <div className="mt-3 flex justify-center gap-6">
          <a href="/" className="hover:text-green-700 transition">
            {t("nav.home")}
          </a>
          <a href="/terms" className="hover:text-green-700 transition">
            {t("footer.terms")}
          </a>
          <a href="/security" className="hover:text-green-700 transition">
            {t("footer.security")}
          </a>
        </div>
      </footer>
    </div>
  );
}
