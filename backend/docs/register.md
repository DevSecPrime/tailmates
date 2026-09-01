## Implement User Registration API

Implement a new **User Registration API** in the existing `auth` module using the provided `register-user.dto.ts`.

### Registration Request

The API should accept the following fields:

- `email`
- `password`
- `role`

Example request:

```json
{
  "email": "user@example.com",
  "password": "Password@123",
  "role": "parent"
}
```

### Validation & I18n

Implement proper request validation using the existing validation and **I18n** setup.

The API should validate:

- Email is required.
- Email must be in a valid email format.
- Password is required.
- Password must satisfy the application's password requirements.
- Role is required.
- Role must be one of the supported user roles.
- Validation errors must be returned using the existing **I18n/localized validation mechanism**.

### Duplicate Registration

Before creating the user:

- Check whether a user already exists with the provided email.
- If the email is already registered, do **not** create another user.
- Throw the appropriate existing application/conflict error.
- The error message must also use the **I18n** translation system.

### User Creation

For a valid registration request:

1. Validate the request DTO.
2. Check whether the email is already registered.
3. Hash the password securely before storing it.
4. Create the user with the provided `email` and `role`.
5. Save the user in the database.
6. Return the appropriate registration response.
7. Never return the plain-text password in the response.

### Test Cases

Add/update the registration test suite and cover all important scenarios.

#### Successful Registration

- Register a new user with valid email, password, and role.
- Verify the user is successfully created.
- Verify the password is stored as a hash and not plain text.
- Verify the correct role is stored.
- Verify the response does not expose the password.

#### Duplicate Registration

- Attempt to register using an email that already exists.
- Verify the API returns the appropriate conflict/error response.
- Verify a duplicate user is not created.
- Verify the correct I18n error message is returned.

#### Email Validation

Test:

- Missing email.
- Empty email.
- Invalid email format.
- Malformed email.
- Valid email.

#### Password Validation

Test:

- Missing password.
- Empty password.
- Password below the minimum requirement.
- Invalid password format, if password rules are defined.
- Valid password.

#### Role Validation

Test:

- Missing role.
- Empty role.
- Unsupported/invalid role.
- Valid supported role.

#### Request Validation

- Missing required fields.
- Empty request body.
- Multiple validation errors in a single request.
- Unexpected/extra fields, according to the application's whitelist/forbid configuration.

#### Database/Error Handling

- Verify the user is persisted correctly.
- Verify password hashing is performed.
- Verify registration fails gracefully if user creation/database operation fails.
- Verify no partial/duplicate record is created when registration fails.

### Expected Result

The registration API should provide a **secure, fully validated, I18n-compatible user registration flow**, with duplicate-email protection and comprehensive automated test coverage for both successful and failure scenarios.
