import * as yup from "yup";

export const contactValidation = yup.object().shape({
  name: yup.string().required("name is required"),
  email: yup.string().email("required").required("email is required"),
  message: yup.string().required("message is required"),
});
