"use client";

import {

    BarChart,

    Bar,

    XAxis,

    YAxis,

    ReferenceLine,

    ResponsiveContainer,

    Tooltip

} from "recharts";

interface Props {

    dap: number;

    pruning: number;

    plants: number;

    quality: number;

}

export function IndicatorsChart({

    dap,

    pruning,

    plants,

    quality

}: Props) {

    const data = [

        {

            name: "DAP",

            value: dap,

            target: 13

        },

        {

            name: "Poda",

            value: pruning,

            target: 2.5

        },

        {

            name: "Pl/ha",

            value: plants,

            target: 410

        },

        {

            name: "Calidad",

            value: quality,

            target: 80

        }

    ];

    return (

        <ResponsiveContainer>

            <BarChart data={data}>

                <XAxis dataKey="name" />

                <YAxis />

                <Tooltip />

                <ReferenceLine
                    y={80}
                    stroke="red"
                />

                <Bar
                    dataKey="value"
                    radius={[8, 8, 0, 0]}
                />

            </BarChart>

        </ResponsiveContainer>

    );

}