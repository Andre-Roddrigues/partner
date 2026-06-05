export default function TextAreaField({ label, name, required = false, placeholder = "", icon }: any) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center">
        {icon && <span className="mr-1">{icon}</span>}
        {label}
      </label>
      <textarea
        name={name}
        required={required}
        rows={4}
        className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        placeholder={placeholder}
      ></textarea>
    </div>
  );
}