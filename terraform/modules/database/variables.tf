variable "environment" {
  description = "Target deployment environment"
  type        = string
  default     = "production"
}

variable "network_name" {
  description = "Name of the Docker network to attach the database to"
  type        = string
}

variable "mongodb_port" {
  description = "External port for MongoDB database access"
  type        = number
  default     = 27017
}

variable "mongo_version" {
  description = "MongoDB Docker image tag"
  type        = string
  default     = "7.0"
}
