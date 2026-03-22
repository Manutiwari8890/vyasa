export function ServiceCard({values}){
    return (
        <>
            <div className="px-8 py-10 bg-oranger group hover:bg-surface">
                <div className="icon w-11 h-11 rounded-xl bg-teal-dim mb-4 content-center group-hover:bg-teal group-hover:text-orange" dangerouslySetInnerHTML={{ __html: values?.svg }} >
                </div>
                <h4 className="text-base font-semibold text-dark mb-3">{values?.title}</h4>
                <p className="text-xs text-teal font-mono mb-3">{values?.subTitle}</p>
                <p className="text-muted text-sm leading-6">{values?.desc}</p>
            </div>
        </>
    )
}