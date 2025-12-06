import OrderModal2 from "./OrderModal2";

function EditOrder() {
  return (
    <div>
      <OrderModal2 isNewCustomer={false} isEditing={true} />
    </div>
  );
}

export default EditOrder;

export function EditOrderRouted() {
  return <EditOrder />;
}
