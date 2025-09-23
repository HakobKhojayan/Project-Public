import "./serviceCard.css"
export default function ServiceCard({ icon, title, items }) {
    return (
        <div className="max-w-91 h-90 max-xxs:h-98 max-xxs:w-85 px-8">
            <div className="border border-[#F1F3FA] border-1 p-4 rounded-lg hover:border-0 hover:scale-110 hover:shadow-lg transition-transform transform hover:-translate-x-2 max-lg:p-2 ">
                <div className="w-19 h-19 bg-[#138CA1] rounded-xl my-4 m-auto">
                    <img src={icon} className="px-3 py-3" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-center all">{title}</h3>
                <ul className="w-76 text-lg/7 font-normal max-xxs:font-light text-[#556987] my-8 list-disc list-inside space-y-1 al">
                    {items.map((item, e) => (
                        <li key={e}>{item}</li>
                    ))}
                </ul>
            </div>
        </div>
    );
};
