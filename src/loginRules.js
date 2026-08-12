import * as yup from 'yup';

export const loginSchema = yup.object().shape({
  username: yup.string().required('Please enter both username and password.'),
  password: yup.string().required('Please enter both username and password.')
});

export const signupSchema = yup.object().shape({
  username: yup.string().required('Please enter both username and password.'),
  password: yup.string()
    .required('Please enter both username and password.')
    .matches(/[A-Z]/, 'Password needs at least 1 capital letter, 1 number, and 1 special character.')
    .matches(/[0-9]/, 'Password needs at least 1 capital letter, 1 number, and 1 special character.')
    .matches(/[^A-Za-z0-9]/, 'Password needs at least 1 capital letter, 1 number, and 1 special character.')
});
