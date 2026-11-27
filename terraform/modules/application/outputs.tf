output "backend_container_name" {
  description = "Name of the Backend container"
  value       = docker_container.backend.name
}

output "frontend_container_name" {
  description = "Name of the Frontend container"
  value       = docker_container.frontend.name
}

output "backend_api_url" {
  description = "Public Backend API endpoint"
  value       = "http://localhost:${var.backend_port}"
}

output "frontend_url" {
  description = "Public Frontend web application endpoint"
  value       = "http://localhost:${var.frontend_port}"
}
