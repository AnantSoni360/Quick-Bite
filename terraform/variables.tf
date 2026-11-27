variable "environment" {
  description = "Target deployment environment (dev, staging, prod)"
  type        = string
  default     = "dev"
}

variable "backend_port" {
  description = "Host port mapping for QuickBite Backend API"
  type        = number
  default     = 5000
}

variable "frontend_port" {
  description = "Host port mapping for QuickBite React Frontend"
  type        = number
  default     = 3000
}

variable "mongodb_port" {
  description = "Host port mapping for MongoDB instance"
  type        = number
  default     = 27017
}

variable "enable_offers" {
  description = "Feature flag to enable/disable promotional offers"
  type        = bool
  default     = true
}
