export const removeDuplicates = (array: any[]): any[] => {
  try {
    return [...new Set(array)];
  } catch (error) {
    console.error('Error removing duplicates from array:', error);
    return [];
  }
};

export const flattenArray = (array: any[]): any[] => {
  try {
    return array.reduce((acc, val) => acc.concat(Array.isArray(val) ? flattenArray(val) : val), []);
  } catch (error) {
    console.error('Error flattening array:', error);
    return [];
  }
};