import UserFooter from "./UserFooter";
import UserHeader from "./UserHeader";

function UserLayout({ children, user }) {
  return (
    <>
      <UserHeader user={user} />
      {children}
      <UserFooter />
    </>
  );
}

export default UserLayout;
