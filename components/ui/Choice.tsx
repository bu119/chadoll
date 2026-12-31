import { chipClass } from "@/components/ui/Chip";

type ChoiceProps = {
  name: string;
  value: string;
  current: boolean;
  onChange: (value: string) => void;
  children: string;
};

/** 여럿 중 하나를 고르는 칩 */
export function Choice({ name, value, current, onChange, children }: ChoiceProps) {
  return (
    <label className={`${chipClass(current)} cursor-pointer has-focus-visible:outline-2`}>
      <input type="radio" name={name} value={value} checked={current} onChange={() => onChange(value)} className="sr-only" />
      {children}
    </label>
  );
}
