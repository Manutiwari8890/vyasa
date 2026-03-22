export function FeatureCard({values}){
    return (
        <>
            <div className="bg-orange p-6 border border-gray rounded-3xl group hover:-translate-y-2 min-h-135 relative hover:border-[#1a6b3c59]">
                <p className="text-teal text-xs font-mono mb-5">0{values?.id} / 06</p>
                <div className="bg-teal-dim w-12 h-12 rounded-xl mb-4 content-center group-hover:bg-teal group-hover:text-orange" dangerouslySetInnerHTML={{ __html: values?.svg }}></div>
                <h4 className="text-dark text-base font-semibold mb-2">{values?.title}</h4>
                <p className="text-xs text-teal mb-5 font-mono">{values?.subTitle}</p>
                <p className="text-sm text-muted leading-6 mb-6">{values?.desc}</p>
                {values?.list?.length > 0 &&
                    <ul>
                        {values?.list.map((li) => (
                            <li className="flex gap-2 text-muted text-sm items-center mb-3" key={li}>
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" id="Layer_1" data-name="Layer 1" viewBox="0 0 24 24">
                                    <path d="m19,12c.001.664-.255,1.294-.722,1.766l-3.918,4.081c-.098.102-.229.153-.36.153-.125,0-.249-.046-.347-.14-.199-.19-.205-.508-.014-.707l3.923-4.086c.163-.165.282-.358.355-.567H5.5c-.276,0-.5-.224-.5-.5s.224-.5.5-.5h12.411c-.075-.208-.196-.398-.358-.559l-3.954-4.049c-.193-.197-.189-.514.008-.707.198-.192.515-.189.707.009l3.948,4.043c.469.462.732,1.096.737,1.763Z" fill="currentColor" />
                                </svg>
                                {li}
                            </li>                        
                        ))}
                    </ul>
                }
                <hr className="border-gray my-6" />
                <p className="text-muted text-xs">{values?.tag}</p>
            </div>
        </>
    )
}