"use client";

import {

    LineChart,

    Line,

    ResponsiveContainer,

    XAxis,

    YAxis,

    Tooltip

} from "recharts";

export function TrendChart({

    data

}: {

    data: any[]

}) {

    return (

        <ResponsiveContainer>

            <LineChart
                data={data}
            >

                <XAxis
                    dataKey="date"
                />

                <YAxis />

                <Tooltip />

                <Line

                    type="monotone"

                    dataKey="quality"

                    strokeWidth={3}

                />

            </LineChart>

        </ResponsiveContainer>

    );

}