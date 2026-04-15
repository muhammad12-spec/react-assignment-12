import { useState } from "react";
import "./index.css";

function App() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    agree: false,
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const validate = (name, value) => {
    let error = "";

    if (name === "name") {
      if (!value) error = "Name is required";
      else if (value.length < 3) error = "Minimum 3 characters";
    }

    if (name === "email") {
      if (!value) error = "Email is required";
      else if (!/\S+@\S+\.\S+/.test(value))
        error = "Enter a valid email";
    }

    if (name === "password") {
      if (!value) error = "Password is required";
      else if (value.length < 6)
        error = "Password must be at least 6 characters";
    }

    if (name === "confirmPassword") {
      if (value !== form.password)
        error = "Passwords do not match";
    }

    if (name === "agree") {
      if (!value) error = "You must accept terms";
    }

    return error;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    const val = type === "checkbox" ? checked : value;

    setForm({ ...form, [name]: val });

    const error = validate(name, val);
    setErrors({ ...errors, [name]: error });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let newErrors = {};

    Object.keys(form).forEach((key) => {
      newErrors[key] = validate(key, form[key]);
    });

    setErrors(newErrors);

    const hasError = Object.values(newErrors).some(
      (err) => err !== ""
    );

    if (!hasError) {
      setSuccess("✅ Registration Successful!");
      setForm({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        agree: false,
      });
    } else {
      setSuccess("");
    }
  };

  const isDisabled =
    Object.values(errors).some((err) => err) ||
    !form.name ||
    !form.email ||
    !form.password ||
    !form.confirmPassword ||
    !form.agree;

  return (
    <div className="container">
      <h2>Registration Form</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
          className={errors.name ? "error" : ""}
        />
        {errors.name && <p>{errors.name}</p>}

        <input
          type="text"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className={errors.email ? "error" : ""}
        />
        {errors.email && <p>{errors.email}</p>}

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          className={errors.password ? "error" : ""}
        />
        {errors.password && <p>{errors.password}</p>}

        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          value={form.confirmPassword}
          onChange={handleChange}
          className={errors.confirmPassword ? "error" : ""}
        />
        {errors.confirmPassword && <p>{errors.confirmPassword}</p>}

        <label>
          <input
            type="checkbox"
            name="agree"
            checked={form.agree}
            onChange={handleChange}
          />
          I agree to terms
        </label>
        {errors.agree && <p>{errors.agree}</p>}

        <button disabled={isDisabled}>Submit</button>
      </form>

      {success && <h3>{success}</h3>}
    </div>
  );
}

export default App;