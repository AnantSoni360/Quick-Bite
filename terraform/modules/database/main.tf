terraform {
  required_providers {
    docker = {
      source  = "kreuzwerker/docker"
      version = "~> 3.0.2"
    }
  }
}

# Persistent Volume for MongoDB
resource "docker_volume" "mongodb_storage" {
  name = "quickbite-mongodb-${var.environment}-data"
}

# Pull MongoDB Image
resource "docker_image" "mongo" {
  name         = "mongo:${var.mongo_version}"
  keep_locally = true
}

# Run MongoDB Container
resource "docker_container" "mongodb" {
  name    = "quickbite-mongodb-${var.environment}"
  image   = docker_image.mongo.image_id
  restart = "unless-stopped"

  networks_advanced {
    name    = var.network_name
    aliases = ["mongodb"]
  }

  volumes {
    volume_name    = docker_volume.mongodb_storage.name
    container_path = "/data/db"
  }

  ports {
    internal = 27017
    external = var.mongodb_port
  }

  env = [
    "MONGO_INITDB_DATABASE=quickbite"
  ]

  labels {
    label = "tier"
    value = "database"
  }
}
