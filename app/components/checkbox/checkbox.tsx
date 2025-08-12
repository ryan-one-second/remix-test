import clsx from "clsx";

interface Props {
  label: string
  checked: boolean;
  loading?: boolean;
  className?: string;
  color?:
  | "checkbox-neutral"
  | "checkbox-primary"
  | "checkbox-secondary"
  | "checkbox-accent"
  | "checkbox-info"
  | "checkbox-success"
  | "checkbox-warning"
  | "checkbox-error"
  | "";
  size?:
  | "checkbox-xs"
  | "checkbox-sm"
  | "checkbox-md"
  | "checkbox-lg"
  | "checkbox-xl";
  disabled?: boolean;
  onChange: (value: boolean) => void;
}

export default function CheckBox(props: Props) {
  const { label, className, color, size, disabled, checked, onChange } = props;
  return (
    <label className="label">
      <input
        type="checkbox"
        className={clsx(
          "checkbox",
          color ?? "checkbox-primary",
          className,
          size
        )}
        checked={checked}
        disabled={disabled}
        onChange={e => onChange(e.target.checked)}
      />
      <span className="text-base-content">{label}</span>
    </label>
  );
}
