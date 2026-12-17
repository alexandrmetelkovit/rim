import type { ChangeEvent, ComponentType, SVGProps } from 'react';
import { classNames } from '@/shared/lib';
import { SearchClearIcon } from '@/assets';
import './TextInput.scss';

interface TextInputProps {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  variant?: 'bordered' | 'underlined';
  size?: 'small' | 'medium';
  placeholder?: string;
  LeftIcon?: ComponentType<SVGProps<SVGSVGElement>>;
  className?: string;
}

export const TextInput = ({
  id,
  value,
  variant = 'bordered',
  size = 'medium',
  placeholder,
  onChange,
  LeftIcon,
  className
}: TextInputProps) => {
  const handleChangeValue = (event: ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.value);
  };

  const handleClearInput = () => {
    onChange('');
  };

  return (
    <div
      className={classNames(
        'text-input',
        `text-input_${variant}`,
        `text-input_${size}`,
        className
      )}
    >
      {LeftIcon && (
        <LeftIcon
          className='text-input__icon'
          aria-hidden='true'
        />
      )}
      <input
        id={id}
        type='text'
        autoComplete='off'
        value={value}
        placeholder={placeholder}
        onChange={handleChangeValue}
        className={classNames(
          'text-input__field',
          `text-input__field_${variant}`,
          `text-input__field_${size}`
        )}
      />

      {value.length > 0 && LeftIcon && (
        <button
          type='button'
          onClick={handleClearInput}
          className='text-input__clear-button'
          aria-label='Clear input'
        >
          <SearchClearIcon
            className='text-input__clear'
            aria-hidden='true'
          />
        </button>
      )}
    </div>
  );
};
