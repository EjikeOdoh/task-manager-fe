export default function Input({label, placeholder, type, value, onChange}) {
    return (
        <div className="flex items-center">
            <label className="min-w-24 font-semibold text-xl">{label}</label>
            <input 
            placeholder={placeholder} 
            type={type}
            className="flex-1 border border-blue-100 h-12 rounded-sm pl-5"
            value={value}
            onChange={onChange}
            />
        </div>
    )
}