export enum CommsSMSVariant {
  DEFAULT = 'default',
  OTP = 'otp',
  VERIFICATION = 'verification',
}

/** A DLT-approved text from comms' `sms_templates` table and the values for its `{#var#}` slots, in order. */
export type CommsSMSTemplate = {
  key: string
  vars: string[]
}

export type CommsSMSRequest = {
  to: string
  // Optional when `template` is set.
  message?: Partial<Record<CommsSMSVariant, string>>
  variant?: CommsSMSVariant
  template?: CommsSMSTemplate
}

export type CommsEmailRequest = {
  to: string
  subject: string
  message: string
  htmlMessage: string
}

export type CommsSMSResponse = {
  success: boolean
  messageId: string
  // Absent for template requests; template vars are never echoed (OTPs, temp passwords).
  message?: Partial<Record<CommsSMSVariant, string>>
}

export type CommsEmailResponse = {
  success: boolean
  messageId: string
  message: string
  error?: string
}
