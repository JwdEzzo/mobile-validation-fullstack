import LoginModal from "./LoginModal";

function CustomerLoginPage2() {
  return (
    <div>
      <LoginModal isCustomer={true} />
    </div>
  );
}

export default CustomerLoginPage2;

export function CustomerLoginPage2Routed() {
  return (
    <div>
      <CustomerLoginPage2 />
    </div>
  );
}
