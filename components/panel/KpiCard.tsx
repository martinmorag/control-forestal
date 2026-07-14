interface KpiCardProps {
    title: string;
    value: string;
    description?: string;
}


export function KpiCard({
    title,
    value,
    description
}: KpiCardProps) {


    return (

        <div
            className="
            rounded-xl
            border
            bg-white
            p-6
            shadow-sm
            "
                >

            <p className="text-sm text-muted-foreground">
                {title}
            </p>


            <h2 className="
                mt-2
                text-3xl
                font-bold
                tracking-tight
                ">
                {value}
            </h2>


            {
                description &&
                <p className="text-xs text-muted-foreground mt-2">
                    {description}
                </p>
            }


        </div>

    )

}