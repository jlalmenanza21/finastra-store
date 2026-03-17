const formatDate = (date: Date) =>
  new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
  }).format(date);

const addDays = (date: Date, days: number) => {
  const nextDate = new Date(date);
  nextDate.setDate(nextDate.getDate() + days);
  return nextDate;
};

const addMonths = (date: Date, months: number) => {
  const nextDate = new Date(date);
  nextDate.setMonth(nextDate.getMonth() + months);
  return nextDate;
};

const addBusinessDays = (date: Date, businessDays: number) => {
  const nextDate = new Date(date);
  let remaining = businessDays;

  while (remaining > 0) {
    nextDate.setDate(nextDate.getDate() + 1);
    const day = nextDate.getDay();

    if (day !== 0 && day !== 6) {
      remaining -= 1;
    }
  }

  return nextDate;
};

export const getShippingEstimateLabel = (shippingInformation: string, baseDate = new Date()) => {
  const normalizedInfo = shippingInformation.trim().toLowerCase();

  if (normalizedInfo.includes('overnight')) {
    return `Get by ${formatDate(addBusinessDays(baseDate, 1))}`;
  }

  const businessDayMatch = normalizedInfo.match(/in (\d+)-(\d+) business days/);

  if (businessDayMatch) {
    const minDays = Number(businessDayMatch[1]);
    const maxDays = Number(businessDayMatch[2]);
    const minDate = addBusinessDays(baseDate, minDays);
    const maxDate = addBusinessDays(baseDate, maxDays);

    return `Get by ${formatDate(minDate)} - ${formatDate(maxDate)}`;
  }

  const weekMatch = normalizedInfo.match(/in (\d+) week/);

  if (weekMatch) {
    const weeks = Number(weekMatch[1]);
    return `Ships by ${formatDate(addDays(baseDate, weeks * 7))}`;
  }

  const monthMatch = normalizedInfo.match(/in (\d+) month/);

  if (monthMatch) {
    const months = Number(monthMatch[1]);
    return `Ships by ${formatDate(addMonths(baseDate, months))}`;
  }

  return shippingInformation;
};
