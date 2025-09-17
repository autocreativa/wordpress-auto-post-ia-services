# 🤖 WordPress Auto Post - IA Services

Sistema automatizado de generación y publicación de posts de tecnología en WordPress utilizando Inteligencia Artificial (Gemini AI) y APIs de imágenes.

## 🚀 Características Principales

### ✨ Generación de Contenido con IA
- **Gemini AI Integration**: Generación de contenido profesional usando Google Gemini
- **Contenido Estructurado**: Posts de 1500-2000 palabras con secciones organizadas
- **Temas Actuales**: Enfoque en tendencias tecnológicas de 2024-2025
- **Parsing Robusto**: Sistema de extracción de contenido con fallback automático

### 🎨 Gestión de Imágenes
- **Pexels Integration**: Selección automática de imágenes relevantes
- **Upload Automático**: Subida de imágenes como featured images
- **Keywords Matching**: Búsqueda inteligente basada en el contenido
- **Fallback System**: Sistema de respaldo para garantizar imágenes

### 📝 Gestión de WordPress
- **Auto-categorización**: Creación automática de categorías
- **Tag Management**: Gestión inteligente de etiquetas
- **Featured Images**: Asignación automática de imágenes destacadas
- **REST API**: Integración completa con WordPress REST API

### ⚡ Automatización
- **Cron Jobs**: Programación automática de publicación
- **API Endpoints**: Generación manual y automática
- **Error Handling**: Manejo robusto de errores con reintentos
- **Logging**: Sistema completo de logs para debugging

## 🛠️ Tecnologías Utilizadas

- **Backend**: NestJS (Node.js)
- **IA**: Google Gemini AI
- **Imágenes**: Pexels API
- **CMS**: WordPress REST API
- **Lenguaje**: TypeScript
- **Documentación**: Swagger/OpenAPI

## 📋 Requisitos Previos

- Node.js 18+ 
- npm o yarn
- WordPress con REST API habilitada
- API Key de Google Gemini
- API Key de Pexels (opcional)

## ⚙️ Instalación

1. **Clonar el repositorio**:
```bash
git clone https://github.com/autocreativa/wordpress-auto-post-ia-services.git
cd wordpress-auto-post-ia-services
```

2. **Instalar dependencias**:
```bash
npm install
```

3. **Configurar variables de entorno**:
```bash
cp .env.example .env
```

4. **Configurar el archivo `.env`**:
```env
# Google Gemini AI
GEMINI_API_KEY=tu_api_key_de_gemini

# WordPress Configuration
WORDPRESS_URL=https://tu-sitio-wordpress.com
WORDPRESS_USERNAME=tu_usuario
WORDPRESS_PASSWORD=tu_password_o_app_password

# Pexels API (Opcional - para imágenes de mejor calidad)
PEXELS_API_KEY=tu_api_key_de_pexels

# Automatización
AUTOMATION_ENABLED=true
AUTOMATION_INTERVAL_HOURS=24
AUTOMATION_MAX_POSTS_PER_DAY=3

# Servidor
PORT=3000
NODE_ENV=development
```

## 🚀 Uso

### Desarrollo
```bash
# Modo desarrollo con hot reload
npm run start:dev

# Compilar para producción
npm run build

# Ejecutar en producción
npm run start:prod
```

### Generación Manual de Posts

#### 1. Generar post con tema aleatorio:
```bash
curl -X POST http://localhost:3000/api/generate-tech-post \
  -H "Content-Type: application/json"
```

#### 2. Generar post con tema específico:
```bash
curl -X POST http://localhost:3000/api/generate-tech-post \
  -H "Content-Type: application/json" \
  -d '{"topic": "Inteligencia Artificial Generativa en 2024"}'
```

#### 3. Obtener temas disponibles:
```bash
curl -X GET http://localhost:3000/api/topics
```

### Automatización

El sistema incluye automatización programada que:
- Genera posts automáticamente según el intervalo configurado
- Respeta el límite máximo de posts por día
- Maneja errores automáticamente con reintentos
- Registra todas las actividades en logs

## 📚 API Endpoints

### Generación de Posts
- `POST /api/generate-tech-post` - Generar post de tecnología
- `GET /api/topics` - Obtener temas disponibles
- `POST /api/generate-post` - Generar post (legacy)

### Documentación
- `GET /api/docs` - Documentación Swagger/OpenAPI
- `GET /api/docs-json` - Especificación OpenAPI en JSON

## 🎯 Temas Disponibles

El sistema incluye 12 temas predefinidos de tecnología:

1. **Inteligencia Artificial Generativa en 2024**: ChatGPT, Claude y el futuro de la IA
2. **Ciberseguridad 2024**: Amenazas emergentes y nuevas tecnologías de protección
3. **Desarrollo de software moderno**: Microservicios, containers y DevOps en 2024
4. **Blockchain y Web3**: Tendencias actuales y aplicaciones empresariales
5. **Cloud Computing 2024**: Multi-cloud, edge computing y serverless
6. **Internet de las Cosas (IoT)**: Ciudades inteligentes en 2024
7. **Realidad Virtual y Aumentada**: El metaverso y aplicaciones actuales
8. **Automatización y robótica**: IA en la industria y servicios en 2024
9. **Big Data y Analytics**: Machine Learning y business intelligence actual
10. **Desarrollo móvil 2024**: Flutter, React Native y aplicaciones nativas
11. **Gaming y tecnología**: Cloud gaming, VR y eSports en 2024
12. **Startups tecnológicas**: Fintech, HealthTech y GreenTech emergentes

## 📖 Estructura del Proyecto

```
src/
├── api/                    # Controladores de API
│   └── api.controller.ts   # Endpoints principales
├── automator/              # Servicio de automatización
│   └── automator.service.ts
├── gemini/                 # Integración con Gemini AI
│   └── gemini.service.ts
├── wordpress/              # Integración con WordPress
│   └── wordpress.service.ts
├── rss/                    # Servicio RSS (legacy)
│   └── rss.service.ts
├── app.module.ts           # Módulo principal
└── main.ts                 # Punto de entrada
```

## 🔧 Configuración Avanzada

### Variables de Entorno Detalladas

```env
# === CONFIGURACIÓN DE IA ===
GEMINI_API_KEY=tu_api_key_de_gemini
GEMINI_MODEL=gemini-1.5-flash
GEMINI_MAX_RETRIES=3
GEMINI_TIMEOUT=30000

# === CONFIGURACIÓN DE WORDPRESS ===
WORDPRESS_URL=https://tu-sitio-wordpress.com
WORDPRESS_USERNAME=tu_usuario
WORDPRESS_PASSWORD=tu_password_o_app_password
WORDPRESS_DEFAULT_AUTHOR=1
WORDPRESS_DEFAULT_STATUS=publish

# === CONFIGURACIÓN DE IMÁGENES ===
PEXELS_API_KEY=tu_api_key_de_pexels
IMAGE_FALLBACK_ENABLED=true
IMAGE_QUALITY=high
IMAGE_MAX_SIZE=800x600

# === AUTOMATIZACIÓN ===
AUTOMATION_ENABLED=true
AUTOMATION_INTERVAL_HOURS=24
AUTOMATION_MAX_POSTS_PER_DAY=3
AUTOMATION_RETRY_ATTEMPTS=3
AUTOMATION_RETRY_DELAY=5000

# === CONFIGURACIÓN DEL SERVIDOR ===
PORT=3000
NODE_ENV=development
LOG_LEVEL=debug
CORS_ENABLED=true
```

### Personalización de Contenido

Puedes personalizar los temas editando el array `topics` en `src/gemini/gemini.service.ts`:

```typescript
const topics = [
  'Tu tema personalizado aquí',
  'Otro tema de tecnología',
  // ... más temas
];
```

## 🐛 Troubleshooting

### Problemas Comunes

1. **Error de autenticación con WordPress**:
   - Verificar credenciales en `.env`
   - Usar App Password en lugar de contraseña normal
   - Verificar que el usuario tenga permisos de editor

2. **Error de API de Gemini**:
   - Verificar que la API key sea válida
   - Comprobar límites de cuota
   - Revisar logs para errores específicos

3. **Problemas con imágenes**:
   - Verificar API key de Pexels
   - Comprobar conectividad a internet
   - Revisar permisos de WordPress para subir archivos

### Logs

El sistema genera logs detallados en la consola. Para debugging:

```bash
# Ver logs en tiempo real
npm run start:dev

# Logs específicos por servicio
# - GeminiService: Generación de contenido
# - WordpressService: Subida de posts e imágenes
# - AutomatorService: Automatización y scheduling
```

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia GPL-3.0. Ver el archivo [LICENSE](LICENSE) para más detalles.

## 🆘 Soporte

Si tienes problemas o preguntas:

1. Revisa la documentación de Swagger en `/api/docs`
2. Consulta los logs del sistema
3. Abre un issue en GitHub
4. Contacta al equipo de desarrollo

## 🔮 Roadmap

- [ ] Integración con más servicios de IA (OpenAI, Claude)
- [ ] Soporte para múltiples idiomas
- [ ] Dashboard web para gestión
- [ ] Integración con redes sociales
- [ ] Analytics y métricas de posts
- [ ] Sistema de plantillas personalizables
- [ ] Integración con más CMS (Drupal, Joomla)

---

**Desarrollado con ❤️ por el equipo de AutoCreativa**