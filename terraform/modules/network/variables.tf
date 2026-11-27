variable "environment" {
  description = "Target deployment environment (development, staging, production)"
  type        = string
  default     = "production"
}

variable "network_driver" {
  description = "Docker network driver"
  type        = string
  default     = "bridge"
}
