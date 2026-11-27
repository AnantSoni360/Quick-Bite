variable "environment" {
  description = "Target deployment environment"
  type        = string
  default     = "production"
}

variable "network_name" {
  description = "Name of Docker network to attach services to"
  type        = string
}

variable "backend_port" {
  description = "External port for Backend REST API"
  type        = number
  default     = 5000
}

variable "frontend_port" {
  description = "External port for Frontend SPA"
  type        = number
  default     = 3000
}

variable "enable_offers" {
  description = "Runtime feature flag for QuickBite offers engine"
  type        = bool
  default     = true
}

variable "backend_image" {
  description = "Docker image for backend"
  type        = string
  default     = "biscuit-backend:latest"
}

variable "frontend_image" {
  description = "Docker image for frontend"
  type        = string
  default     = "biscuit-frontend:latest"
}
