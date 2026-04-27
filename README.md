# Node Ansible Lab 🚀

Automated deployment of a Node.js + Express app on AWS EC2 using Ansible, with Nginx as a reverse proxy and systemd for process management.

## Stack

- **Ansible** — provisioning and deployment automation
- **Node.js 20 + Express** — application runtime
- **Nginx** — reverse proxy (port 80 → 3000)
- **systemd** — keeps the app running as a service
- **AWS EC2** — Ubuntu instance (us-east-1)

## Project Structure

```
ansible/
├── joao_ec2/               # Ansible role
│   ├── files/
│   │   ├── index.js        # Express app
│   │   └── package.json
│   ├── tasks/
│   │   ├── main.yml        # Entry point
│   │   ├── nginx.yml       # Nginx setup & config
│   │   ├── nodejs.yml      # Node.js installation
│   │   └── myapp.yml       # App deploy & service
│   └── templates/
│       └── myapp.service.j2  # systemd unit template
├── inventory.ini
├── ansible.cfg
└── playbook.yml
```

## What It Does

1. Installs and configures **Nginx** as a reverse proxy
2. Adds the **NodeSource APT repo** and installs Node.js 20
3. Copies the Express app to the remote server
4. Runs `npm install` to fetch dependencies
5. Deploys a **systemd service** to manage the app process
6. Waits for port 3000 to confirm the app is live

## Usage

```bash
# Run the full playbook
ansible-playbook -i inventory.ini playbook.yml

# Syntax check
ansible-playbook -i inventory.ini playbook.yml --syntax-check
```

## Requirements

- Ansible installed locally
- EC2 instance running Ubuntu
- SSH key configured in `inventory.ini`
- Port 80 open in the EC2 Security Group
