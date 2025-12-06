import OrderModal2 from "./OrderModal2";

function SubmitAnotherOrder() {
  return (
    <div>
      <OrderModal2 isNewCustomer={false} isEditing={false} />
    </div>
  );
}

export default SubmitAnotherOrder;

export function SubmitAnotherOrderRouted() {
  return <SubmitAnotherOrder />;
}
