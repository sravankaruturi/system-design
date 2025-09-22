variable "proxmox_api_url" {
  type        = string
  description = "The URL for the Proxmox API (e.g., https://10.0.0.108:8006/api2/json)."
}

variable "proxmox_api_token_id" {
  type        = string
  description = "The API token ID for Proxmox."
}

variable "proxmox_api_token_secret" {
  type        = string
  description = "The secret for the Proxmox API token."
  sensitive   = true
}

variable "target_node" {
  type        = string
  description = "The Proxmox node to deploy resources on (e.g., pve)."
  default     = "pve"
}

variable "vm_template" {
  type        = string
  description = "The name of the VM template to clone."
  default     = "debian12-cloudinit"
}

variable "lxc_template" {
  type        = string
  description = "The path and name of the LXC template (e.g., local:vztmpl/ubuntu-22.04-standard_22.04-1_amd64.tar.zst)."
}

variable "ssh_user" {
  type        = string
  description = "The SSH username configured in your templates."
}

variable "ssh_private_key_path" {
  type        = string
  description = "Path to the private SSH key."
  default     = "~/.ssh/id_rsa"
}

variable "ssh_public_key_path" {
  type        = string
  description = "Path to the private SSH key."
  default     = "~/.ssh/id_rsa.pub"
}

variable "ssh_password" {
  type = string
  description = "Password for the ssh_user"
}

variable "ssh_key" {
  type = string
  description = "The actual SSH public key for my laptop to connect to the server"
}

# variable "web_server_ips" {
#   description = "A list of IP addresses for the web server VMs, to be provided manually."
#   type        = list(string)
#   default     = []
# }