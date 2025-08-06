import {
  multiplyTwoNum,
  subtractTwoNum,
  addtionTwoNum,
} from '../src/utils/helperFunction';

describe('Multiplication test cases suit', () => {
  test('Multiply 2 and 3 resulting value should be 6', () => {
    const mul = multiplyTwoNum(2, 3);
    expect(mul).toBe(6);
  });

  test('Multiply 5 and 4 resulting value should be 20', () => {
    const mull = multiplyTwoNum(5, 4);
    expect(mull).toBe(20);
  });

  it('Perform addtion test with it 4 and 5 resulting should be 9', () => {
    const add = addtionTwoNum(4, 5);
    expect(add).toBe(9);
  });

  it('Perform substraction test with it 10 and 5 resulting should be 5', () => {
    const add = subtractTwoNum(10, 5);
    expect(add).toBe(5);
  });
});
