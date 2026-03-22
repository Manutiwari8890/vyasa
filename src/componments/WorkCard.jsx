export function WorkCard({values}){
    return (
        <>
            <div className="text-center group">
                <div className="icon w-17 h-17 mx-auto bg-surface border border-gray rounded-full content-center relative mb-5 group-hover:border-teal group-hover:-translate-y-2" dangerouslySetInnerHTML={{ __html: values?.svg }}>
                </div>
                <h5 className="text-dark font-semibold text-sm">{values?.title}</h5>
                <p className="text-xs text-teal font-mono mt-1">{values?.desc}</p>
            </div>
        </>
    )
}