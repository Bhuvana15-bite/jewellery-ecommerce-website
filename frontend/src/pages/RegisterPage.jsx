import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import "./RegisterPage.css";
function RegisterPage() {
    const navigate = useNavigate();
  return (
    <div className="register-page">
      <h1>SINGAMREDDY</h1>
      <h2>Create Your Account</h2>

      <form onSubmit={(event) => {
  event.preventDefault();
  navigate("/home");
}}>

        <input
          type="email"
          placeholder="Enter Your Email"
          required
        />
          <input
          type="password"
          placeholder="Create Password"
          required
        />

        <input
          type="password"
          placeholder="Confirm Password"
          required
        />

        <button type="submit">Register</button>
      </form>

      <p>
  Already have an account? <Link to="/login">Login</Link>
</p>
    </div>
  );
}
export default RegisterPage;