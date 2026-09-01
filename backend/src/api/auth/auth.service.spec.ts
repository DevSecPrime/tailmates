import type { TestingModule } from '@nestjs/testing';
import { Test } from '@nestjs/testing';
import { ConflictException } from '@nestjs/common';
import { getRepositoryToken } from '@nestjs/typeorm';
import { AuthService } from './auth.service';
import { UserService } from '../user/user.service';
import { AccessTokenService } from '../access-token/access-token.service';
import { RefreshTokenService } from '../refresh-token/refresh-token.service';
import { MailerService } from '@nestjs-modules/mailer';
import { I18nService } from 'nestjs-i18n';
import { User } from '../user/entities/user.entity';
import { DeviceToken } from '../device-token/entities/device-token.entity';
import { UserRoles } from 'src/constants/user.constant';
import type { RegisterUserDto } from './dto/register-user.dto';
import * as bcrypt from 'bcrypt';

describe('AuthService - registerUser', () => {
  let authService: AuthService;
  // eslint-disable-next-line no-unused-vars, @typescript-eslint/no-unused-vars
  let userService: jest.Mocked<UserService>;
  // eslint-disable-next-line no-unused-vars, @typescript-eslint/no-unused-vars
  let i18nService: jest.Mocked<I18nService>;

  const mockUserService = {
    getUserByEmail: jest.fn(),
    createOrUpdate: jest.fn(),
  };

  const mockI18nService = {
    t: jest.fn((key: string) => key),
  };

  const mockAccessTokenService = {};
  const mockRefreshTokenService = {};
  const mockMailerService = { sendMail: jest.fn() };
  const mockRepository = {};

  beforeEach(async () => {
    jest.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: UserService, useValue: mockUserService },
        { provide: I18nService, useValue: mockI18nService },
        { provide: AccessTokenService, useValue: mockAccessTokenService },
        { provide: RefreshTokenService, useValue: mockRefreshTokenService },
        { provide: MailerService, useValue: mockMailerService },
        { provide: getRepositoryToken(DeviceToken), useValue: mockRepository },
        { provide: getRepositoryToken(User), useValue: mockRepository },
      ],
    }).compile();

    authService = module.get<AuthService>(AuthService);
    userService = module.get(UserService);
    i18nService = module.get(I18nService);
  });

  it('should be defined', () => {
    expect(authService).toBeDefined();
  });

  describe('Successful Registration', () => {
    it('should register a new user with hashed password and correct role', async () => {
      const dto: RegisterUserDto = {
        email: '  User@Example.Com  ',
        password: 'Password@123',
        role: UserRoles.PARENT,
      };

      mockUserService.getUserByEmail.mockResolvedValue(null);

      const createdUser: User = {
        id: 1,
        uid: 'U123456',
        email: 'user@example.com',
        password: '$2b$10$hashedpassword',
        role: UserRoles.PARENT,
        isValidUser: true,
      } as User;

      mockUserService.createOrUpdate.mockResolvedValue({ ...createdUser });

      const result = await authService.registerUser(dto);

      expect(mockUserService.getUserByEmail).toHaveBeenCalledWith('user@example.com');
      expect(mockUserService.createOrUpdate).toHaveBeenCalledTimes(1);

      const createCallArg = mockUserService.createOrUpdate.mock.calls[0][0];
      expect(createCallArg.email).toBe('user@example.com');
      expect(createCallArg.role).toBe(UserRoles.PARENT);
      expect(createCallArg.isValidUser).toBe(true);

      // Verify password was hashed (not plain text)
      expect(createCallArg.password).not.toBe('Password@123');
      expect(bcrypt.compareSync('Password@123', createCallArg.password)).toBe(true);

      // Verify the returned result does not expose the password field
      expect(result.password).toBeUndefined();
      expect(result.email).toBe('user@example.com');
      expect(result.role).toBe(UserRoles.PARENT);
    });
  });

  describe('Duplicate Registration', () => {
    it('should throw ConflictException if email already exists', async () => {
      const dto: RegisterUserDto = {
        email: 'existing@example.com',
        password: 'Password@123',
        role: UserRoles.PARENT,
      };

      const existingUser = {
        id: 10,
        email: 'existing@example.com',
      } as User;

      mockUserService.getUserByEmail.mockResolvedValue(existingUser);
      mockI18nService.t.mockReturnValue('This email is already registered with us.');

      await expect(authService.registerUser(dto)).rejects.toThrow(ConflictException);

      expect(mockUserService.getUserByEmail).toHaveBeenCalledWith('existing@example.com');
      expect(mockI18nService.t).toHaveBeenCalledWith('exception.EMAIL_USER_ALREADY_REGISTERED');
      expect(mockUserService.createOrUpdate).not.toHaveBeenCalled();
    });
  });

  describe('Database / Error Handling', () => {
    it('should fail gracefully and propagate database errors', async () => {
      const dto: RegisterUserDto = {
        email: 'user@example.com',
        password: 'Password@123',
        role: UserRoles.PARENT,
      };

      mockUserService.getUserByEmail.mockResolvedValue(null);
      mockUserService.createOrUpdate.mockRejectedValue(new Error('Database connection failed'));

      await expect(authService.registerUser(dto)).rejects.toThrow('Database connection failed');
      expect(mockUserService.getUserByEmail).toHaveBeenCalledWith('user@example.com');
      expect(mockUserService.createOrUpdate).toHaveBeenCalledTimes(1);
    });
  });
});
