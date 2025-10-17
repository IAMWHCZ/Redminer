import useTranslation from "../hooks/useTranslation";
import useRedmineConfig from "../hooks/useRedmineConfig";

const Background = () => {
  const { t, language, changeLanguage } = useTranslation();
  const { config, updateConfig, testConnection, isTesting, testResult } =
    useRedmineConfig();

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    changeLanguage(e.target.value);
  };

  const handleBaseUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    updateConfig({ baseUrl: e.target.value });
  };

  const handleApiKeyChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    updateConfig({ apiKey: e.target.value });
  };

  const handleSecretKeyChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    updateConfig({ secretKey: e.target.value });
  };

  const handleSave = () => {
    // Save configuration
    console.log("Saving configuration:", config);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800">{t("app.title")}</h1>
          <span className="text-sm text-gray-500">{t("app.version")}</span>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            {t("settings.language")}
          </label>
          <select
            value={language}
            onChange={handleLanguageChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="en">English</option>
            <option value="zh">中文</option>
          </select>
        </div>

        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">
            {t("settings.redmine.title")}
          </h2>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {t("settings.redmine.baseUrl")}
            </label>
            <input
              type="text"
              value={config.baseUrl}
              onChange={handleBaseUrlChange}
              placeholder={t("settings.redmine.baseUrlPlaceholder")}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {t("settings.redmine.apiKey")}
            </label>
            <input
              type="password"
              value={config.apiKey}
              onChange={handleApiKeyChange}
              placeholder={t("settings.redmine.apiKeyPlaceholder")}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {t("settings.redmine.secretKey")}
            </label>
            <input
              type="password"
              value={config.secretKey}
              onChange={handleSecretKeyChange}
              placeholder={t("settings.redmine.secretKeyPlaceholder")}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {testResult && (
            <div
              className={`mb-4 p-3 rounded-md ${testResult.success ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}
            >
              {testResult.success
                ? t("settings.redmine.connectionSuccess")
                : t("settings.redmine.connectionError")}
            </div>
          )}

          <div className="flex space-x-3">
            <button
              onClick={testConnection}
              disabled={isTesting}
              className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500 disabled:opacity-50"
            >
              {isTesting ? "Testing..." : t("settings.redmine.test")}
            </button>

            <button
              onClick={handleSave}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {t("settings.redmine.save")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Background;
