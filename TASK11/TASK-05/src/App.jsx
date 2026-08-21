import { useReducer } from "react";
import "./App.css";

const initialState = {
  firstName: "",
  lastName: "",
  email: "",
  mobile: "",
  password: "",
  confirmPassword: "",
  dateOfBirth: "",
  gender: "",
  address: "",
  city: "",
  occupation: "",
  errors: {},
  submitted: false,
};

function reducer(state, action) {
  switch (action.type) {
    case "UPDATE_FIELD":
      return {
        ...state,
        [action.field]: action.value,
        errors: {
          ...state.errors,
          [action.field]: "",
        },
        submitted: false,
      };

    case "SUBMIT":
      return {
        ...state,
        errors: action.errors,
        submitted: Object.keys(action.errors).length === 0,
      };

    case "RESET":
      return initialState;

    default:
      return state;
  }
}

function validateForm(formData) {
  const errors = {};

  if (!formData.firstName.trim()) {
    errors.firstName = "First name is required";
  } else if (
    formData.firstName.length < 2 ||
    formData.firstName.length > 30
  ) {
    errors.firstName = "First name must be 2-30 characters";
  }

  if (!formData.lastName.trim()) {
    errors.lastName = "Last name is required";
  } else if (
    formData.lastName.length < 2 ||
    formData.lastName.length > 30
  ) {
    errors.lastName = "Last name must be 2-30 characters";
  }

  if (!formData.email.trim()) {
    errors.email = "Email is required";
  } else if (
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
  ) {
    errors.email = "Enter a valid email address";
  }

  if (!formData.mobile.trim()) {
    errors.mobile = "Mobile number is required";
  } else if (!/^[6-9]\d{9}$/.test(formData.mobile)) {
    errors.mobile = "Enter a valid 10-digit mobile number";
  }

  if (!formData.password) {
    errors.password = "Password is required";
  } else if (formData.password.length < 8) {
    errors.password = "Password must be at least 8 characters";
  } else if (formData.password.length > 20) {
    errors.password = "Password cannot exceed 20 characters";
  }

  if (!formData.confirmPassword) {
    errors.confirmPassword = "Please confirm your password";
  } else if (formData.password !== formData.confirmPassword) {
    errors.confirmPassword = "Passwords do not match";
  }

  if (!formData.dateOfBirth) {
    errors.dateOfBirth = "Date of birth is required";
  }

  if (!formData.gender) {
    errors.gender = "Please select your gender";
  }

  if (!formData.address.trim()) {
    errors.address = "Address is required";
  } else if (formData.address.length < 10) {
    errors.address = "Address must be at least 10 characters";
  }

  if (!formData.city.trim()) {
    errors.city = "City is required";
  } else if (
    formData.city.length < 2 ||
    formData.city.length > 30
  ) {
    errors.city = "City must be 2-30 characters";
  }

  if (!formData.occupation.trim()) {
    errors.occupation = "Occupation is required";
  }

  return errors;
}

function App() {
  const [state, dispatch] = useReducer(reducer, initialState);

  const handleChange = (event) => {
    dispatch({
      type: "UPDATE_FIELD",
      field: event.target.name,
      value: event.target.value,
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const errors = validateForm(state);

    dispatch({
      type: "SUBMIT",
      errors: errors,
    });
  };

  const handleReset = () => {
    dispatch({
      type: "RESET",
    });
  };

  return (
    <div className="app">
      <div className="form-card">

        <div className="form-header">
          <p>CREATE ACCOUNT</p>
          <h1>Registration Form</h1>
          <span>
            Please fill in your details to register.
          </span>
        </div>

        {state.submitted && (
          <div className="success-message">
            Registration successful! 🎉
          </div>
        )}

        <form onSubmit={handleSubmit}>

          {/* First Name */}
          <div className="form-group">
            <label>First Name</label>

            <input
              type="text"
              name="firstName"
              value={state.firstName}
              onChange={handleChange}
              placeholder="Enter first name"
            />

            {state.errors.firstName && (
              <small>{state.errors.firstName}</small>
            )}
          </div>

          {/* Last Name */}
          <div className="form-group">
            <label>Last Name</label>

            <input
              type="text"
              name="lastName"
              value={state.lastName}
              onChange={handleChange}
              placeholder="Enter last name"
            />

            {state.errors.lastName && (
              <small>{state.errors.lastName}</small>
            )}
          </div>

          {/* Email */}
          <div className="form-group">
            <label>Email</label>

            <input
              type="email"
              name="email"
              value={state.email}
              onChange={handleChange}
              placeholder="Enter email address"
            />

            {state.errors.email && (
              <small>{state.errors.email}</small>
            )}
          </div>

          {/* Mobile */}
          <div className="form-group">
            <label>Mobile Number</label>

            <input
              type="text"
              name="mobile"
              value={state.mobile}
              onChange={handleChange}
              placeholder="Enter 10-digit mobile number"
              maxLength="10"
            />

            {state.errors.mobile && (
              <small>{state.errors.mobile}</small>
            )}
          </div>

          {/* Password */}
          <div className="form-group">
            <label>Password</label>

            <input
              type="password"
              name="password"
              value={state.password}
              onChange={handleChange}
              placeholder="Create password"
            />

            {state.errors.password && (
              <small>{state.errors.password}</small>
            )}
          </div>

          {/* Confirm Password */}
          <div className="form-group">
            <label>Confirm Password</label>

            <input
              type="password"
              name="confirmPassword"
              value={state.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm password"
            />

            {state.errors.confirmPassword && (
              <small>{state.errors.confirmPassword}</small>
            )}
          </div>

          {/* Date of Birth */}
          <div className="form-group">
            <label>Date of Birth</label>

            <input
              type="date"
              name="dateOfBirth"
              value={state.dateOfBirth}
              onChange={handleChange}
            />

            {state.errors.dateOfBirth && (
              <small>{state.errors.dateOfBirth}</small>
            )}
          </div>

          {/* Gender */}
          <div className="form-group">
            <label>Gender</label>

            <select
              name="gender"
              value={state.gender}
              onChange={handleChange}
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>

            {state.errors.gender && (
              <small>{state.errors.gender}</small>
            )}
          </div>

          {/* Address */}
          <div className="form-group">
            <label>Address</label>

            <textarea
              name="address"
              value={state.address}
              onChange={handleChange}
              placeholder="Enter your address"
              rows="3"
            ></textarea>

            {state.errors.address && (
              <small>{state.errors.address}</small>
            )}
          </div>

          {/* City */}
          <div className="form-group">
            <label>City</label>

            <input
              type="text"
              name="city"
              value={state.city}
              onChange={handleChange}
              placeholder="Enter city"
            />

            {state.errors.city && (
              <small>{state.errors.city}</small>
            )}
          </div>

          {/* Occupation */}
          <div className="form-group">
            <label>Occupation</label>

            <input
              type="text"
              name="occupation"
              value={state.occupation}
              onChange={handleChange}
              placeholder="Enter occupation"
            />

            {state.errors.occupation && (
              <small>{state.errors.occupation}</small>
            )}
          </div>

          <div className="button-group">

            <button type="submit" className="submit-btn">
              Register
            </button>

            <button
              type="button"
              className="reset-btn"
              onClick={handleReset}
            >
              Reset
            </button>

          </div>

        </form>
      </div>
    </div>
  );
}

export default App;