/* global describe, test, expect, beforeEach */
const Validator = require('../Validator'); // Предполагается, что класс сохранен в Validator.js

describe('Validator - validateUsername', () => {
  let validator;

  beforeEach(() => {
    validator = new Validator();
  });

  // 1. Позитивные тесты (Валидные имена)
  describe('Позитивные сценарии (Valid usernames)', () => {
    test('Должен принимать имя только из букв', () => {
      expect(validator.validateUsername('John')).toBe(true);
      expect(validator.validateUsername('a')).toBe(true);
    });

    test('Должен принимать имя со знаками тире и подчеркивания внутри', () => {
      expect(validator.validateUsername('John-Doe')).toBe(true);
      expect(validator.validateUsername('John_Doe')).toBe(true);
    });

    test('Должен принимать имя с цифрами внутри (до 3 подряд)', () => {
      expect(validator.validateUsername('Player123Win')).toBe(true);
      expect(validator.validateUsername('Gamer9Win')).toBe(true);
    });
  });

  // 2. Негативные тесты (Невалидные имена)
  describe('Негативные сценарии (Invalid usernames)', () => {
    test('Должен отклонять некорректные типы данных и пустые строки', () => {
      expect(validator.validateUsername('')).toBe(false);
      expect(validator.validateUsername(null)).toBe(false);
      expect(validator.validateUsername(123)).toBe(false);
    });

    test('Должен отклонять недопустимые спецсимволы и кириллицу', () => {
      expect(validator.validateUsername('John@Doe')).toBe(false);
      expect(validator.validateUsername('Иван')).toBe(false);
      expect(validator.validateUsername('User Name')).toBe(false); // пробел запрещен
    });

    test('Должен отклонять, если начинается с цифры, тире или подчеркивания', () => {
      expect(validator.validateUsername('1Player')).toBe(false);
      expect(validator.validateUsername('-Player')).toBe(false);
      expect(validator.validateUsername('_Player')).toBe(false);
    });

    test('Должен отклонять, если заканчивается на цифру, тире или подчеркивание', () => {
      expect(validator.validateUsername('Player1')).toBe(false);
      expect(validator.validateUsername('Player-')).toBe(false);
      expect(validator.validateUsername('Player_')).toBe(false);
    });

    test('Должен отклонять, если содержит более 3 цифр подряд', () => {
      expect(validator.validateUsername('Gamer1234Test')).toBe(false);
      expect(validator.validateUsername('P123456X')).toBe(false);
    });
  });
});
