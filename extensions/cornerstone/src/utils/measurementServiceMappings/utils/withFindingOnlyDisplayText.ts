type DisplayText = { primary?: string[]; secondary?: string[] };
type MappedMeasurement = { displayText?: DisplayText } | null | undefined;

/**
 * Wraps the toMeasurement mapping of an SR subtype tool (SRPoint, SRRectangleROI).
 *
 * These tools draw a finding read from a DICOM SR, so the measurement panel
 * shows the finding and its site only, not the statistics the tool computes
 * from the image. The location line (series and instance) is kept. The
 * statistics stay on the measurement data and in the report.
 */
export default function withFindingOnlyDisplayText<Args extends unknown[]>(
  toMeasurement: (...args: Args) => MappedMeasurement
): (...args: Args) => MappedMeasurement {
  return (...args: Args) => {
    const measurement = toMeasurement(...args);
    if (!measurement?.displayText) {
      return measurement;
    }
    return {
      ...measurement,
      displayText: { ...measurement.displayText, primary: [] },
    };
  };
}
