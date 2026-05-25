export default function EditableCell({
  editing,
  value,
  editable,
  onChange
}) {
  return (
    <td>
      {editing && editable ? (
        <input defaultValue={value} onChange={onChange}/>
      ) : (
        value
      )}
    </td>
  );
}