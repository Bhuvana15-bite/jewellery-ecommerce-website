import "./LoginPage.css";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
function LoginPage() {
    const navigate = useNavigate();
  return (
    <div className="login-page">
      <h1>SINGAMREDDY</h1>
      <h2>Login to Your Account</h2>

     <form onSubmit={(event) => {
  event.preventDefault();
  navigate("/home");
}}>
         <input
          type="password"
          placeholder="Enter your Password"
          required
        />

        <button type="submit">Login</button>
      </form>

      <p>
  Don't have an account? <Link to="/register">Register</Link>
</p>
    </div>
  );
}

export default LoginPage;