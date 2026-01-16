export type DistanceSystem = 'metric' | 'imperial';

export interface FormatDistanceOptions {
  system?: DistanceSystem;
}

export const formatDistance = (
  meters: number,
  { system = 'metric' }: FormatDistanceOptions = {}
): string => {
  if (!Number.isFinite(meters) || meters < 0) meters = Math.max(0, Number(meters) || 0);

  const fmt = (val: number, fractionDigits: number) => {
    try {
      return new Intl.NumberFormat(undefined, {
        minimumFractionDigits: fractionDigits,
        maximumFractionDigits: fractionDigits,
      }).format(val);
    } catch {
      return fractionDigits > 0 ? val.toFixed(fractionDigits) : String(Math.round(val));
    }
  };

  if (system === 'imperial') {
    const feet = meters * 3.28084;
    if (feet < 1000) return `${fmt(feet, 0)} ft`;
    const miles = meters / 1609.344;
    return `${fmt(miles, miles < 10 ? 1 : 0)} mi`;
  }

  if (meters < 1000) return `${fmt(meters, 0)} m`;
  const km = meters / 1000;
  return `${fmt(km, km < 10 ? 1 : 0)} km`;
};
