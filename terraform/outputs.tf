output "network_id" {
  description = "ID of the provisioned Docker bridge network"
  value       = docker_network.quickbite_network.id
}

output "mongodb_volume_name" {
  description = "Name of the persistent MongoDB volume"
  value       = docker_volume.mongodb_storage.name
}

output "backend_endpoint" {
  description = "URL to access the QuickBite Backend API"
  value       = "http://localhost:${var.backend_port}"
}

output "frontend_endpoint" {
  description = "URL to access the QuickBite Storefront"
  value       = "http://localhost:${var.frontend_port}"
}

output "metrics_endpoint" {
  description = "URL to scrape Prometheus application metrics"
  value       = "http://localhost:${var.backend_port}/metrics"
}
