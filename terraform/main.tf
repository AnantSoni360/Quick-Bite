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

# ==============================================================================
# Module 1: Isolated Bridge Network
# ==============================================================================
module "network" {
  source      = "./modules/network"
  environment = var.environment
}

# ==============================================================================
# Module 2: Persistent MongoDB Database Workload
# ==============================================================================
module "database" {
  source       = "./modules/database"
  environment  = var.environment
  network_name = module.network.network_name
  mongodb_port = var.mongodb_port
}

# ==============================================================================
# Module 3: Cloud-Native Microservices (Backend API + Frontend SPA)
# ==============================================================================
module "application" {
  source        = "./modules/application"
  environment   = var.environment
  network_name  = module.network.network_name
  backend_port  = var.backend_port
  frontend_port = var.frontend_port
  enable_offers = var.enable_offers
}
