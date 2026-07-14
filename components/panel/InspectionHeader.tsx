interface Props {

    campo: string;
    lote: string;
    especie: string;
    year: number;
    parcel: number;
    area: number;

}


export function InspectionHeader({
    campo,
    lote,
    especie,
    year,
    parcel,
    area

}: Props) {


    return (

        <div className="space-y-2">


            <h1 className="text-3xl font-bold">
                Control de Calidad de Poda
            </h1>


            <p className="text-muted-foreground">
                {campo}
            </p>


            <div className="
                flex
                flex-wrap
                gap-4
                text-sm
                ">


                <span>
                    Lote:
                    <strong className="ml-1">
                        {lote}
                    </strong>
                </span>


                <span>
                    Especie:
                    <strong className="ml-1">
                        {especie}
                    </strong>
                </span>


                <span>
                    Año:
                    <strong className="ml-1">
                        {year}
                    </strong>
                </span>


                <span>
                    Parcela:
                    <strong className="ml-1">
                        {parcel}
                    </strong>
                </span>


                <span>
                    Área:
                    <strong className="ml-1">
                        {area} m²
                    </strong>
                </span>


            </div>


        </div>

    )

}