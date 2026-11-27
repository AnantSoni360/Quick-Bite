output "container_id" {
  description = "The ID of the MongoDB container"
  value       = docker_container.mongodb.id
}

output "container_name" {
  description = "The container name of MongoDB"
  value       = docker_container.mongodb.name
}

output "volume_name" {
  description = "The persistent storage volume name"
  value       = docker_volume.mongodb_storage.name
}

output "database_url" {
  description = "Internal network database connection URI"
  value       = "mongodb://mongodb:27017/quickbite"
}
