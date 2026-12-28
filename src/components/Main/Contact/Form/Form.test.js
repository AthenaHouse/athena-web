import { fireEvent, render, screen } from '@testing-library/react';
import '../../../../i18n';
import Form from './Form.jsx';

jest.mock('react-google-recaptcha', () => {
  const { forwardRef } = require('react');
  return forwardRef(() => <div data-testid="recaptcha" />);
});

test('does not call the API until reCAPTCHA is solved', () => {
  global.fetch = jest.fn();
  render(<Form />);

  fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'a@b.pl' } });
  fireEvent.change(screen.getByLabelText(/temat/i), { target: { value: 'Hi' } });
  fireEvent.change(screen.getByLabelText(/treść/i), { target: { value: 'Hello' } });
  fireEvent.click(screen.getByRole('button', { name: /wyślij/i }));

  expect(screen.getByRole('status')).toHaveTextContent(/nie jesteś robotem/i);
  expect(global.fetch).not.toHaveBeenCalled();
});
