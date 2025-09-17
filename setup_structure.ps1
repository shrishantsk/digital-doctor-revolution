$folders = @(
    "digital-doctor-revolution/documentation/API",
    "digital-doctor-revolution/documentation/deployment",
    "digital-doctor-revolution/documentation/development",
    "digital-doctor-revolution/documentation/ai-models",
    
    "digital-doctor-revolution/scripts/setup",
    "digital-doctor-revolution/scripts/development",
    "digital-doctor-revolution/scripts/deployment",
    "digital-doctor-revolution/scripts/ai-models",

    "digital-doctor-revolution/frontend/public/assets/images",
    "digital-doctor-revolution/frontend/public/assets/icons",
    "digital-doctor-revolution/frontend/src/components/common",
    "digital-doctor-revolution/frontend/src/components/auth",
    "digital-doctor-revolution/frontend/src/components/prescription",
    "digital-doctor-revolution/frontend/src/components/mental-health",
    "digital-doctor-revolution/frontend/src/components/nutrition",
    "digital-doctor-revolution/frontend/src/components/surgery",
    "digital-doctor-revolution/frontend/src/components/dashboard",
    "digital-doctor-revolution/frontend/src/components/charts",
    "digital-doctor-revolution/frontend/src/pages",
    "digital-doctor-revolution/frontend/src/hooks",
    "digital-doctor-revolution/frontend/src/services",
    "digital-doctor-revolution/frontend/src/store",
    "digital-doctor-revolution/frontend/src/utils",
    "digital-doctor-revolution/frontend/src/styles",

    "digital-doctor-revolution/backend/config",
    "digital-doctor-revolution/backend/middleware",
    "digital-doctor-revolution/backend/routes",
    "digital-doctor-revolution/backend/controllers",
    "digital-doctor-revolution/backend/models",
    "digital-doctor-revolution/backend/services",
    "digital-doctor-revolution/backend/utils",
    "digital-doctor-revolution/backend/tests/unit",
    "digital-doctor-revolution/backend/tests/integration",
    "digital-doctor-revolution/backend/tests/fixtures",

    "digital-doctor-revolution/ai-services/models/prescription",
    "digital-doctor-revolution/ai-services/models/mental_health",
    "digital-doctor-revolution/ai-services/models/nutrition",
    "digital-doctor-revolution/ai-services/models/surgery",
    "digital-doctor-revolution/ai-services/routes",
    "digital-doctor-revolution/ai-services/services",
    "digital-doctor-revolution/ai-services/utils",
    "digital-doctor-revolution/ai-services/data/models",
    "digital-doctor-revolution/ai-services/data/datasets",
    "digital-doctor-revolution/ai-services/data/training/train_scripts",
    "digital-doctor-revolution/ai-services/data/training/evaluation",
    "digital-doctor-revolution/ai-services/tests",

    "digital-doctor-revolution/databases/mongodb/init",
    "digital-doctor-revolution/databases/mongodb/schemas",
    "digital-doctor-revolution/databases/mysql/init",
    "digital-doctor-revolution/databases/mysql/schemas",
    "digital-doctor-revolution/databases/redis",

    "digital-doctor-revolution/shared/types",
    "digital-doctor-revolution/shared/constants",
    "digital-doctor-revolution/shared/utils",
    "digital-doctor-revolution/shared/interfaces",

    "digital-doctor-revolution/deployment/docker",
    "digital-doctor-revolution/deployment/kubernetes",
    "digital-doctor-revolution/deployment/nginx/ssl",
    "digital-doctor-revolution/deployment/monitoring/grafana"
)

foreach ($folder in $folders) {
    New-Item -ItemType Directory -Path $folder -Force | Out-Null
}

# Create top-level files
New-Item digital-doctor-revolution/README.md -ItemType File -Force | Out-Null
New-Item digital-doctor-revolution/docker-compose.yml -ItemType File -Force | Out-Null
New-Item digital-doctor-revolution/.gitignore -ItemType File -Force | Out-Null
New-Item digital-doctor-revolution/.env -ItemType File -Force | Out-Null
New-Item digital-doctor-revolution/frontend/package.json -ItemType File -Force | Out-Null
New-Item digital-doctor-revolution/frontend/package-lock.json -ItemType File -Force | Out-Null
New-Item digital-doctor-revolution/frontend/tailwind.config.js -ItemType File -Force | Out-Null
New-Item digital-doctor-revolution/frontend/vite.config.js -ItemType File -Force | Out-Null
New-Item digital-doctor-revolution/frontend/index.html -ItemType File -Force | Out-Null
New-Item digital-doctor-revolution/backend/package.json -ItemType File -Force | Out-Null
New-Item digital-doctor-revolution/backend/package-lock.json -ItemType File -Force | Out-Null
New-Item digital-doctor-revolution/backend/server.js -ItemType File -Force | Out-Null
New-Item digital-doctor-revolution/backend/app.js -ItemType File -Force | Out-Null
New-Item digital-doctor-revolution/ai-services/requirements.txt -ItemType File -Force | Out-Null
New-Item digital-doctor-revolution/ai-services/app.py -ItemType File -Force | Out-Null
New-Item digital-doctor-revolution/ai-services/config.py -ItemType File -Force | Out-Null
New-Item digital-doctor-revolution/ai-services/wsgi.py -ItemType File -Force | Out-Null
