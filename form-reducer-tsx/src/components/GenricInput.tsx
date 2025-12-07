type Props<T extends string | number> = {
  label: string;
  value: T;
  onChange: (val: T) => void;
};

export function GenericInput<T extends string | number>({
  label,
  value,
  onChange,
}: Props<T>) {
  return (
    <div>
      <label>{label}</label>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value as T)}
        style={{ marginLeft: "10px" }}
      />
    </div>
  );
}