export const extractStartTime = (timeRange: string): string => {
  const match = timeRange.match(/^\s*(\d{1,2}:\d{2}\s*[AP]M)/i);
  return match ? match[1] : '';
};
