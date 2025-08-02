export const durationFormatter = (seconds: number | string) => {
    const duration = +seconds;

    if (isNaN(duration)) return "NAN";

    const hours = Math.floor(duration / 3600);
    const minutes = Math.floor((duration / 3600 - hours) * 60);

    return `${hours}h ${minutes}m`;
}