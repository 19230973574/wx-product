export const APP_TITLE = '公众号运营管理系统'
export const APP_TAGLINE = '以言为金，以信为契'

export const AUTH_ROUTES = {
  login: '/login',
  register: '/register',
  forgotPassword: '/forgot-password',
  resetPassword: '/reset-password',
  activate: '/activate',
  home: '/',
} as const

export const TOKEN_KEY = 'wx_auth_token'
export const REMEMBER_KEY = 'wx_auth_remember'
