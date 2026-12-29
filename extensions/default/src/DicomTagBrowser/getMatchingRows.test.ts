import { getMatchingRows } from './DicomTagBrowser';

jest.mock('@ohif/core', () => ({ classes: {}, Types: {} }));
jest.mock('@ohif/ui-next', () => ({}));
jest.mock('./DicomTagTable', () => () => null);
jest.mock('./DicomTagBrowser.css', () => ({}));

const row = (uid: string, tag: string, valueRepresentation: string, keyword: string, value?) => ({
  uid,
  tag,
  valueRepresentation,
  keyword,
  value,
  depth: 0,
  isVisible: true,
});

const rows = [
  row('sequence', '(0008,1140)', 'SQ', 'ReferencedImageSequence', ''),
  row('name', '(0010,0010)', 'PN', 'PatientName', 'Doe^Jane'),
  row('noValue', '(0010,0020)', 'LO', 'PatientID'),
];

const matchingUids = (filterValue: string) =>
  getMatchingRows(rows, filterValue).map(({ uid }) => uid);

describe('getMatchingRows', () => {
  it('matches nothing without a search value', () => {
    expect(matchingUids('')).toEqual([]);
  });

  it.each([
    ['tag', '0008,1140', ['sequence']],
    ['value representation', 'pn', ['name']],
    ['keyword', 'PATIENT', ['name', 'noValue']],
    ['value', 'jane', ['name']],
  ])('matches the %s regardless of case, in row order', (_column, filterValue, expected) => {
    expect(matchingUids(filterValue)).toEqual(expected);
  });

  it('returns no rows when nothing matches', () => {
    expect(matchingUids('missing')).toEqual([]);
  });
});
