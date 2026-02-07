import { ShieldCheck, Lock, Eye, Server } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

export default function Security() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Header */}
      <section className="max-w-5xl mx-auto px-6 pt-24 text-center">
        <ShieldCheck className="w-14 h-14 text-green-600 mx-auto mb-4" />

        <h1 className="text-4xl md:text-5xl font-semibold tracking-tight">
          {t("security.title")}
        </h1>

        <p className="mt-6 text-lg text-gray-600 max-w-3xl mx-auto">
          {t("security.intro")}
        </p>
      </section>

      {/* Security Principles */}
      <section className="max-w-6xl mx-auto px-6 mt-24 grid md:grid-cols-2 gap-16">
        <div>
          <Lock className="w-10 h-10 text-green-600 mb-4" />
          <h3 className="text-xl font-semibold mb-3">
            {t("security.dataProtectionTitle")}
          </h3>
          <p className="text-gray-600 leading-relaxed">
            {t("security.dataProtectionText")}
          </p>
        </div>

        <div>
          <Eye className="w-10 h-10 text-green-600 mb-4" />
          <h3 className="text-xl font-semibold mb-3">
            {t("security.accountMonitoringTitle")}
          </h3>
          <p className="text-gray-600 leading-relaxed">
            {t("security.accountMonitoringText")}
          </p>
        </div>

        <div>
          <Server className="w-10 h-10 text-green-600 mb-4" />
          <h3 className="text-xl font-semibold mb-3">
            {t("security.secureInfraTitle")}
          </h3>
          <p className="text-gray-600 leading-relaxed">
            {t("security.secureInfraText")}
          </p>
        </div>

        <div>
          <ShieldCheck className="w-10 h-10 text-green-600 mb-4" />
          <h3 className="text-xl font-semibold mb-3">
            {t("security.controlledTxTitle")}
          </h3>
          <p className="text-gray-600 leading-relaxed">
            {t("security.controlledTxText")}
          </p>
        </div>
      </section>

      {/* Security Commitment */}
      <section className="max-w-4xl mx-auto px-6 mt-32">
        <div className="border border-gray-200 rounded-2xl p-8 bg-gray-50">
          <h4 className="text-sm font-semibold text-gray-900 mb-3">
            {t("security.commitmentTitle")}
          </h4>

          <p className="text-sm text-gray-600 leading-relaxed">
            {t("security.commitmentText")}
          </p>

          <p className="text-sm text-gray-600 leading-relaxed mt-4">
            {t("security.userResponsibility")}
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-32 py-10 border-t border-gray-200 text-center text-xs text-gray-500 px-6">
        <p> {t("footer.rights", { year: new Date().getFullYear() })} </p>

        <div className="mt-3 flex justify-center gap-6">
          <Link to="/Home" className="hover:text-green-700 transition">
            {t("footer.home")}
          </Link>
          <Link to="/terms" className="hover:text-green-700 transition">
            {t("footer.terms")}
          </Link>
          <Link to="/privacy" className="hover:text-green-700 transition">
            {t("footer.privacy")}
          </Link>
        </div>
      </footer>
    </div>
  );
}
