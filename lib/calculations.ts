export function average(values: number[]) {

    if (values.length === 0)
        return 0;


    return values.reduce(
        (sum, value) => sum + value,
        0
    ) / values.length;

}



export function calculatePlantsPerHa(
    pruned: number,
    total: number,
    area: number
) {

    if (total === 0)
        return 0;


    return (
        (pruned / total)
        *
        (10000 / area)
    );

}



export function calculateQuality(
    trees: {
        quality: string | null
    }[]
) {

    const pruned =
        trees.filter(
            tree => tree.quality
        );


    const qualityA =
        pruned.filter(
            tree => tree.quality === "A"
        ).length;


    if (pruned.length === 0)
        return 0;


    return (
        qualityA / pruned.length
    ) * 100;

}