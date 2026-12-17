/** @jest-environment jsdom */
// @ts-check
const React = require('react');
const { Classes } = require('@blueprintjs/core');
const { Field, Formik } = require('formik');
const { fireEvent, render, waitFor } = require('@testing-library/react');
const { FormGroup } = require('..');

test('FormGroup passes shouldUpdateDeps to the FastField update callback', () => {
  const shouldUpdate = jest.fn(() => true);
  /** @param {string} currency */
  const form = (currency) =>
    React.createElement(
      Formik,
      { initialValues: { amount: 0 }, onSubmit: () => {} },
      React.createElement(FormGroup, {
        name: 'amount',
        label: `Amount (${currency})`,
        fastField: true,
        shouldUpdate,
        shouldUpdateDeps: { currency },
        children: React.createElement('input', { id: 'amount' }),
      })
    );

  const { getByLabelText, rerender } = render(form('USD'));
  const input = getByLabelText('Amount (USD)');
  rerender(form('EUR'));
  expect(shouldUpdate).toHaveBeenCalledWith(
    expect.objectContaining({ shouldUpdateDeps: { currency: 'EUR' } }),
    expect.objectContaining({ shouldUpdateDeps: { currency: 'USD' } })
  );
  expect(getByLabelText('Amount (EUR)')).toBe(input);
});

test.each([false, true])(
  'FormGroup displays nested validation errors after blur (fastField: %s)',
  async (fastField) => {
    const name = 'contact.email';
    const { getByLabelText, getByText, queryByText } = render(
      React.createElement(
        Formik,
        {
          initialValues: { contact: { email: '' } },
          initialErrors: { contact: { email: 'Email is required' } },
          validate: ({ contact }) =>
            contact.email ? {} : { contact: { email: 'Email is required' } },
          onSubmit: () => {},
        },
        React.createElement(FormGroup, {
          name,
          label: 'Email',
          fastField,
          children: React.createElement(Field, { id: name, name }),
        })
      )
    );

    const input = getByLabelText('Email');
    expect(queryByText('Email is required')).toBeNull();

    fireEvent.blur(input);
    const error = await waitFor(() => getByText('Email is required'));
    expect(error.closest(`.${Classes.INTENT_DANGER}`)).not.toBeNull();

    fireEvent.change(input, { target: { value: 'user@example.com' } });
    await waitFor(() => expect(queryByText('Email is required')).toBeNull());
  }
);
