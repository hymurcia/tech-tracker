# 🛠️ TechTracker Pro

![Versión](https://img.shields.io/badge/version-1.0.0-blue)
![Licencia](https://img.shields.io/badge/license-MIT-green)
![Node](https://img.shields.io/badge/Node-20.x-339933?logo=node.js)
![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?logo=docker)

**TechTracker Pro** es una plataforma integral para la gestión, auditoría y seguimiento del ciclo de vida de activos tecnológicos y vehículos. Diseñada con arquitectura de microservicios y contenedorizada para garantizar un despliegue consistente en cualquier entorno.

---

## 🚀 Características Principales

* **Dashboard de Control:** Visualización instantánea del estado de la infraestructura (Total, Operativos, Mantenimiento, Críticos).
* **Búsqueda en Tiempo Real:** Filtro dinámico de activos por nombre (Search-as-you-type).
* **Ciclo de Vida Dinámico:** Cambio de estado rápido mediante interacción directa (Excelente ➔ Mantenimiento ➔ Reparación).
* **Categorización Inteligente:** Clasificación visual de activos (Hardware, Redes, Vehículos).
* **Persistencia Robusta:** Integración con MongoDB mediante volúmenes de Docker.

---

## 🏗️ Arquitectura Técnica

El sistema está orquestado mediante **Docker Compose** y se divide en tres capas principales:

1.  **Frontend:** React.js + Vite (Puerto `5173`)
2.  **Backend:** Node.js + Express API (Puerto `3000`)
3.  **Database:** MongoDB (Puerto `27017`)

---

## ⚙️ Instalación y Despliegue

### Requisitos Previos
* [Docker Desktop](https://www.docker.com/products/docker-desktop/) instalado y en ejecución.

### Pasos para iniciar
1.  Clona el repositorio:
    ```bash
    git clone [https://github.com/tu-usuario/tech-tracker.git](https://github.com/tu-usuario/tech-tracker.git)
    cd tech-tracker
    ```
2.  Levanta la infraestructura:
    ```bash
    docker-compose up --build
    ```
3.  Accede a la aplicación:
    * **App:** `http://localhost:5173`
    * **API:** `http://localhost:3000/assets`

---

## 💾 Gestión de la Base de Datos

### Persistencia de Datos
Los datos se almacenan de forma segura en un volumen de Docker. Para apagar el sistema conservando la información, utiliza:
```bash
docker-compose down
