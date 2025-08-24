export const capitalizeFirstLetter = (string: string): string => {
  try {
    return string.charAt(0).toUpperCase() + string.slice(1);
  } catch (error) {
    console.error('Error capitalizing first letter:', error);
    return '';
  }
};

export const slugify = (text: string): string => {
  try {
    return text
      .toString()
      .toLowerCase()
      .replace(/\s+/g, '-')
      .replace(/[^\w-]+/g, '')
      .replace(/--+/g, '-')
      .replace(/^-+|-+$/g, '');
  } catch (error) {
    console.error('Error slugifying string:', error);
    return '';
  }
};