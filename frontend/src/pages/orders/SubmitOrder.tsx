import OrderModal2 from "./OrderModal2";

function SubmitOrder() {
  return (
    <div>
      <OrderModal2 isNewCustomer={true} isEditing={false} />
    </div>
  );
}

export default SubmitOrder;

export function SubmitOrderRouted() {
  return <SubmitOrder />;
}
