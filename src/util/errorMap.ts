
export const authErrorMap: Record<string, string> = {
    // 회원가입 관련
    "auth/email-already-in-use": "auth.register.error.email",
    "auth/invalid-email": "auth.register.error.invalidEmail",
    "auth/weak-password": "auth.register.error.weakPassword",
    "auth/missing-password": "auth.register.error.missingPassword",
    "missingName": "auth.register.error.missingName",
    // 로그인 관련
    "auth/user-not-found": "auth.login.error.user",
    "auth/wrong-password": "auth.login.error.password",
    "auth/invalid-credential": "auth.login.error.all",
    // 공통
    "default": "auth.register.error.default",
  };
  
  export const getErrorMessageKey = (code: string): string => {
    return authErrorMap[code] ?? authErrorMap["default"];
  };
  