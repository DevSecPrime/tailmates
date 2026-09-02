import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsEnum, IsNotEmpty, MinLength } from 'class-validator';
import { i18nValidationMessage } from 'nestjs-i18n';
import { UserRoles } from 'src/constants/user.constant';

export class RegisterUserDto {
  @ApiProperty({
    name: 'email',
    description: 'Email of the user',
    example: 'user@example.com',
  })
  @IsNotEmpty({
    message: i18nValidationMessage('validation.isNotEmpty', {
      property: 'email',
    }),
  })
  @IsEmail(
    {},
    {
      message: i18nValidationMessage('validation.isEmail', {
        property: 'email',
      }),
    },
  )
  email: string;

  @ApiProperty({
    name: 'password',
    description: 'Password of the user',
    example: '123456',
  })
  @IsNotEmpty({
    message: i18nValidationMessage('validation.isNotEmpty', {
      property: 'password',
    }),
  })
  @MinLength(6, {
    message: i18nValidationMessage('validation.minLength', {
      property: 'password',
      constraints: [6],
    }),
  })
  password: string;

  @ApiProperty({
    name: 'role',
    description: 'Role of the user',
    enum: UserRoles,
    example: UserRoles.USER,
  })
  @IsNotEmpty({
    message: i18nValidationMessage('validation.isNotEmpty', {
      property: 'role',
    }),
  })
  @IsEnum(UserRoles, {
    message: i18nValidationMessage('validation.isEnum', {
      property: 'role',
      enum: Object.values(UserRoles)
        .filter(role => ![UserRoles.ADMIN].includes(role))
        .join(', '),
    }),
  })
  role: UserRoles;
}
