import LoginModal from "./LoginModal";

function ManagerLoginPage2() {
  return (
    <div>
      <LoginModal isCustomer={false} />
    </div>
  );
}

export default ManagerLoginPage2;

export function ManagerLoginPage2Routed() {
  return (
    <div>
      <ManagerLoginPage2 />
    </div>
  );
}
