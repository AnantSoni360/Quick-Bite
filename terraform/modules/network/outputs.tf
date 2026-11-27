output "network_id" {
  description = "The ID of the provisioned Docker network"
  value       = docker_network.quickbite_network.id
}

output "network_name" {
  description = "The name of the provisioned Docker network"
  value       = docker_network.quickbite_network.name
}
