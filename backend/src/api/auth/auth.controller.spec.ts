import type { TestingModule } from '@nestjs/testing';
import { Test } from '@nestjs/testing';
import { HttpStatus } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import type { RegisterUserDto } from './dto/register-user.dto';
import { UserRoles } from 'src/constants/user.constant';
import type { User } from '../user/entities/user.entity';

describe('AuthController - register', () => {
  let authController: AuthController;
  // eslint-disable-next-line no-unused-vars, @typescript-eslint/no-unused-vars
  let authService: jest.Mocked<AuthService>;

  const mockAuthService = {
    registerUser: jest.fn(),
  };

  const mockI18nContext: any = {
    t: jest.fn((key: string) => (key === 'translate.REGISTER_SUCCESS' ? 'Welcome aboard!' : key)),
  };

  beforeEach(async () => {
    jest.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [{ provide: AuthService, useValue: mockAuthService }],
    }).compile();

    authController = module.get<AuthController>(AuthController);
    authService = module.get(AuthService);
  });

  it('should be defined', () => {
    expect(authController).toBeDefined();
  });

  it('should call authService.registerUser and return created response with serialized user', async () => {
    const dto: RegisterUserDto = {
      email: 'user@example.com',
      password: 'Password@123',
      role: UserRoles.PARENT,
    };

    const registeredUser = {
      id: 1,
      uid: 'U1001',
      email: 'user@example.com',
      role: UserRoles.PARENT,
      isValidUser: true,
    } as User;

    mockAuthService.registerUser.mockResolvedValue(registeredUser);

    const response = await authController.register(dto, mockI18nContext);

    expect(mockAuthService.registerUser).toHaveBeenCalledWith(dto);
    expect(response.statusCode).toBe(HttpStatus.CREATED);
    expect(response.message).toBe('Welcome aboard!');
    expect(response.data).toBeDefined();
    expect(response.data.email).toBe('user@example.com');
    expect((response.data as any).password).toBeUndefined();
  });
});
