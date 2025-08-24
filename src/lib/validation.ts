import * as yup from 'yup';

export const userValidationSchema = yup.object().shape({
  username: yup.string().required().max(50),
  email: yup.string().email().required().max(100),
  password: yup.string().required().min(8),
});

export const postValidationSchema = yup.object().shape({
  content: yup.string().required(),
});