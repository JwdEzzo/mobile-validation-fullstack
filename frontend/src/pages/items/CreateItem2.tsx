import ItemModal from "./ItemModal";

function CreateItem2() {
  return (
    <div>
      <ItemModal isEditing={false} />
    </div>
  );
}

export default CreateItem2;

export function CreateItem2Routed() {
  return <CreateItem2 />;
}
