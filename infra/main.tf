terraform {
  required_providers {
    cloudflare = {
      source  = "cloudflare/cloudflare"
      version = "~> 5"
    }
  }
}

provider "cloudflare" {
  api_token = var.cloudflare_api_token
}

resource "cloudflare_dns_record" "www" {
  zone_id = var.zone_id
  name    = "www"
  content = "203.0.113.10"
  type    = "A"
  ttl     = 1
  proxied = true
  comment = "Domain verification record"
}

# Builds and hosts the site from GitHub
resource "cloudflare_pages_project" "site" {
  account_id        = var.account_id
  name              = "emmalu-net"
  production_branch = "main"

  build_config = {
    root_dir        = "frontend"
    build_command   = "pnpm build"
    destination_dir = "dist"
  }

  source = {
    type = "github"
    config = {
      owner                          = "emmalu"
      repo_name                      = "emmalu.net"
      production_branch              = "main"
      production_deployments_enabled = true
      preview_deployment_setting     = "none"
    }
  }
}
