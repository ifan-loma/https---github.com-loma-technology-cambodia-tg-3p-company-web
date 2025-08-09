export function generatePassword(length: number) {
  const lowerCaseLetters = 'abcdefghijklmnopqrstuvwxyz'
  const upperCaseLetters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
  const numbers = '0123456789'
  const specialCharacters = '!@#$^&*_.~'

  // 确保密码包含至少一个数字、一个大写字母、一个小写字母和一个特殊字符
  let password = lowerCaseLetters[Math.floor(Math.random() * lowerCaseLetters.length)]
    + upperCaseLetters[Math.floor(Math.random() * upperCaseLetters.length)]
    + numbers[Math.floor(Math.random() * numbers.length)]
    + specialCharacters[Math.floor(Math.random() * specialCharacters.length)]

  // 填充剩余的密码长度（如果有）
  const allCharacters = lowerCaseLetters + upperCaseLetters + numbers + specialCharacters
  for (let i = password.length; i < length; i++) {
    password += allCharacters[Math.floor(Math.random() * allCharacters.length)]
  }

  // 打乱密码中的字符顺序（可选）
  password = password.split('').sort(() => { return 0.5 - Math.random() }).join('')

  return password
}
