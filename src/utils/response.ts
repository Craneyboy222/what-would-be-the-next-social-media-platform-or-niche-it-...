export const successResponse = (res, data, message = 'Success') => {
  return res.status(200).json({ message, data });
};

export const errorResponse = (res, error, message = 'Error') => {
  return res.status(500).json({ message, error });
};

export const notFoundResponse = (res, message = 'Not Found') => {
  return res.status(404).json({ message });
};