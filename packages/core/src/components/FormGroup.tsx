import React from 'react';
import type { FieldProps } from 'formik';
import {
  FormGroup as BPFormGroup,
  Intent,
  type FormGroupProps as BPFormGroupProps,
} from '@blueprintjs/core';
import { Field, type FieldBaseProps } from './FieldBase';

export interface FormGroupProps
  extends BPFormGroupProps,
    Pick<
      FieldBaseProps,
      'name' | 'fastField' | 'shouldUpdate' | 'shouldUpdateDeps' | 'validate'
    > {
  children: React.ReactElement;
}

interface FieldToFormGroupProps
  extends BPFormGroupProps,
    Pick<FieldBaseProps, 'shouldUpdate' | 'shouldUpdateDeps'>,
    Pick<FieldProps, 'field' | 'form'> {}

const FieldToFormGroup = ({
  field,
  form,
  shouldUpdate,
  shouldUpdateDeps,
  ...props
}: FieldToFormGroupProps) => {
  const { touched, error } = form.getFieldMeta(field.name);
  const showError = touched && !!error;

  return (
    <BPFormGroup
      labelFor={field.name}
      intent={showError ? Intent.DANGER : Intent.NONE}
      helperText={showError ? error : ''}
      {...props}
    />
  );
};

/**
 * Form group.
 * @param   {FormGroupProps}
 * @returns {React.JSX}
 */
export function FormGroup(props: FormGroupProps): JSX.Element {
  return <Field {...props} component={FieldToFormGroup} />;
}
