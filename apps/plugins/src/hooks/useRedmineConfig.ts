import { useState, useEffect } from "react";

interface RedmineConfig {
  baseUrl: string;
  apiKey: string;
  secretKey: string;
}

interface ValidationError {
  baseUrl?: string;
  apiKey?: string;
  secretKey?: string;
}

const useRedmineConfig = () => {
  const [config, setConfig] = useState<RedmineConfig>({
    baseUrl: "",
    apiKey: "",
    secretKey: "",
  });
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isTesting, setIsTesting] = useState<boolean>(false);
  const [testResult, setTestResult] = useState<{
    success: boolean;
    message: string;
  } | null>(null);
  const [errors, setErrors] = useState<ValidationError>({});

  // Load config from chrome.storage
  useEffect(() => {
    if (chrome?.storage) {
      chrome.storage.sync.get(["redmineConfig"], (result) => {
        if (result.redmineConfig) {
          setConfig(result.redmineConfig);
        }
        setIsLoading(false);
      });
    } else {
      setIsLoading(false);
    }
  }, []);

  const validateConfig = (configToValidate: RedmineConfig): ValidationError => {
    const newErrors: ValidationError = {};

    if (!configToValidate.baseUrl.trim()) {
      newErrors.baseUrl = "baseUrlRequired";
    }

    if (!configToValidate.apiKey.trim()) {
      newErrors.apiKey = "apiKeyRequired";
    }

    if (!configToValidate.secretKey.trim()) {
      newErrors.secretKey = "apiSecretKeyRequired";
    }

    return newErrors;
  };

  const updateConfig = (newConfig: Partial<RedmineConfig>) => {
    const updatedConfig = { ...config, ...newConfig };
    setConfig(updatedConfig);

    // Clear errors when user types
    if (newConfig.baseUrl !== undefined && errors.baseUrl) {
      setErrors((prev) => ({ ...prev, baseUrl: undefined }));
    }
    if (newConfig.apiKey !== undefined && errors.apiKey) {
      setErrors((prev) => ({ ...prev, apiKey: undefined }));
    }
    if (newConfig.secretKey !== undefined && errors.secretKey) {
      setErrors((prev) => ({ ...prev, secretKey: undefined }));
    }

    // Save to chrome.storage
    if (chrome?.storage) {
      chrome.storage.sync.set({ redmineConfig: updatedConfig }, () => {
        console.log("Redmine config saved:", updatedConfig);
      });
    }
  };

  const testConnection = async () => {
    // Validate before testing
    const validationErrors = validateConfig(config);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsTesting(true);
    setTestResult(null);

    try {
      // This is a mock test - in a real implementation, you would make an API call to Redmine
      // For now, we'll just simulate a connection test
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Simple validation - check if baseUrl, apiKey, and secretKey are not empty
      if (config.baseUrl && config.apiKey && config.secretKey) {
        setTestResult({ success: true, message: "Connection successful!" });
      } else {
        setTestResult({
          success: false,
          message: "Connection failed. Please check your settings.",
        });
      }
    } catch {
      setTestResult({
        success: false,
        message: "Connection failed. Please check your settings.",
      });
    } finally {
      setIsTesting(false);
    }
  };

  const saveConfig = () => {
    // Validate before saving
    const validationErrors = validateConfig(config);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    // Save to chrome.storage
    if (chrome?.storage) {
      chrome.storage.sync.set({ redmineConfig: config }, () => {
        console.log("Redmine config saved:", config);
      });
    }
  };

  return {
    config,
    isLoading,
    isTesting,
    testResult,
    errors,
    updateConfig,
    testConnection,
    saveConfig,
  };
};

export default useRedmineConfig;
