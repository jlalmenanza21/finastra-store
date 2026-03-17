import { getShippingEstimateLabel } from './shippingUtils';

describe('shippingUtils', () => {
  const baseDate = new Date('2026-03-17T10:00:00Z');

  it('formats overnight shipping as a get-by date', () => {
    expect(getShippingEstimateLabel('Ships overnight', baseDate)).toBe('Get by Mar 18');
  });

  it('formats business-day ranges as a get-by window', () => {
    expect(getShippingEstimateLabel('Ships in 3-5 business days', baseDate)).toBe(
      'Get by Mar 20 - Mar 24',
    );
  });

  it('formats weekly shipping as a ships-by date', () => {
    expect(getShippingEstimateLabel('Ships in 1 week', baseDate)).toBe('Ships by Mar 24');
    expect(getShippingEstimateLabel('Ships in 2 weeks', baseDate)).toBe('Ships by Mar 31');
  });

  it('formats monthly shipping as a ships-by date', () => {
    expect(getShippingEstimateLabel('Ships in 1 month', baseDate)).toBe('Ships by Apr 17');
  });

  it('falls back to the original string for unknown formats', () => {
    expect(getShippingEstimateLabel('Ships sometime soon', baseDate)).toBe('Ships sometime soon');
  });
});
