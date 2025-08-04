import React, { useEffect, useState } from "react";

interface Subthreadit {
  id: string;
  title: string;
  name: string;
}

interface SearchBarProps {
  defaultValue?: string;
}

const SearchBar: React.FC<SearchBarProps> = ({ defaultValue }) => {
  const [displayValue, setDisplayValue] = useState(defaultValue || ""); // What user sees
  const [actualValue, setActualValue] = useState(""); // The actual ID stored
  const [suggestions, setSuggestions] = useState<Subthreadit[]>([]);
  const [loading, setLoading] = useState(false);

  // Effect to fetch subthreadit ID when defaultValue is provided
  useEffect(() => {
    const fetchDefaultSubthreadit = async () => {
      if (defaultValue && !actualValue) {
        setLoading(true);
        try {
          const response = await fetch(
            `http://localhost:3000/api/subthreadits/name/${encodeURIComponent(
              defaultValue
            )}`
          );
          if (response.ok) {
            const data = await response.json();
            setActualValue(data.data.id);
            setDisplayValue(data.data.title);
          }
        } catch (error) {
          console.error("Error fetching default subthreadit:", error);
        } finally {
          setLoading(false);
        }
      }
    };

    fetchDefaultSubthreadit();
  }, [defaultValue, actualValue]);

  useEffect(() => {
    const fetchSuggestions = async () => {
      if (displayValue.length > 0) {
        setLoading(true);
        try {
          const response = await fetch(
            `http://localhost:3000/api/subthreadits?search=${encodeURIComponent(
              displayValue
            )}`
          );
          if (response.ok) {
            const data = await response.json();
            setSuggestions(data.data);
          }
        } catch (error) {
          console.error("Error fetching suggestions:", error);
        } finally {
          setLoading(false);
        }
      } else {
        setSuggestions([]);
      }
    };

    const debounceTimer = setTimeout(fetchSuggestions, 300);
    return () => clearTimeout(debounceTimer);
  }, [displayValue]);

  //   const handleSubmit = (e: React.FormEvent) => {
  //     e.preventDefault();
  //     // Handle form submission logic here
  //     console.log("Searching for:", title);
  //   };

  return (
    <div className="relative w-full max-w-md">
      {/* Hidden input for the actual ID value */}
      <input type="hidden" name="subthreaditId" value={actualValue} />

      {/* Visible input for display */}
      <input
        type="text"
        name="subthreaditTitle"
        id="subthreaditTitle"
        value={displayValue}
        onChange={(e) => setDisplayValue(e.target.value)}
        placeholder="Select a community*"
        className="w-full border border-gray-200 p-2 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500"
        required
      />

      {/* Suggestions dropdown */}
      {suggestions.length > 0 && (
        <div className="absolute top-full left-0 right-0 bg-white border border-gray-200 rounded-lg mt-1 shadow-lg z-10">
          {suggestions.map((suggestion, index) => (
            <div
              key={index}
              className="p-2 hover:bg-gray-100 cursor-pointer"
              onClick={() => {
                setDisplayValue(suggestion.title); // Show the title to user
                setActualValue(suggestion.id); // Store the ID as the actual value
                setSuggestions([]);
              }}
            >
              t/{suggestion.title}
            </div>
          ))}
        </div>
      )}

      {/* Loading indicator */}
      {loading && (
        <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500"></div>
        </div>
      )}
    </div>
  );
};

export default SearchBar;
