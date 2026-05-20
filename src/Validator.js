class Validator {
  /**
   * Проверяет имя пользователя на соответствие правилам игры.
   * @param {string} username - Имя пользователя для проверки.
   * @returns {boolean} True, если имя валидно, иначе false.
   */
  validateUsername(username) {
    if (typeof username !== 'string' || username.length === 0) {
      return false;
    }

    // Правило 1: Только латинские буквы, цифры, дефис и подчеркивание.
    // Правило 2 (начало/конец): Начинается и заканчивается ТОЛЬКО на букву.
    // Правило 2 (цифры): Не содержит более трех цифр подряд (\d{4,} — запрещено).
    
    // Проверка на запрещенные символы и границы (начинается на букву, заканчивается на букву)
    const baseFormat = /^[a-zA-Z][a-zA-Z0-9_-]*[a-zA-Z]$|^[a-zA-Z]$/;
    
    // Проверка на ограничение: не более 3 цифр подряд
    const codeHasTooManyDigits = /\d{4,}/;

    return baseFormat.test(username) && !codeHasTooManyDigits.test(username);
  }
}

module.exports = Validator;
