type LanguagesDropdownProps = {
  languages: string[];
  selectedLanguage: string;
  setSelectedLanguage: (language: string) => void;
};

export function LanguagesDropdown({
  languages,
  selectedLanguage,
  setSelectedLanguage,
}: LanguagesDropdownProps) {
  return (
    <div className="mb-2 flex justify-end">
      <select
        value={selectedLanguage}
        onChange={(e) => setSelectedLanguage(e.target.value)}
        className="mb-4 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm text-gray-700 outline-none transition-colors focus:border-violet-500 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200"
      >
        {languages.map((language) => (
          <option key={language} value={language}>
            {language}
          </option>
        ))}
      </select>
    </div>
  );
}
