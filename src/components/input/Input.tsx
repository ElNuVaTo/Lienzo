import { useId, useState } from 'react';
import type { ChangeEvent } from 'react';

type InputProps = {
  label?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
};

const Input = ({ label = 'Empty', defaultValue = '', onChange }: InputProps) => {
  const id = useId();
  const [value, setValue] = useState(defaultValue);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setValue(event.target.value);
    onChange?.(event.target.value);
  };

  return (
    <div className="float-label-input">
      <input
        id={id}
        type="text"
        value={value}
        placeholder=" "
        onChange={handleChange}
      />
      <label htmlFor={id}>{label}</label>
    </div>
  );
};

export default Input;
