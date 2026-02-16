interface MathInputProps {
  label: string;
  explanation?: string;
  value: string | number;
  onChange: (val: string) => void;
  placeholder?: string;
  error?: string | null;
  type?: "text" | "number";
  italicLabel?: boolean;
}

export default function MathInput({
  label,
  explanation,
  value,
  onChange,
  placeholder,
  error,
  type = "text",
  italicLabel = false
}: MathInputProps) {
  return (
    <div className="flex flex-col gap-1 mb-6">
      <div className="flex items-center gap-2 text-base">
        <label className={`text-gray-800 ${italicLabel ? 'font-serif italic' : ''}`}>
          {label} =
        </label>
        <div className="relative">
          <input
            type={type}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className={`border rounded px-3 py-1 font-serif text-gray-800 
              focus:outline-none focus:ring-1 focus:ring-gray-400 w-64 shadow-sm transition-all
              ${error ? 'border-red-500 ring-1 ring-red-200' : 'border-gray-300'}`}
          />
        <label className={`text-xs text-gray-800/50`}>
          {explanation}
        </label>
          {error && (
            <p className="absolute text-red-500 text-xs top-full mt-1 w-64 animate-pulse">
              {error}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}