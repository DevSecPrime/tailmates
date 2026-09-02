import { ApiProperty } from '@nestjs/swagger';
import { ProviderTypes, UserRoles } from 'src/constants/user.constant';
import { IsEnum, IsNotEmpty, IsOptional } from 'class-validator';
import { i18nValidationMessage } from 'nestjs-i18n';

export class SocialLoginDto {
  @ApiProperty({
    example: ProviderTypes.APPLE,
    enum: ProviderTypes,
  })
  @IsNotEmpty()
  @IsEnum(ProviderTypes)
  providerType: ProviderTypes;

  @ApiProperty({ example: 'eyJraWQiOiJmaDZCczhDIiwiYWxnIasiUlMyNTYifQ...' })
  @IsNotEmpty()
  token: string;

  @IsOptional()
  @ApiProperty({ example: 'johndeo@mailinator.com' })
  email: string;

  @IsOptional()
  @ApiProperty({ example: 'John deo' })
  fullName: string;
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
