import { request } from '@/lib/api/client'
import type {
  ActivateRequest,
  ForgotPasswordRequest,
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  RegisterResponse,
  ResendActivationRequest,
  ResetPasswordRequest,
} from '@/features/auth/types/auth.types'

const AUTH_PREFIX = '/v1/auth'

export const authService = {
  login(data: LoginRequest) {
    return request<LoginResponse>({
      method: 'POST',
      url: `${AUTH_PREFIX}/login`,
      data,
    })
  },

  register(data: RegisterRequest) {
    return request<RegisterResponse>({
      method: 'POST',
      url: `${AUTH_PREFIX}/register`,
      data,
    })
  },

  activate(data: ActivateRequest) {
    return request<void>({
      method: 'POST',
      url: `${AUTH_PREFIX}/activate`,
      data,
    })
  },

  resendActivation(data: ResendActivationRequest) {
    return request<void>({
      method: 'POST',
      url: `${AUTH_PREFIX}/resend-activation`,
      data,
    })
  },

  forgotPassword(data: ForgotPasswordRequest) {
    return request<void>({
      method: 'POST',
      url: `${AUTH_PREFIX}/forgot-password`,
      data,
    })
  },

  resetPassword(data: ResetPasswordRequest) {
    return request<void>({
      method: 'POST',
      url: `${AUTH_PREFIX}/reset-password`,
      data,
    })
  },

  logout() {
    return request<void>({
      method: 'POST',
      url: `${AUTH_PREFIX}/logout`,
    })
  },
}
