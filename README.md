# 🤖 Bloger WordPress - Generador Automático de Posts Tecnológicos

Un sistema automatizado que genera posts de blog sobre tecnología usando **Gemini AI** y los publica automáticamente en **WordPress**.

## ✨ Características

- 🧠 **Generación de contenido con IA**: Utiliza Gemini AI para crear posts profesionales sobre tecnología
- 🏷️ **Categorización automática**: Asigna categorías y etiquetas relevantes automáticamente
- 🖼️ **Imágenes destacadas**: Genera descripciones para imágenes representativas
- ⏰ **Automatización programada**: Publica posts cada 6 horas automáticamente
- 🎯 **Temas especializados**: 12 categorías de tecnología diferentes
- 📝 **Contenido SEO-friendly**: Títulos y descripciones optimizados para motores de búsqueda

## 🚀 Temas de Tecnología Disponibles

- Inteligencia Artificial y Machine Learning
- Ciberseguridad y hacking ético
- Desarrollo de software y programación
- Blockchain y criptomonedas
- Cloud Computing y DevOps
- Internet de las Cosas (IoT)
- Realidad Virtual y Aumentada
- Automatización y robótica
- Big Data y Analytics
- Desarrollo móvil y apps
- Gaming y tecnología de videojuegos
- Startups y emprendimiento tecnológico

## 🛠️ Configuración

### 1. Instalación

```bash
$ npm install
```

### 2. Variables de Entorno

Crea un archivo `.env` en la raíz del proyecto con las siguientes variables:

```env
# Configuración de Gemini AI
GEMINI_API_KEY=tu_api_key_de_gemini_aqui

# Configuración de WordPress
WORDPRESS_URL=https://tu-blog-wordpress.com
WORDPRESS_USER=tu_usuario_wordpress
WORDPRESS_PASSWORD=tu_password_wordpress

# Configuración del servidor
PORT=3000
```

### 3. Obtener API Key de Gemini

1. Ve a [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Crea una nueva API key
3. Copia la key y pégala en tu archivo `.env`

## 🚀 Uso

### Desarrollo

```bash
# Modo desarrollo con hot reload
$ npm run start:dev

# Modo producción
$ npm run start:prod
```

### API Endpoints

#### Generar Post de Tecnología
```bash
POST /api/generate-tech-post
Content-Type: application/json

{
  "topic": "Inteligencia Artificial y Machine Learning" // Opcional
}
```

#### Obtener Temas Disponibles
```bash
GET /api/topics
```

#### Generar Post Automático (Legacy)
```bash
POST /api/generate-post
```

## ⚙️ Funcionamiento

1. **Automatización**: El sistema genera posts automáticamente cada 6 horas
2. **Generación de Contenido**: Gemini AI crea contenido profesional sobre tecnología
3. **Publicación**: Los posts se publican automáticamente en WordPress con:
   - Título SEO-friendly
   - Contenido completo (800-1200 palabras)
   - Categoría apropiada
   - Etiquetas relevantes
   - Imagen destacada (descripción generada)

## 📝 Estructura del Proyecto

```
src/
├── api/           # Controladores de API
├── automator/     # Servicio de automatización
├── gemini/        # Servicio de IA (Gemini)
├── wordpress/     # Servicio de WordPress
└── app.module.ts  # Módulo principal
```

## 🔧 Personalización

### Modificar Temas
Edita el array `topics` en `src/gemini/gemini.service.ts` para agregar o modificar temas.

### Cambiar Frecuencia de Publicación
Modifica el cron job en `src/automator/automator.service.ts`:
```typescript
@Cron('0 */6 * * * *') // Cada 6 horas
```

### Personalizar Prompts
Modifica el método `createTechBlogPrompt()` en `src/gemini/gemini.service.ts` para ajustar el estilo de escritura.

## 🧪 Testing

```bash
# Tests unitarios
$ npm run test

# Tests e2e
$ npm run test:e2e

# Coverage
$ npm run test:cov
```

## 📄 Licencia

MIT License
