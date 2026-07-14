export function isCertified(

    quality: number,

    plantsPerHa: number,

    pruningHeight: number

) {

    return (

        quality >= 80 &&

        plantsPerHa >= 410 &&

        pruningHeight >= 2.5

    );

}