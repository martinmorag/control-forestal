interface StatusCardProps {
    certified: boolean;
    quality: number;
    plantsPerHa: number;
    pruningHeight: number;
}

function EvaluationRow({
    title,
    value,
    target,
    unit,
}: {
    title: string;
    value: number;
    target: number;
    unit: string;
}) {
    const passed = value >= target;
    const difference = Math.abs(target - value);

    return (
        <div className="rounded-xl border p-5">

            <div className="flex items-center justify-between">

                <h3 className="text-lg font-semibold">
                    {title}
                </h3>

                <span
                    className={`rounded-full px-3 py-1 text-sm font-semibold ${passed
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                >
                    {passed ? "Cumple" : "No cumple"}
                </span>

            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-2">

                <div>
                    <p className="text-sm text-gray-500">
                        Valor obtenido
                    </p>

                    <p className="mt-1 text-2xl font-bold">
                        {value.toFixed(1)} {unit}
                    </p>
                </div>

                <div>
                    <p className="text-sm text-gray-500">
                        Objetivo
                    </p>

                    <p className="mt-1 text-2xl font-bold">
                        ≥ {target} {unit}
                    </p>
                </div>

            </div>

            <div
                className={`mt-5 rounded-lg p-4 text-sm ${passed
                        ? "bg-green-50 text-green-700"
                        : "bg-red-50 text-red-700"
                    }`}
            >
                {passed ? (
                    <>
                        Esta métrica cumple con el estándar de certificación.
                    </>
                ) : (
                    <>
                        Faltan{" "}
                        <strong>
                            {difference.toFixed(1)} {unit}
                        </strong>{" "}
                        para alcanzar el valor mínimo requerido.
                    </>
                )}
            </div>

        </div>
    );
}

export function StatusCard({
    certified,
    quality,
    plantsPerHa,
    pruningHeight,
}: StatusCardProps) {

    return (

        <section className="rounded-2xl border bg-white shadow-sm">

            <div
                className={`rounded-t-2xl p-6 ${certified
                        ? "bg-green-100 text-green-900"
                        : "bg-red-100 text-red-900"
                    }`}
            >
                <h2 className="text-2xl font-bold">
                    Estado de Certificación
                </h2>

                <p className="mt-2 text-lg">

                    {certified
                        ? "✔ La inspección cumple con todos los requisitos de certificación."
                        : "✖ La inspección todavía no cumple con todos los requisitos de certificación."}

                </p>

            </div>

            <div className="space-y-6 p-6">

                <EvaluationRow
                    title="Altura promedio de poda"
                    value={pruningHeight}
                    target={2.5}
                    unit="m"
                />

                <EvaluationRow
                    title="Plantas podadas por hectárea"
                    value={plantsPerHa}
                    target={410}
                    unit="pl/ha"
                />

                <EvaluationRow
                    title="Calidad de poda"
                    value={quality}
                    target={80}
                    unit="%"
                />

            </div>

        </section>

    );
}