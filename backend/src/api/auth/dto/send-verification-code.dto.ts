import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsEnum, IsNotEmpty } from 'class-validator';
import { i18nValidationMessage } from 'nestjs-i18n';
import { UserRoles } from 'src/constants/user.constant';

export class SendVerificationCodeDto {
  @ApiProperty({
    name: 'email',
    description: 'Email of the user',
    example: 'mark.studioera@gmail.com',
  })
  @IsEmail(
    {},
    {
      message: i18nValidationMessage('validation.isEmail', {
        property: 'email',
      }),
    },
  )
  @IsNotEmpty({
    message: i18nValidationMessage('validation.isNotEmpty', {
      property: 'email',
    }),
  })
  email: string;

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
