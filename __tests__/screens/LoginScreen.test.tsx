import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';
import { Alert } from 'react-native';
import LoginScreen from '../../src/screens/LoginScreen';

describe('LoginScreen suits', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('check is test is present in the scren or not', () => {
    const { getByText, getByPlaceholderText } = render(<LoginScreen />);

    expect(getByText('Login!')).toBeTruthy();
    expect(getByPlaceholderText('Email')).toBeTruthy();
    expect(getByPlaceholderText('Password')).toBeTruthy();
  });

  it('show alert if feild are empty', () => {
    const alertSpy = jest.spyOn(Alert, 'alert');

    const { getByTestId } = render(<LoginScreen />);
    fireEvent.press(getByTestId('submit-button'));

    expect(alertSpy).toHaveBeenCalledWith(
      'Error',
      'Email and Password are required',
    );
  });

  it('shows alert if email format is invalid', () => {
    const alertSpy = jest.spyOn(Alert, 'alert');

    const { getByTestId } = render(<LoginScreen />);
    fireEvent.changeText(getByTestId('email-input'), 'invalidEmail');
    fireEvent.changeText(getByTestId('password-input'), '123456');
    fireEvent.press(getByTestId('submit-button'));

    expect(alertSpy).toHaveBeenCalledWith('Error', 'Invalid email format');
  });

  it('show success alert on valid input', () => {
    const alertSpy = jest.spyOn(Alert, 'alert');

    const { getByTestId } = render(<LoginScreen />);
    fireEvent.changeText(getByTestId('email-input'), 'test@example.com');
    fireEvent.changeText(getByTestId('password-input'), 'password123');
    fireEvent.press(getByTestId('submit-button'));

    expect(alertSpy).toHaveBeenCalledWith('Success', 'Logged in successfully');
  });
});
