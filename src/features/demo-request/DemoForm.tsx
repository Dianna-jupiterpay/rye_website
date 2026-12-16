import { PHONE_DISPLAY } from '../../data/site';
import type { LocationCount } from '../../types/site';
import { useDemoForm } from './useDemoForm.ts';
import type { DemoField } from './useDemoForm.ts';
import '../../components/Button/Button.css';
import './DemoForm.css';

const LOCATION_OPTIONS: LocationCount[] = ['1', '2–5', '6+'];

interface TextFieldConfig {
  name: DemoField;
  label: string;
  type: 'text' | 'email' | 'tel';
  autoComplete?: string;
}

const ROWS: TextFieldConfig[][] = [
  [
    { name: 'name', label: 'Your name', type: 'text', autoComplete: 'name' },
    { name: 'store', label: 'Store name', type: 'text', autoComplete: 'organization' },
  ],
  [
    { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
    { name: 'phone', label: 'Phone', type: 'tel', autoComplete: 'tel' },
  ],
];

export default function DemoForm() {
  const { values, errors, status, handleChange, handleSubmit } = useDemoForm();

  if (status === 'success') {
    return (
      <div className="demo-form demo-form--done" role="status">
        <h2 className="demo-form__done-title">Thanks, we’ll be in touch.</h2>
        <p className="demo-form__done-text">
          Someone from the Rye team will reach out to confirm a time. Rather talk now? Call{' '}
          <b>{PHONE_DISPLAY}</b>.
        </p>
      </div>
    );
  }

  const fieldId = (name: DemoField) => `demo-${name}`;

  const renderError = (name: DemoField) =>
    errors[name] ? (
      <p className="demo-form__error" id={`${fieldId(name)}-error`}>
        {errors[name]}
      </p>
    ) : null;

  return (
    <form className="demo-form" onSubmit={handleSubmit} noValidate>
      {ROWS.map((row, i) => (
        <div className="demo-form__row" key={i}>
          {row.map((f) => (
            <div className="demo-form__field" key={f.name}>
              <label htmlFor={fieldId(f.name)}>{f.label}</label>
              <input
                id={fieldId(f.name)}
                name={f.name}
                type={f.type}
                autoComplete={f.autoComplete}
                value={values[f.name]}
                onChange={handleChange}
                aria-invalid={Boolean(errors[f.name])}
                aria-describedby={errors[f.name] ? `${fieldId(f.name)}-error` : undefined}
              />
              {renderError(f.name)}
            </div>
          ))}
        </div>
      ))}

      <div className="demo-form__row">
        <div className="demo-form__field">
          <label htmlFor={fieldId('locations')}>Number of locations</label>
          <select
            id={fieldId('locations')}
            name="locations"
            value={values.locations}
            onChange={handleChange}
          >
            {LOCATION_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
        <div className="demo-form__field">
          <label htmlFor={fieldId('currentPos')}>Current POS</label>
          <input
            id={fieldId('currentPos')}
            name="currentPos"
            type="text"
            value={values.currentPos}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="demo-form__field">
        <label htmlFor={fieldId('message')}>Anything we should know? (optional)</label>
        <textarea
          id={fieldId('message')}
          name="message"
          rows={4}
          value={values.message}
          onChange={handleChange}
        />
      </div>

      {status === 'error' && (
        <p className="demo-form__error" role="alert">
          Something went wrong sending your request. Please try again or call {PHONE_DISPLAY}.
        </p>
      )}

      <button type="submit" className="btn btn--primary btn--md demo-form__submit" disabled={status === 'submitting'}>
        {status === 'submitting' ? 'Sending…' : 'Book a demo'}
      </button>
    </form>
  );
}
