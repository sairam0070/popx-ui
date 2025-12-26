export default function Landing({ goCreate, goLogin }) {
  return (
    <>
      <h1>Welcome to PopX</h1>
      <p>Your account management app</p>

      <button onClick={goCreate}>Create Account</button>
      <button className="secondary" onClick={goLogin}>
        Already Registered? Login
      </button>
    </>
  );
}
