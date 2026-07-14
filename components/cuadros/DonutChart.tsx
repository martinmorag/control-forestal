"use client";

import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    ResponsiveContainer
} from "recharts";

const COLORS = [
    "#2E7D32",
    "#F9A825",
    "#C62828"
];

interface Props {
    a: number;
    b: number;
    c: number;
}

export function DonutChart({
    a,
    b,
    c
}: Props) {

    const data = [
        { name: "A", value: a },
        { name: "B", value: b },
        { name: "C", value: c }
    ];

    return (

        <ResponsiveContainer>

            <PieChart>

                <Pie
                    data={data}
                    dataKey="value"
                    innerRadius={70}
                    outerRadius={100}
                >

                    {data.map((_, index) => (

                        <Cell
                            key={index}
                            fill={COLORS[index]}
                        />

                    ))}

                </Pie>

                <Tooltip />

            </PieChart>

        </ResponsiveContainer>

    );

}