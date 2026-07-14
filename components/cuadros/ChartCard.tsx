interface Props {
    title: string;
    children: React.ReactNode;
}

export function ChartCard({ title, children }: Props) {
    return (
        <div className="rounded-xl border bg-white p-6 shadow-sm">
            <h2 className="mb-6 text-lg font-semibold">
                {title}
            </h2>

            <div className="h-80">
                {children}
            </div>
        </div>
    );
}