import * as yup from 'yup';

export const userValidationSchema = yup.object().shape({
  username: yup.string().required().min(3).max(50),
  email: yup.string().email().required().max(100),
  password: yup.string().required().min(8)
});

export const validateUser = async (userData) => {
  try {
    await userValidationSchema.validate(userData, { abortEarly: false });
  } catch (err) {
    throw new Error(err.errors);
  }
};
