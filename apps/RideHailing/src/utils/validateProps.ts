import { AppProps } from "../App";

export const validateProps = (props: AppProps) => {
  const { name, contact, email } = props;

  if (!name || name.trim().length === 0) {
    return {
      success: false,
      message: "Name is required",
    };
  }

  if (!contact || isNaN(contact) || contact.toString().length !== 10) {
    return {
      success: false,
      message: "Contact must be a valid number with at least 10 digits",
    };
  }

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return {
      success: false,
      message: "Email is not valid",
    };
  }


  return {
    success: true,
    message: "All required props are valid",
  };
};
