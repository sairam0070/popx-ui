export default function Login({ onSuccess }) {
  return (
    <>
      <h1>Sign in to your PopX account</h1>

      <label>Email Address<span className="required">*</span></label>
      <input placeholder="Enter email address" />

      <label>Password<span className="required">*</span></label>
      <input type="password" placeholder="Enter password" />

      <button onClick={onSuccess}>Login</button>
    </>
  );
}
