terraform {
  required_providers {
    docker = {
      source  = "kreuzwerker/docker"
      version = "~> 3.0.2"
    }
  }
}

# 1. QuickBite Node.js Backend Container
resource "docker_container" "backend" {
  name    = "quickbite-backend-${var.environment}"
  image   = var.backend_image
  restart = "unless-stopped"

  networks_advanced {
    name    = var.network_name
    aliases = ["backend"]
  }

  ports {
    internal = 5000
    external = var.backend_port
  }

  env = [
    "PORT=5000",
    "NODE_ENV=${var.environment}",
    "MONGO_URI=mongodb://mongodb:27017/quickbite",
    "JWT_SECRET=quickbite_super_secret_jwt_key_devops_2026",
    "ENABLE_OFFERS=${var.enable_offers}",
    "CORS_ORIGIN=*",
    "LOG_LEVEL=info"
  ]

  labels {
    label = "tier"
    value = "backend"
  }
}

# 2. QuickBite React Frontend Nginx Container
resource "docker_container" "frontend" {
  name    = "quickbite-frontend-${var.environment}"
  image   = var.frontend_image
  restart = "unless-stopped"

  depends_on = [docker_container.backend]

  networks_advanced {
    name    = var.network_name
    aliases = ["frontend"]
  }

  ports {
    internal = 80
    external = var.frontend_port
  }

  labels {
    label = "tier"
    value = "frontend"
  }
}
