import ItemModal from "./ItemModal";

function EditItem() {
  return (
    <div>
      <ItemModal isEditing={true} />
    </div>
  );
}

export default EditItem;

export function EditItemRouted() {
  return <EditItem />;
}
