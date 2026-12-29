import React from 'react';
import { render } from '@testing-library/react';
import { Thumbnail } from './Thumbnail';

jest.mock('react-dnd', () => ({ useDrag: () => [{}, jest.fn(), jest.fn()] }));
jest.mock('../Icons', () => ({ Icons: new Proxy({}, { get: () => () => null }) }));
jest.mock('../DisplaySetMessageListTooltip', () => ({
  DisplaySetMessageListTooltip: () => null,
}));
jest.mock('../Tooltip', () => {
  const PassThrough = ({ children }) => children;
  return { Tooltip: PassThrough, TooltipTrigger: PassThrough, TooltipContent: () => null };
});

function renderThumbnail(props) {
  const { container } = render(
    React.createElement(Thumbnail, {
      displaySetInstanceUID: 'seg-1',
      description: 'SEG',
      seriesNumber: 1,
      numInstances: 1,
      modality: 'SEG',
      thumbnailType: 'thumbnailNoImage',
      onClick: jest.fn(),
      onDoubleClick: jest.fn(),
      ...props,
    })
  );
  const isIndicated = Boolean(
    container.querySelector('[data-cy="thumbnail-applicable-indicator"]')
  );
  const tile = container.querySelector('[data-series]');
  return {
    isDimmed: tile.classList.contains('opacity-50'),
    isMarkedShown: Boolean(container.querySelector('.bg-green-500')),
    isIndicated,
  };
}

describe.each(['thumbnails', 'list'])('Thumbnail applicability in the %s preset', viewPreset => {
  it('leaves a display set without a series reference unchanged', () => {
    expect(renderThumbnail({ viewPreset })).toEqual({
      isDimmed: false,
      isMarkedShown: false,
      isIndicated: false,
    });
  });

  it('dims a display set that references another series', () => {
    expect(renderThumbnail({ viewPreset, hasReferencedSeries: true })).toEqual({
      isDimmed: true,
      isMarkedShown: false,
      isIndicated: false,
    });
  });

  it('marks an applicable display set', () => {
    expect(
      renderThumbnail({
        viewPreset,
        hasReferencedSeries: true,
        isApplicableToActiveViewport: true,
      })
    ).toEqual({ isDimmed: false, isMarkedShown: false, isIndicated: true });
  });

  it('does not dim a display set shown on a viewport it does not reference', () => {
    expect(
      renderThumbnail({ viewPreset, hasReferencedSeries: true, isShownInActiveViewport: true })
    ).toEqual({ isDimmed: false, isMarkedShown: true, isIndicated: false });
  });
});
