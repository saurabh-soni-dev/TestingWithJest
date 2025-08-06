import { render, waitFor } from '@testing-library/react-native';
import UserListScreen from '../../src/screens/UserListScreen';

global.fetch = jest.fn(() =>
  Promise.resolve({
    json: () =>
      Promise.resolve([
        { id: 1, name: 'Leanne Graham', email: 'leanne@example.com' },
        { id: 2, name: 'Ervin Howell', email: 'ervin@example.com' },
      ]),
  }),
) as jest.Mock;

describe('UserListScreen', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('render loading spinner initially', () => {
    const { getByTestId } = render(<UserListScreen />);

    expect(getByTestId('loading')).toBeTruthy();
  });

  it('fetch and display users after loading', async () => {
    const { getByTestId, getByText, queryByTestId } = render(
      <UserListScreen />,
    );

    await waitFor(() => expect(queryByTestId('loading')).toBeNull());

    expect(getByTestId('user-list')).toBeTruthy();

    expect(getByText('Leanne Graham')).toBeTruthy();
    expect(getByText('leanne@example.com')).toBeTruthy();
    expect(getByText('Ervin Howell')).toBeTruthy();
  });

  it('handles API failure gracefully', async () => {
    (fetch as jest.Mock).mockImplementationOnce(() =>
      Promise.reject('API failed'),
    );

    const consoleSpy = jest
      .spyOn(console, 'error')
      .mockImplementation(() => {});

    const { queryByTestId } = render(<UserListScreen />);

    await waitFor(() => expect(queryByTestId('loading')).toBeNull());

    expect(fetch).toHaveBeenCalled();
    expect(consoleSpy).toHaveBeenCalledWith('API fetch failed:', 'API failed');

    consoleSpy.mockRestore();
  });
});
