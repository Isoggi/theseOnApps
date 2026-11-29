type LoginProps = {
  param?: string;
};

type LoginFormProps = {
  username?: string;
  password?: string;
};

type RegisterFormProps = {
  username?: string;
  email?: string;
  password?: string;
  passwordAgain?: string;
};

export type { LoginProps, LoginFormProps, RegisterFormProps };
