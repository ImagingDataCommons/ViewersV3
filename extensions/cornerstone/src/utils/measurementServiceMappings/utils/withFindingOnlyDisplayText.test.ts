import withFindingOnlyDisplayText from './withFindingOnlyDisplayText';

describe('withFindingOnlyDisplayText', () => {
  it('drops the statistics and keeps the location line', () => {
    const toMeasurement = jest.fn(() => ({
      uid: 'a',
      label: 'Lesion',
      displayText: { primary: ['762 mm²', 'Max: 254 HU'], secondary: ['S: 2 I: 55'] },
      data: { area: 762 },
    }));

    const measurement = withFindingOnlyDisplayText(toMeasurement)('annotation');

    expect(toMeasurement).toHaveBeenCalledWith('annotation');
    expect(measurement).toEqual({
      uid: 'a',
      label: 'Lesion',
      displayText: { primary: [], secondary: ['S: 2 I: 55'] },
      data: { area: 762 },
    });
  });

  it('passes through a measurement without display text', () => {
    expect(withFindingOnlyDisplayText(() => null)()).toBeNull();
    expect(withFindingOnlyDisplayText(() => ({}))()).toEqual({});
  });
});
