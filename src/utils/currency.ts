export const formatCurrency = (amount: number, currency: string = 'USD'): string => {
  try {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount);
  } catch (error) {
    console.error('Error formatting currency:', error);
    return '$0.00';
  }
};

export const convertCurrency = (amount: number, rate: number): number => {
  try {
    return amount * rate;
  } catch (error) {
    console.error('Error converting currency:', error);
    return 0;
  }
};