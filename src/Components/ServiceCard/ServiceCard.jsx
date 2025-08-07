import "./serviceCard.css"
export default function ServiceCard({ icon, title, items }) {
    return (
        <div className="w-91 border border-[#F1F3FA] border-1 rounded-lg">
            <div className=" gap-8 hover:shadow-lg transition-transform transform hover:-translate-y-1 p-6">
                <div className="w-19 h-19 bg-[#138CA1] rounded-xl my-4 m-auto">
                    <img src={icon} className="px-3 py-3" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-center all">{title}</h3>
                <ul className="w-76 h-46 text-lg/7 text-[#556987] my-8 list-disc list-inside space-y-1 all">
                    {items.map((item, e) => (
                        <li key={e}>{item}</li>
                    ))}
                </ul>
            </div>
        </div>
    );
};
