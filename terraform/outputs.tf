output "network_id" {
  description = "The ID of the provisioned Docker network"
  value       = module.network.network_id
}

output "network_name" {
  description = "The name of the provisioned Docker network"
  value       = module.network.network_name
}

output "mongodb_container_name" {
  description = "Name of the MongoDB container"
  value       = module.database.container_name
}

output "mongodb_volume_name" {
  description = "Persistent volume associated with MongoDB"
  value       = module.database.volume_name
}

output "backend_api_url" {
  description = "Public URL for QuickBite REST API and telemetry endpoints"
  value       = module.application.backend_api_url
}

output "frontend_web_url" {
  description = "Public URL for QuickBite Food Delivery Frontend web interface"
  value       = module.application.frontend_url
}
