# Load Balancing POC — Nginx + Node.js

Prova de conceito para experimentar os diferentes algoritmos de load balancing disponíveis no Nginx.

## Estrutura

```
.
├── docker-compose.yml
├── nginx/
│   └── nginx.conf      # configuração do Nginx (volume montado no container)
├── server1/            # servidor Node.js 1
├── server2/            # servidor Node.js 2
└── server3/            # servidor Node.js 3
```

## Como usar

```bash
# Subir todos os containers
docker compose up --build

# Fazer requisições e observar qual servidor responde
curl http://localhost:8080

# Fazer várias requisições em sequência
for i in {1..9}; do curl -s http://localhost:8080 | grep server; done
```

## Trocar o algoritmo de load balancing

Edite o arquivo [nginx/nginx.conf](nginx/nginx.conf) e descomente o bloco do algoritmo desejado. Depois reinicie o container do Nginx

```bash
docker compose exec nginx nginx -s reload
```
