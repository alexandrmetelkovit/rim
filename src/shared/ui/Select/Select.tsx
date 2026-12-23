import { type ComponentType, useEffect, useRef, useState } from 'react';
import { classNames } from '@/shared/lib';
import { ArrowDown } from '@/assets';
import './Select.scss';

export interface Option<T> {
  label: string;
  value: T;
}

export interface DefaultOptionComponentProps<T> {
  option: Option<T>;
}

type SelectSize = 'small' | 'medium';

interface SelectProps<T> {
  options: Option<T>[];
  value: T | null;
  onChange: (value: T) => void;
  placeholder?: string;
  size?: SelectSize;
  OptionComponent?: ComponentType<DefaultOptionComponentProps<T>>;
  className?: string;
}

const DefaultOptionComponent = <T,>({
  option
}: DefaultOptionComponentProps<T>) => {
  return <span>{option?.label}</span>;
};

export const Select = <T,>({
  options,
  value,
  onChange,
  placeholder,
  size = 'medium',
  OptionComponent = DefaultOptionComponent,
  className
}: SelectProps<T>) => {
  const [isOpen, setIsOpen] = useState(false);
  const componentRef = useRef<HTMLDivElement | null>(null);

  const selectedOption = options.find((option) => option.value === value);

  const toggleSelect = () => {
    setIsOpen((prev) => !prev);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        componentRef.current &&
        !componentRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('click', handleClickOutside);

    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const handleChangeOptions = (newValue: T) => {
    onChange(newValue);
    setIsOpen(false);
  };

  return (
    <div
      className={classNames('select', `select_${size}`, className)}
      ref={componentRef}
    >
      <button
        type='button'
        onClick={toggleSelect}
        className={classNames('select__button', `select__button_${size}`)}
      >
        <span className={classNames('select__title', `select__title_${size}`)}>
          {selectedOption ? (
            <OptionComponent option={selectedOption} />
          ) : (
            placeholder
          )}
        </span>

        <ArrowDown
          className={classNames('select__arrow', `select__arrow_${size}`, {
            select__arrow_open: isOpen
          })}
        />
      </button>

      {isOpen && (
        <ol className={classNames('select__list', `select__list_${size}`)}>
          {options.map((option) => (
            <li
              key={String(option.value)}
              className={classNames('select__item', `select__item_${size}`)}
              onClick={() => handleChangeOptions(option.value)}
            >
              <OptionComponent option={option} />
            </li>
          ))}
        </ol>
      )}
    </div>
  );
};
