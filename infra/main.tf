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

resource "cloudflare_dns_record" "root" {
  zone_id = var.zone_id
  name    = var.domain
  content = cloudflare_pages_project.site.subdomain
  type    = "CNAME"
  ttl     = 1
  proxied = true
}

resource "cloudflare_dns_record" "www" {
  zone_id = var.zone_id
  name    = "www.${var.domain}"
  content = cloudflare_pages_project.site.subdomain
  type    = "CNAME"
  ttl     = 1
  proxied = true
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

  # Cloudflare fills in defaults here, which would show up as changes in every plan
  lifecycle {
    ignore_changes = [source, deployment_configs]
  }
}

# Tells the Pages project to answer for these addresses
resource "cloudflare_pages_domain" "root" {
  account_id   = var.account_id
  project_name = cloudflare_pages_project.site.name
  name         = var.domain
}

resource "cloudflare_pages_domain" "www" {
  account_id   = var.account_id
  project_name = cloudflare_pages_project.site.name
  name         = "www.${var.domain}"
}
