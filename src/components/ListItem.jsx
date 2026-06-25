export default function ListItem({icon, title, desc}) {
    return (
        <div className="flex gap-[30px]">
            <div className="w-[70px] h-[70px] bg-[#FE7C0B] rounded-full flex items-center justify-center">
                {icon}
            </div>
            <div className="space-y-2">
                <h3 className="text-[#0E0D0C] text-xl">{title}</h3>
                <p className="text-[#696262] text-lg">{desc}</p>
            </div>
        </div>
    )
}