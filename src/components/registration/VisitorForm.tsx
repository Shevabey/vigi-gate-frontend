// =============================================================
// components/registration/VisitorForm.tsx
// =============================================================
// Responsibility:
//   Visitor registration form using React Hook Form.
//   Handles validation, submission state, and success toast.
//   Fields: Name, NIK, Destination, Photo URL (optional).
// =============================================================

import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { UserPlus, User, CreditCard, MapPin, Camera, AlertCircle } from 'lucide-react';
import { visitorApi } from '../../api/visitorApi';
import type { RegisterVisitorForm } from '../../types';

interface VisitorFormProps {
  onSuccess?: () => void;
}

export default function VisitorForm({ onSuccess }: VisitorFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RegisterVisitorForm>({ mode: 'onBlur' });

  const onSubmit = async (data: RegisterVisitorForm) => {
    try {
      const visitor = await visitorApi.registerVisitor(data);
      toast.success(
        `${visitor.name} registered — Risk: ${visitor.riskStatus}`,
        { duration: 4000 }
      );
      reset();
      onSuccess?.();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Registration failed');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">

      {/* Name */}
      <Field label="Full Name" icon={User} required error={errors.name?.message}>
        <input
          {...register('name', {
            required: 'Full name is required',
            minLength: { value: 2, message: 'Name must be at least 2 characters' },
            maxLength: { value: 100, message: 'Name must be under 100 characters' },
          })}
          type="text"
          placeholder="e.g. Budi Santoso"
          className={fieldClass(!!errors.name)}
        />
      </Field>

      {/* NIK */}
      <Field label="NIK (National ID)" icon={CreditCard} required error={errors.nik?.message}>
        <input
          {...register('nik', {
            required: 'NIK is required',
            pattern: {
              value: /^[0-9]{16}$/,
              message: 'NIK must be exactly 16 digits',
            },
          })}
          type="text"
          inputMode="numeric"
          placeholder="16-digit National ID Number"
          maxLength={16}
          className={fieldClass(!!errors.nik)}
        />
      </Field>

      {/* Destination */}
      <Field label="Destination" icon={MapPin} required error={errors.destination?.message}>
        <input
          {...register('destination', {
            required: 'Destination is required',
            maxLength: { value: 150, message: 'Destination must be under 150 characters' },
          })}
          type="text"
          placeholder="e.g. HR Department — Floor 3"
          className={fieldClass(!!errors.destination)}
        />
      </Field>

      {/* Photo URL (optional) */}
      <Field label="Photo URL" icon={Camera} error={errors.photoUrl?.message} hint="Optional">
        <input
          {...register('photoUrl', {
            pattern: {
              value: /^(https?:\/\/).+/,
              message: 'Must be a valid URL starting with http:// or https://',
            },
          })}
          type="url"
          placeholder="https://storage.example.com/photo.jpg"
          className={fieldClass(!!errors.photoUrl)}
        />
      </Field>

      {/* Submit */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl
          bg-accent hover:bg-accent-dim text-white font-medium text-sm
          transition-all disabled:opacity-60 disabled:cursor-not-allowed
          shadow-glow hover:shadow-none"
      >
        <UserPlus className="w-4 h-4" />
        {isSubmitting ? 'Registering…' : 'Register Visitor'}
      </button>
    </form>
  );
}

// ── Sub-components ────────────────────────────────────────────

interface FieldProps {
  label: string;
  icon: React.ElementType;
  required?: boolean;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}

function Field({ label, icon: Icon, required, hint, error, children }: FieldProps) {
  return (
    <div>
      <label className="flex items-center gap-1.5 text-xs font-display tracking-widest text-text-secondary uppercase mb-2">
        <Icon className="w-3 h-3" />
        {label}
        {required && <span className="text-risk-red">*</span>}
        {hint && <span className="normal-case tracking-normal font-body text-text-muted ml-auto">{hint}</span>}
      </label>
      {children}
      {error && (
        <p className="flex items-center gap-1 mt-1.5 text-xs text-risk-red">
          <AlertCircle className="w-3 h-3 flex-shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}

function fieldClass(hasError: boolean) {
  return `w-full px-4 py-2.5 rounded-lg border text-sm text-text-primary bg-surface-muted
    placeholder:text-text-muted outline-none transition-all
    ${hasError
      ? 'border-risk-red/50 focus:border-risk-red focus:ring-1 focus:ring-risk-red/20'
      : 'border-surface-border focus:border-accent/60 focus:ring-1 focus:ring-accent/20'
    }`;
}
