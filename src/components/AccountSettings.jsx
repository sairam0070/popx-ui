import { useContext } from "react";
import { UserContext } from "../context/UserContext";

export default function AccountSettings() {
  const { user } = useContext(UserContext);

  return (
    <>
      <h1>Account Settings</h1>

      <div className="profile">
        <div className="avatar">
          {user.name ? user.name[0] : "U"}
        </div>
        <div>
          <strong>{user.name}</strong>
          <div>{user.email}</div>
        </div>
      </div>

      <p>
        Phone: {user.phone}<br/>
        Company: {user.company || "-"}<br/>
        Agency: {user.agency}
      </p>
    </>
  );
}
