import { Search, X } from "lucide-react";

interface ISearchBar {
    value: string,
    onChange: (query: string) => void
}

export const SearchBar = ({ value, onChange }:ISearchBar) => {
    return (
      <div className="relative w-full max-w-md">
        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
          <Search className="w-4 h-4 text-gray-400" />
        </div>
  
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="block w-full pl-10 pr-10 py-2.5 text-sm text-gray-900 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
          placeholder="Поиск по названию..."
        />
  
        {value && (
          <button
            onClick={() => onChange("")}
            className="absolute inset-y-0 right-0 flex items-center pr-3 hover:text-gray-600 text-gray-400"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    );
  };