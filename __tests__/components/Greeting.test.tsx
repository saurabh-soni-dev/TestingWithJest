import { render, fireEvent } from '@testing-library/react-native';
import Greeting from '../../src/components/Greeting';

describe('Greeting component suite cases', () => {
  test('renders greeting with name', () => {
    const { getByTestId } = render(<Greeting name="Nishant" />);
    expect(getByTestId('greeting-text')).toHaveTextContent('Hello Nishant!');
  });

  test('shows response text after button click', () => {
    const { getByTestId, getByText, queryByTestId } = render(
      <Greeting name="Nishant" />,
    );
    expect(queryByTestId('response-text')).toBeNull();

    fireEvent.press(getByText('Greet'));

    expect(getByTestId('response-text')).toHaveTextContent('Nice to meet you!');
  });
});
