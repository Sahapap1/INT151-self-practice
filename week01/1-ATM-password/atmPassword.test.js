const longestWord = require('./atmPassword')

test('case: 1', () => {
  expect(longestWord('HE45L32LO458T6H359ISIS1BO589RNT34ODEVN80AJA')).toBe(
    '1604'
  )
})

test('case: 2', () => {
  expect(longestWord('NPoeJ43OP-*!@#8805j3n62df0')).toBe(
    '8913'
  )
})

test('case: 3', () => {
  expect(longestWord('a1b2c3d4e5f6g7h8i9')).toBe(
    '0045'
  )
})


