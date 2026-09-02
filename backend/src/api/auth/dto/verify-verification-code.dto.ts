import { i18nValidationMessage } from 'nestjs-i18n';
import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsEnum, IsNotEmpty, Length } from 'class-validator';
import { UserRoles } from 'src/constants/user.constant';

export class VerifyVerificationCodeDto {
  @ApiProperty({ example: 'mark.studioera@gmail.com', required: true })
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

  @ApiProperty({ example: '090900' })
  @IsNotEmpty({
    message: i18nValidationMessage('validation.isNotEmpty', {
      property: 'verificationCode',
    }),
  })
  @Length(6, 6, {
    message: i18nValidationMessage('validation.length', {
      property: 'verificationCode',
      constraints: [6, 6],
    }),
  })
  verificationCode: string;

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
