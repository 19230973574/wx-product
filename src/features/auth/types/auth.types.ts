export interface LoginRequest {
  email: string
  password: string
  rememberMe: boolean
}

export interface LoginResponse {
  token: string
  expiresIn: number
}

export interface RegisterRequest {
  email: string
  password: string
  inviteCode?: string
}

export interface RegisterResponse {
  email: string
  resent?: boolean
}

export interface ActivateRequest {
  email: string
  code: string
}

export interface ForgotPasswordRequest {
  email: string
}

export interface ResetPasswordRequest {
  email: string
  token: string
  password: string
}

export interface ResendActivationRequest {
  email: string
}
