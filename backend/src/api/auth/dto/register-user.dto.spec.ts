import { validate } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { RegisterUserDto } from './register-user.dto';
import { UserRoles } from 'src/constants/user.constant';

describe('RegisterUserDto', () => {
  it('should pass validation with valid data', async () => {
    const dto = plainToInstance(RegisterUserDto, {
      email: 'user@example.com',
      password: 'Password@123',
      role: UserRoles.PARENT,
    });

    const errors = await validate(dto);
    expect(errors.length).toBe(0);
  });

  describe('Email Validation', () => {
    it('should fail when email is missing', async () => {
      const dto = plainToInstance(RegisterUserDto, {
        password: 'Password@123',
        role: UserRoles.PARENT,
      });

      const errors = await validate(dto);
      const emailError = errors.find(e => e.property === 'email');
      expect(emailError).toBeDefined();
      expect(emailError.constraints).toHaveProperty('isNotEmpty');
    });

    it('should fail when email is empty', async () => {
      const dto = plainToInstance(RegisterUserDto, {
        email: '',
        password: 'Password@123',
        role: UserRoles.PARENT,
      });

      const errors = await validate(dto);
      const emailError = errors.find(e => e.property === 'email');
      expect(emailError).toBeDefined();
      expect(emailError.constraints).toHaveProperty('isNotEmpty');
    });

    it('should fail when email format is invalid', async () => {
      const dto = plainToInstance(RegisterUserDto, {
        email: 'invalid-email-format',
        password: 'Password@123',
        role: UserRoles.PARENT,
      });

      const errors = await validate(dto);
      const emailError = errors.find(e => e.property === 'email');
      expect(emailError).toBeDefined();
      expect(emailError.constraints).toHaveProperty('isEmail');
    });

    it('should fail when email is malformed', async () => {
      const dto = plainToInstance(RegisterUserDto, {
        email: 'user@domain@com',
        password: 'Password@123',
        role: UserRoles.PARENT,
      });

      const errors = await validate(dto);
      const emailError = errors.find(e => e.property === 'email');
      expect(emailError).toBeDefined();
      expect(emailError.constraints).toHaveProperty('isEmail');
    });
  });

  describe('Password Validation', () => {
    it('should fail when password is missing', async () => {
      const dto = plainToInstance(RegisterUserDto, {
        email: 'user@example.com',
        role: UserRoles.PARENT,
      });

      const errors = await validate(dto);
      const passwordError = errors.find(e => e.property === 'password');
      expect(passwordError).toBeDefined();
      expect(passwordError.constraints).toHaveProperty('isNotEmpty');
    });

    it('should fail when password is empty', async () => {
      const dto = plainToInstance(RegisterUserDto, {
        email: 'user@example.com',
        password: '',
        role: UserRoles.PARENT,
      });

      const errors = await validate(dto);
      const passwordError = errors.find(e => e.property === 'password');
      expect(passwordError).toBeDefined();
      expect(passwordError.constraints).toHaveProperty('isNotEmpty');
    });

    it('should fail when password is below minimum length constraint', async () => {
      const dto = plainToInstance(RegisterUserDto, {
        email: 'user@example.com',
        password: '123',
        role: UserRoles.PARENT,
      });

      const errors = await validate(dto);
      const passwordError = errors.find(e => e.property === 'password');
      expect(passwordError).toBeDefined();
      expect(passwordError.constraints).toHaveProperty('minLength');
    });
  });

  describe('Role Validation', () => {
    it('should fail when role is missing', async () => {
      const dto = plainToInstance(RegisterUserDto, {
        email: 'user@example.com',
        password: 'Password@123',
      });

      const errors = await validate(dto);
      const roleError = errors.find(e => e.property === 'role');
      expect(roleError).toBeDefined();
      expect(roleError.constraints).toHaveProperty('isNotEmpty');
    });

    it('should fail when role is empty', async () => {
      const dto = plainToInstance(RegisterUserDto, {
        email: 'user@example.com',
        password: 'Password@123',
        role: '',
      });

      const errors = await validate(dto);
      const roleError = errors.find(e => e.property === 'role');
      expect(roleError).toBeDefined();
      expect(roleError.constraints).toHaveProperty('isNotEmpty');
    });

    it('should fail when role is unsupported/invalid', async () => {
      const dto = plainToInstance(RegisterUserDto, {
        email: 'user@example.com',
        password: 'Password@123',
        role: 'unsupported_role' as any,
      });

      const errors = await validate(dto);
      const roleError = errors.find(e => e.property === 'role');
      expect(roleError).toBeDefined();
      expect(roleError.constraints).toHaveProperty('isEnum');
    });
  });

  describe('Request Validation', () => {
    it('should return multiple validation errors when all required fields are missing', async () => {
      const dto = plainToInstance(RegisterUserDto, {});

      const errors = await validate(dto);
      expect(errors.length).toBeGreaterThanOrEqual(3);
    });

    it('should capture multiple field validation failures in a single request', async () => {
      const dto = plainToInstance(RegisterUserDto, {
        email: 'bad-email',
        password: '123',
        role: 'invalid-role' as any,
      });

      const errors = await validate(dto);
      expect(errors.length).toBe(3);
    });
  });
});
