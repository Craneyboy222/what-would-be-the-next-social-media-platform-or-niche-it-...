export const formatNumber = (number: number, decimals: number = 2): string => {
  try {
    return number.toFixed(decimals);
  } catch (error) {
    console.error('Error formatting number:', error);
    return '0.00';
  }
};

export const formatString = (str: string): string => {
  try {
    return str.trim().toLowerCase();
  } catch (error) {
    console.error('Error formatting string:', error);
    return '';
  }
};