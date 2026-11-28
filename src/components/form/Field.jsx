/**
 * Accessible form field: label, control, hint and error wired together with
 * htmlFor / aria-describedby / aria-invalid. Styles: .field-* in index.css.
 *
 * <Field id="email" label="Email" error={errors.email} hint="…">
 *   {(props) => <input type="email" {...props} />}
 * </Field>
 */
const Field = ({ id, label, required = false, hint, error, className = '', children }) => {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;

  return (
    <div className={className}>
      <label htmlFor={id} className="field-label">
        {label}
        {!required && <span className="field-optional">(optional)</span>}
      </label>
      {children({
        id,
        name: id,
        className: 'field-input',
        required,
        'aria-invalid': error ? 'true' : undefined,
        'aria-describedby': describedBy,
      })}
      {hint && !error && <p id={hintId} className="field-hint">{hint}</p>}
      {error && <p id={errorId} className="field-error">{error}</p>}
    </div>
  );
};

export default Field;
