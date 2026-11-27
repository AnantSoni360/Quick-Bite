terraform {
  required_version = ">= 1.5.0"
  required_providers {
    docker = {
      source  = "kreuzwerker/docker"
      version = "~> 3.0.2"
    }
  }
}

provider "docker" {}

# 1. Dedicated Docker Bridge Network
resource "docker_network" "quickbite_network" {
  name   = "quickbite-iac-${var.environment}-net"
  driver = "bridge"
  labels {
    label = "environment"
    value = var.environment
  }
}

# 2. Persistent Storage Volume for MongoDB
resource "docker_volume" "mongodb_storage" {
  name = "quickbite-mongodb-${var.environment}-data"
}

# 3. MongoDB Database Container
resource "docker_image" "mongo" {
  name         = "mongo:7.0"
  keep_locally = true
}

resource "docker_container" "mongodb" {
  name  = "quickbite-mongodb-${var.environment}"
  image = docker_image.mongo.image_id
  restart = "unless-stopped"

  networks_advanced {
    name = docker_network.quickbite_network.name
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
}

# 4. QuickBite Backend API Container
resource "docker_container" "backend" {
  name  = "quickbite-backend-${var.environment}"
  image = "biscuit-backend:latest"
  restart = "unless-stopped"

  depends_on = [docker_container.mongodb]

  networks_advanced {
    name = docker_network.quickbite_network.name
    aliases = ["backend"]
  }

  ports {
    internal = 5000
    external = var.backend_port
  }

  env = [
    "PORT=5000",
    "NODE_ENV=production",
    "MONGO_URI=mongodb://mongodb:27017/quickbite",
    "JWT_SECRET=quickbite_super_secret_jwt_key_devops_2026",
    "ENABLE_OFFERS=${var.enable_offers}",
    "CORS_ORIGIN=*"
  ]
}

# 5. QuickBite React Frontend Container
resource "docker_container" "frontend" {
  name  = "quickbite-frontend-${var.environment}"
  image = "biscuit-frontend:latest"
  restart = "unless-stopped"

  depends_on = [docker_container.backend]

  networks_advanced {
    name = docker_network.quickbite_network.name
    aliases = ["frontend"]
  }

  ports {
    internal = 80
    external = var.frontend_port
  }
}
