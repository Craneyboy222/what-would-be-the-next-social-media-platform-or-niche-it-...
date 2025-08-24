import { format, parseISO } from 'date-fns';

export const formatDate = (date: Date, dateFormat: string = 'yyyy-MM-dd'): string => {
  try {
    return format(date, dateFormat);
  } catch (error) {
    console.error('Error formatting date:', error);
    return '';
  }
};

export const parseDate = (dateString: string): Date | null => {
  try {
    return parseISO(dateString);
  } catch (error) {
    console.error('Error parsing date:', error);
    return null;
  }
};