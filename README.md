<div align="center">

![FinanzApp 2026 Hero Banner](./docs/images/hero-banner.jpg)

# 💎 FinanzApp 2026 — Plan Financiero Inteligente & Multitarjeta

**Aplicación Full-Stack, PWA Offline-First y Desktop Portable (Windows 11 & macOS) con diseño iOS 2026 Liquid Glass, gestión multitarjeta para Perú y Asesor Financiero con Gemini AI.**

[![Version](https://img.shields.io/badge/Release-v1.0.0-10b981?style=for-the-badge&logo=github)](https://github.com/Daniel-ux1026/FinanzApp-2026/releases)
[![Windows 11](https://img.shields.io/badge/Windows_11-Portable_.EXE-0078D4?style=for-the-badge&logo=windows11&logoColor=white)](https://github.com/Daniel-ux1026/FinanzApp-2026/releases)
[![macOS](https://img.shields.io/badge/macOS-Apple_Silicon_%26_Intel-000000?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/Daniel-ux1026/FinanzApp-2026/releases)
[![PWA Ready](https://img.shields.io/badge/PWA-Offline_Ready-5A0FC8?style=for-the-badge&logo=pwa&logoColor=white)](#tecnología-pwa-y-funcionamiento-sin-internet)
[![License: MIT](https://img.shields.io/badge/License-MIT-f59e0b?style=for-the-badge)](./LICENSE)

[![React](https://img.shields.io/badge/React_18-20232A?style=flat-square&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite_5-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Spring Boot](https://img.shields.io/badge/Spring_Boot_3-6DB33F?style=flat-square&logo=spring-boot&logoColor=white)](https://spring.io/projects/spring-boot)
[![MySQL](https://img.shields.io/badge/MySQL_8-4479A1?style=flat-square&logo=mysql&logoColor=white)](https://www.mysql.com/)
[![Electron](https://img.shields.io/badge/Electron_Desktop-47848F?style=flat-square&logo=electron&logoColor=white)](https://www.electronjs.org/)
[![Gemini AI](https://img.shields.io/badge/Gemini_AI-4285F4?style=flat-square&logo=google-gemini&logoColor=white)](https://ai.google.dev/)

</div>

---

## ✨ Vista Previa de la Interfaz (iOS 2026 Liquid Glass)

### 🌗 Modo Oscuro y Modo Claro Cristalizado
Diseñada bajo la estética **iOS 2026 Liquid Glass** (`backdrop-blur-2xl`, bordes especulares, tipografía de alto contraste y gráficos adaptativos Chart.js), verificada para una lectura impecable tanto en **Modo Oscuro** como en **Modo Claro**.

![Dark Mode vs Light Mode Showcase](./docs/images/dark-light-showcase.jpg)

### 🛡️ Centro de Control de Administrador, Multitarjeta y PWA Offline
Control total de cuentas registradas, métricas globales en tiempo real, soporte nativo para tarjetas y billeteras peruanas (**BCP**, **BBVA**, **INTERBANK**, **YAPE**, **SIP**, **PLIN**) y ejecución sin conexión desde escritorio o móvil.

![Admin Control Center and PWA Showcase](./docs/images/admin-multicard-showcase.jpg)

---

## 🚀 Funcionalidades Principales

| Módulo | Descripción |
| :--- | :--- |
| 💰 **Meta de Ahorro e Ingreso Libre** | Define **cualquier monto de ingreso semanal** y **cualquier monto exacto a ahorrar en S/** (sin límite fijo), con recalculo automático de Necesidades, Deseos y Ahorro. |
| 💳 **Ecosistema Multitarjeta Perú** | Alterna y registra gastos con **BCP / iO**, **BBVA**, **INTERBANK**, **YAPE**, **SIP**, **PLIN** o Efectivo. Calcula días restantes de cierre, fecha de pago y porcentaje de **Cashback**. |
| 👤 **Mi Cuenta 100% Editable** | Actualiza nombre, correo, teléfono, **contraseña**, ingreso, meta de ahorro, tarjeta principal, días de corte/pago, deuda actual y porcentaje de cashback. |
| 🔐 **Autenticación Multiusuario** | Inicio de sesión y registro con cuentas independientes y persistencia local y en base de datos. |
| 🛡️ **Panel de Administrador** | Control total de cuentas (`ADMIN`): métricas globales, creación/edición/suspensión/eliminación de usuarios e **inspección en vivo** del Dashboard de cualquier cuenta. |
| 📴 **PWA Offline-First** | Service Worker + `manifest.json` + motor local que permite registrar gastos, consultar tu balance y usar el planificador **incluso sin internet**. |
| 🤖 **Asesor Financiero IA (Gemini)** | Chatbot flotante conectado a **Google Gemini API** adaptado dinámicamente a tu ingreso, ahorro y tarjeta, con modo respaldo inteligente offline. |
| 📊 **Exportación CSV & Respaldo JSON** | Descarga tu historial de gastos en **CSV (Excel)** o realiza un **respaldo completo `.json`** para migrar tus cuentas entre Windows 11, macOS y tu celular. |

---

## 📦 Descargar Versión Portable (v1.0.0)

No requiere instalación ni configuración de base de datos para empezar a usarla al instante:

| Plataforma | Archivo Portable | Requisitos |
| :--- | :--- | :--- |
| 🪟 **Windows 11 (x64)** | `FinanzApp-2026-v1.0.0-Windows11-Portable.exe` | Windows 10 / Windows 11 (64-bit) — *Doble clic y listo* |
| 🍎 **macOS (Apple Silicon M1/M2/M3/M4)** | `FinanzApp-2026-v1.0.0-macOS-arm64.dmg` / `.zip` | macOS 12+ |
| 🍎 **macOS (Intel x64)** | `FinanzApp-2026-v1.0.0-macOS-x64.dmg` / `.zip` | macOS 12+ |

👉 **[Descargar desde GitHub Releases (v1.0.0)](https://github.com/Daniel-ux1026/FinanzApp-2026/releases/latest)**

> **Nota sobre sincronización:** La versión portable funciona **100% offline** de forma independiente guardando tus datos de manera segura en tu equipo. Si además inicias el servidor Spring Boot en `localhost:8080`, la aplicación se sincronizará automáticamente con tu base de datos MySQL y Gemini AI.

---

## 🏗️ Arquitectura del Proyecto

```mermaid
flowchart TD
    subgraph Clients["💻 Clientes Multiplataforma"]
        Desktop["Desktop Portable (Electron)\nWindows 11 .exe / macOS .dmg"]
        PWA["Web App & PWA (React + Vite)\nOffline-First + Service Worker"]
    end

    subgraph Backend["⚙️ Backend REST API (Opcional / Sync)"]
        Spring["Spring Boot 3.2 (Java 17)"]
        Auth["Auth & Admin Controller"]
        Budget["Dashboard, Gastos & Tarjeta Services"]
        AI["Gemini AI Advisor Service"]
    end

    subgraph Data["🗄️ Persistencia Híbrida"]
        MySQL[("MySQL 8.0\nfinance_app")]
        LocalStore[("LocalStorage / PWA Cache\nRespaldo JSON & CSV")]
        GeminiAPI["☁️ Google Gemini API"]
    end

    Desktop --> LocalStore
    PWA --> LocalStore
    Desktop -.->|Auto-Sync :8080| Spring
    PWA -.->|Proxy /api| Spring
    Spring --> Auth & Budget & AI
    Auth & Budget --> MySQL
    AI --> GeminiAPI
```

### 📂 Estructura de Carpetas

```text
FinanzApp-2026/
├── .github/workflows/release.yml   # CI/CD automático para builds portables Windows 11 y macOS
├── docs/images/                    # Imágenes profesionales del README
├── database/schema.sql             # Script SQL completo (MySQL 8) + datos iniciales
├── backend/                        # API REST Spring Boot 3 + JPA + Gemini AI
├── frontend/                       # React 18 + Vite + Tailwind CSS + Chart.js + PWA
├── desktop/                        # Empaquetador portable Electron (Windows 11 .exe & macOS .dmg/.zip)
├── start.bat                       # Script rápido para iniciar Backend + Frontend en Windows
└── stop.bat                        # Script seguro para detener puertos 8080 y 5173
```

---

## 🛠️ Instalación y Desarrollo Local (Full-Stack)

### Prerrequisitos
- **Java 17+** y **Maven 3.8+**
- **Node.js 18+** (o v20+/v24+)
- **MySQL 8.0+** (opcional si solo usas el modo PWA/Desktop Offline)

### 1. Clonar el repositorio
```bash
git clone https://github.com/Daniel-ux1026/FinanzApp-2026.git
cd FinanzApp-2026
```

### 2. Configurar Base de Datos y Variables de Entorno
Importa el script SQL en MySQL:
```bash
mysql -u root -p < database/schema.sql
```
Copia el archivo de ejemplo y coloca tus credenciales locales (nunca subas tu `.env` real):
```bash
cp backend/.env.example backend/.env
```
En `backend/.env` o en tus variables de entorno del sistema define:
- `DB_USERNAME` (por defecto `root`)
- `DB_PASSWORD` (por defecto `root`)
- `GEMINI_API_KEY` (obtén tu clave en [Google AI Studio](https://aistudio.google.com/apikey))

### 3. Iniciar el Proyecto
- **Opción rápida en Windows:** ejecuta doble clic en `start.bat` (y `stop.bat` para cerrar los servicios limpiamente).
- **Opción manual:**
  ```bash
  # Terminal 1: Backend (http://localhost:8080)
  cd backend
  mvn spring-boot:run

  # Terminal 2: Frontend PWA (http://localhost:5173)
  cd frontend
  npm install
  npm run dev
  ```

### 4. Compilar Versión Portable (.exe / macOS) Localmente
```bash
# 1. Compilar Frontend
cd frontend && npm install && npm run build

# 2. Copiar bundle al empaquetador Desktop
rm -rf ../desktop/web && cp -r dist ../desktop/web

# 3. Generar ejecutable portable
cd ../desktop && npm install
npm run build:win   # Genera .exe portable para Windows 11 en desktop/release/
npm run build:mac   # Genera .dmg y .zip para macOS (ejecutar en macOS o vía GitHub Actions)
```

---

## 🔑 Cuentas de Prueba Preconfiguradas

| Rol | Correo Electrónico | Contraseña | Permisos |
| :--- | :--- | :--- | :--- |
| 👤 **Usuario Estándar** | `usuario@financeapp.com` | `123456` | Dashboard, Mis Gastos, Planificador, Mi Cuenta |
| 🛡️ **Administrador** | `admin@financeapp.com` | `admin123` | Todo lo anterior + **Panel de Administrador** (Control Total) |

---

## 📄 Licencia

Distribuido bajo la licencia **MIT**. Consulta el archivo [`LICENSE`](./LICENSE) para más detalles.

<div align="center">
  Desarrollado por <a href="https://github.com/Daniel-ux1026"><strong>Daniel-ux1026</strong></a> • 2026
</div>
