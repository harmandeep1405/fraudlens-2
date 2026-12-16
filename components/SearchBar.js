// Controlled input: the parent page owns the text, this component only displays it.
export default function SearchBar({ value, onChange }) {
  return (
    <label className="field grow">
      Search by merchant, city or account
      <input type="search" value={value} onChange={(e) => onChange(e.target.value)} placeholder="e.g. Toronto" />
    </label>
  );
}
