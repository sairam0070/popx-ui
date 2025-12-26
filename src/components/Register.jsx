import { useContext, useState } from "react";
import { UserContext } from "../context/UserContext";

export default function Register({ onSuccess }) {
  const { user, setUser } = useContext(UserContext);
  const [form, setForm] = useState(user);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name) e.name = true;
    if (!form.email) e.email = true;
    if (!form.phone) e.phone = true;
    if (!form.password) e.password = true;
    if (!form.agency) e.agency = true;
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = e => {
    e.preventDefault();
    if (!validate()) return;
    setUser(form);
    onSuccess();
  };

  return (
    <form onSubmit={submit}>
      <h1>Create your PopX account</h1>

      <label>Full Name<span className="required">*</span></label>
      <input onChange={e => setForm({...form, name:e.target.value})}/>
      {errors.name && <div className="error-text">Required</div>}

      <label>Email Address<span className="required">*</span></label>
      <input onChange={e => setForm({...form, email:e.target.value})}/>
      {errors.email && <div className="error-text">Required</div>}

      <label>Phone Number<span className="required">*</span></label>
      <input onChange={e => setForm({...form, phone:e.target.value})}/>
      {errors.phone && <div className="error-text">Required</div>}

      <label>Password<span className="required">*</span></label>
      <input type="password" onChange={e => setForm({...form, password:e.target.value})}/>
      {errors.password && <div className="error-text">Required</div>}

      <label>Company Name</label>
      <input onChange={e => setForm({...form, company:e.target.value})}/>

      <label>Are you an Agency?<span className="required">*</span></label>
      <div className="radio">
        <label><input type="radio" name="agency" onChange={() => setForm({...form, agency:"Yes"})}/> Yes</label>
        <label><input type="radio" name="agency" onChange={() => setForm({...form, agency:"No"})}/> No</label>
      </div>
      {errors.agency && <div className="error-text">Required</div>}

      <button>Create Account</button>
    </form>
  );
}
