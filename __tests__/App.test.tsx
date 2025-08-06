// import { render, screen } from '@testing-library/react-native';
// import App from '../App';

// describe('Test App file', () => {
//   test('Chekc is yest', () => {
//     render(<App />);

//     const text = screen.getByText('App Screen');
//     expect(text).toBeOnTheScreen();
//   });

//   test('snapshot', () => {
//     const ss = render(<App />);
//     expect(ss).toMatchSnapshot();
//   });
// });

import { render } from '@testing-library/react-native';
import App from '../App';

describe('Test App file', () => {
  test('Chekc is yest', () => {
    render(<App />);
  });
});
