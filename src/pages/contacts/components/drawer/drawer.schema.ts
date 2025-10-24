import type { Rule } from "antd/es/form";

export const schema = () => {
  const first_name: Rule[] = [
    { required: true, message: "First name is required" },
    { min: 2, message: "First name must be at least 2 characters" },
  ];

  const last_name: Rule[] = [
    { required: true, message: "Last name is required" },
    { min: 2, message: "Last name must be at least 2 characters" },
  ];

  const email: Rule[] = [
    { required: true, message: "Email is required" },
    { type: "email", message: "Invalid email address" },
  ];

  return { first_name, last_name, email };
};
