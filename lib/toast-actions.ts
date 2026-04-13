"use client"

import { toast } from "sonner"

// Toast utilities for user actions
export const showSuccessToast = (message: string, description?: string) => {
  toast.success(message, {
    description,
    duration: 4000,
  })
}

export const showErrorToast = (message: string, description?: string) => {
  toast.error(message, {
    description,
    duration: 5000,
  })
}

export const showInfoToast = (message: string, description?: string) => {
  toast.info(message, {
    description,
    duration: 4000,
  })
}

export const showWarningToast = (message: string, description?: string) => {
  toast.warning(message, {
    description,
    duration: 4000,
  })
}

// Specific action toasts
export const toastActions = {
  requestAccepted: () => showSuccessToast("Request Accepted", "The resource request has been approved and allocated."),
  requestRejected: () => showErrorToast("Request Rejected", "The resource request has been declined."),
  requestUpdated: () => showSuccessToast("Request Updated", "The request details have been successfully updated."),
  volunteerAssigned: () => showSuccessToast("Volunteer Assigned", "The volunteer has been assigned to the task."),
  settingsSaved: () => showSuccessToast("Settings Saved", "Your preferences have been updated successfully."),
  profileUpdated: () => showSuccessToast("Profile Updated", "Your profile information has been saved."),
  passwordChanged: () => showSuccessToast("Password Changed", "Your password has been updated successfully."),
  loginSuccess: () => showSuccessToast("Welcome back!", "You have been logged in successfully."),
  logoutSuccess: () => showInfoToast("Logged out", "You have been logged out successfully."),
  dataSynced: () => showSuccessToast("Data Synced", "All data has been synchronized successfully."),
  exportComplete: () => showSuccessToast("Export Complete", "Your data has been exported successfully."),
  importComplete: () => showSuccessToast("Import Complete", "Your data has been imported successfully."),
  notificationSent: () => showSuccessToast("Notification Sent", "The notification has been sent successfully."),
  taskCompleted: () => showSuccessToast("Task Completed", "The task has been marked as completed."),
  error: (message: string) => showErrorToast("Error", message),
  networkError: () => showErrorToast("Network Error", "Please check your connection and try again."),
  validationError: (field: string) => showErrorToast("Validation Error", `Please check the ${field} field.`),
}