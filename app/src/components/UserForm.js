import { useEffect, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import TextField from './TextField';
import SelectField from './SelectField';
import Button from './Button';
import { needsDiscipline, validateUser } from '../utils/validation';
import { spacing } from '../theme';

// Options of the two selects
const ROLES = ['Admin', 'Coach', 'Staff', 'Athlete'].map((role) => ({ label: role, value: role }));
const DISCIPLINES = ['100 m', '400 m', '1500 m', 'Marathon', 'Long jump', 'High jump', 'Shot put'].map(
  (discipline) => ({ label: discipline, value: discipline })
);
const FIELDS = [
  'firstName',
  'lastName',
  'email',
  'phone',
  'address',
  'city',
  'postalCode',
  'role',
  'discipline',
];

// The user form shared by S3 (Add user) and S5 (Edit user).
// It holds the values and errors, validates (E1-E4, E13), shows the discipline only for
// Athlete and Coach, and moves the focus to the first field with an error.
// onSubmit(values) returns a Promise of null, or of { field: message } for server errors (E5).
// onDirtyChange(bool) tells the page whether the values differ from the initial ones.
export default function UserForm({
  initialValues,
  submitLabel,
  onSubmit,
  onCancel,
  onDirtyChange,
  saving = false,
}) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const refs = useRef({});

  // Tell the page when the form has changed (typing and deleting again is no change)
  const dirty = FIELDS.some((field) => (values[field] || '') !== (initialValues[field] || ''));
  useEffect(() => {
    onDirtyChange?.(dirty);
  }, [dirty, onDirtyChange]);

  // Change one field and clear its error. Admin and Staff have no discipline, so it is cleared
  const setField = (field, value) => {
    setValues((prev) => {
      const next = { ...prev, [field]: value };
      if (field === 'role' && !needsDiscipline(value)) next.discipline = '';
      return next;
    });
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: null }));
  };

  // Show the errors and focus the first field that has one
  const showErrors = (next) => {
    setErrors(next);
    const first = FIELDS.find((field) => next[field]);
    if (first) refs.current[first]?.focus();
  };

  // Submit: validate first, then let the page save (it may answer with E5)
  const submit = async () => {
    const found = validateUser(values);
    if (Object.keys(found).length > 0) {
      showErrors(found);
      return;
    }
    setErrors({});
    const serverErrors = await onSubmit(values);
    if (serverErrors) showErrors(serverErrors);
  };

  // Props shared by every text field
  const textProps = (field) => ({
    ref: (node) => {
      refs.current[field] = node;
    },
    value: values[field],
    onChangeText: (value) => setField(field, value),
    error: errors[field],
  });

  return (
    <View style={styles.form}>
      {/* Personal data */}
      <TextField
        {...textProps('firstName')}
        label="First name"
        autoCapitalize="words"
        textContentType="givenName"
      />
      <TextField
        {...textProps('lastName')}
        label="Last name"
        autoCapitalize="words"
        textContentType="familyName"
      />
      <TextField
        {...textProps('email')}
        label="Email"
        keyboardType="email-address"
        autoCapitalize="none"
        textContentType="emailAddress"
      />
      <TextField
        {...textProps('phone')}
        label="Mobile phone (optional)"
        keyboardType="phone-pad"
        textContentType="telephoneNumber"
      />

      {/* Address: City and Postal code side by side */}
      <TextField
        {...textProps('address')}
        label="Address"
        autoCapitalize="words"
        textContentType="streetAddressLine1"
      />
      <View style={styles.row}>
        <View style={styles.cell}>
          <TextField
            {...textProps('city')}
            label="City"
            autoCapitalize="words"
            textContentType="addressCity"
          />
        </View>
        <View style={styles.cell}>
          <TextField
            {...textProps('postalCode')}
            label="Postal code"
            keyboardType="number-pad"
            textContentType="postalCode"
          />
        </View>
      </View>

      {/* Role, and discipline only for Athlete and Coach */}
      <SelectField
        ref={(node) => {
          refs.current.role = node;
        }}
        label="Role"
        value={values.role}
        options={ROLES}
        placeholder="Choose a role"
        onChange={(value) => setField('role', value)}
        error={errors.role}
      />
      {needsDiscipline(values.role) ? (
        <SelectField
          ref={(node) => {
            refs.current.discipline = node;
          }}
          label="Discipline"
          value={values.discipline}
          options={DISCIPLINES}
          placeholder="Choose a discipline"
          onChange={(value) => setField('discipline', value)}
          error={errors.discipline}
        />
      ) : null}

      {/* Actions */}
      <View style={styles.actions}>
        <Button label={submitLabel} onPress={submit} loading={saving} />
        <Button label="Cancel" variant="outlined" onPress={onCancel} disabled={saving} />
      </View>
    </View>
  );
}

// Layout of the form
const styles = StyleSheet.create({
  form: {
    gap: spacing.md,
  },
  row: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  cell: {
    flex: 1,
  },
  actions: {
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
});
