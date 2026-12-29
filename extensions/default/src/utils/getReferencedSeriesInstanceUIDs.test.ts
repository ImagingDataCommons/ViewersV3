import getReferencedSeriesInstanceUIDs from './getReferencedSeriesInstanceUIDs';

const SEG_SOP_CLASS_UID = '1.2.840.10008.5.1.4.1.1.66.4';
const CT_SOP_CLASS_UID = '1.2.840.10008.5.1.4.1.1.2';

const segA = {
  Modality: 'SEG',
  SeriesInstanceUID: 'seg-series-a',
  SOPInstanceUID: 'seg-sop-a',
  referencedSeriesInstanceUID: 'ct-a',
};
const segB = {
  Modality: 'SEG',
  SeriesInstanceUID: 'seg-series-b',
  instances: [{ SOPInstanceUID: 'seg-sop-b' }],
  referencedSeriesInstanceUID: 'ct-b',
};
const displaySets = [{ Modality: 'CT', SeriesInstanceUID: 'ct-a' }, segA, segB];

const sr = instance => ({ Modality: 'SR', instance });
const sopReference = (ReferencedSOPInstanceUID, ReferencedSOPClassUID = SEG_SOP_CLASS_UID) => ({
  ReferencedSOPClassUID,
  ReferencedSOPInstanceUID,
});

describe('getReferencedSeriesInstanceUIDs', () => {
  it('returns the series a derived display set names itself', () => {
    expect(getReferencedSeriesInstanceUIDs(segA, displaySets)).toEqual(['ct-a']);
  });

  it('returns nothing for a missing display set, an image or an SR without references', () => {
    expect(getReferencedSeriesInstanceUIDs(undefined, displaySets)).toEqual([]);
    expect(getReferencedSeriesInstanceUIDs(displaySets[0], displaySets)).toEqual([]);
    expect(getReferencedSeriesInstanceUIDs(sr(undefined), displaySets)).toEqual([]);
    expect(getReferencedSeriesInstanceUIDs(sr({}), displaySets)).toEqual([]);
  });

  it.each(['CurrentRequestedProcedureEvidenceSequence', 'PertinentOtherEvidenceSequence'])(
    'resolves an SR through a SEG series listed in %s',
    sequence => {
      const display = sr({
        [sequence]: [{ ReferencedSeriesSequence: [{ SeriesInstanceUID: 'seg-series-a' }] }],
      });
      expect(getReferencedSeriesInstanceUIDs(display, displaySets)).toEqual(['ct-a']);
    }
  );

  it('resolves an SR through a SEG instance, with sequences given as single objects', () => {
    const display = sr({
      CurrentRequestedProcedureEvidenceSequence: {
        ReferencedSeriesSequence: { ReferencedSOPSequence: sopReference('seg-sop-b') },
      },
    });
    expect(getReferencedSeriesInstanceUIDs(display, displaySets)).toEqual(['ct-b']);
  });

  it('resolves an SR through a segment referenced deeper in its content tree', () => {
    const display = sr({
      ContentSequence: [
        { ContentSequence: [{ ReferencedSOPSequence: [sopReference('seg-sop-a')] }] },
      ],
    });
    expect(getReferencedSeriesInstanceUIDs(display, displaySets)).toEqual(['ct-a']);
  });

  it('returns each image series once when an SR cites several segmentations', () => {
    const display = sr({
      ContentSequence: [
        { ReferencedSOPSequence: [sopReference('seg-sop-a')] },
        { ReferencedSOPSequence: [sopReference('seg-sop-b')] },
        { ReferencedSOPSequence: [sopReference('seg-sop-a')] },
      ],
    });
    expect(getReferencedSeriesInstanceUIDs(display, displaySets)).toEqual(['ct-a', 'ct-b']);
  });

  it('ignores references to instances that are not segmentations', () => {
    const display = sr({
      ContentSequence: [{ ReferencedSOPSequence: [sopReference('seg-sop-a', CT_SOP_CLASS_UID)] }],
    });
    expect(getReferencedSeriesInstanceUIDs(display, displaySets)).toEqual([]);
  });

  it('resolves an SR once its segmentation becomes available', () => {
    const display = sr({
      ContentSequence: [{ ReferencedSOPSequence: [sopReference('seg-sop-a')] }],
    });
    expect(getReferencedSeriesInstanceUIDs(display, [])).toEqual([]);
    expect(getReferencedSeriesInstanceUIDs(display, displaySets)).toEqual(['ct-a']);
  });
});
