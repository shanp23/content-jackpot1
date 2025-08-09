'use client';

import React from 'react';
import { HelpCircle } from 'lucide-react';

export interface FormInputProps {
  label: string;
  name: string;
  type?: 'text' | 'email' | 'url' | 'number' | 'date' | 'datetime-local' | 'textarea';
  placeholder?: string;
  required?: boolean;
  tooltip?: string;
  error?: string;
  value?: string | number;
  onChange?: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  className?: string;
  min?: number;
  max?: number;
  step?: number;
  rows?: number;
  inputRef?: React.Ref<HTMLInputElement | HTMLTextAreaElement>;
}

export default function FormInput({
  label,
  name,
  type = 'text',
  placeholder,
  required = false,
  tooltip,
  error,
  value,
  onChange,
  onBlur,
  className = '',
  min,
  max,
  step,
  rows = 3,
  inputRef,
}: FormInputProps) {
  const inputProps: Record<string, unknown> = {
    id: name,
    name,
    placeholder,
    value,
    onChange,
    onBlur,
    className: `input w-full ${error ? 'border-red-500' : ''} ${className}`,
    ...(typeof min === 'number' ? { min } : {}),
    ...(typeof max === 'number' ? { max } : {}),
    ...(typeof step === 'number' ? { step } : {}),
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center">
        <label htmlFor={name} className="label">
          {label}
          {required && <span className="required">*</span>}
        </label>
        {tooltip && (
          <div className="tooltip" title={tooltip}>
            <HelpCircle className="w-3 h-3" />
          </div>
        )}
      </div>
      
      {type === 'textarea' ? (
        <textarea
          {...inputProps}
          rows={rows}
        />
      ) : (
        <input
          {...inputProps}
          type={type}
          ref={inputRef as any}
        />
      )}
      
      {error && (
        <p className="text-sm text-red-500 mt-1">{error}</p>
      )}
    </div>
  );
}
