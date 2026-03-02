# Reto Summer 2026 - Ithaka Frontend Chatbot

## Proposito  
Este proyecto tiene como objetivo desarrollar un componente de asistente conversacional con IA, diseñado para integrarse 
fácilmente en la página web de Ithaka. El componente permitirá a los usuarios interactuar con un chatbot inteligente, 
ofreciendo soporte, guía o acompañamiento en tiempo real, adaptado a las necesidades de cada proyecto o emprendimiento.  
Entre las funcionalidades principales están la respuesta a preguntas frecuentes y el acompañamiento y asesoriamiento en la 
formulación de la postulacion de proyecto a Ithaka para obtener servicios del departamento, sea financiación, mentoría u otro.


## Estructura del Repositorio

Este repositorio contiene dos componentes principales:
```
reto-summer-2026-ithaka-frontend-chatbot/
├── entrepreneur-ai-assistant/     # Librería de componentes
├── testing-app/                   # Aplicación de testing
└── README.md                     # Este archivo
```

1. **entrepreneur-ai-assistant**  
   Biblioteca de componentes compartibles. Su componente central es el chat con el agente de Ithaka.

2. **testing-app**  
   Aplicación simple en React + Next.js que funciona como placeholder de la página de Ithaka.

---

## Cómo construir e instalar la librería

1. Navegar a la carpeta de la librería:
    ```bash
    cd entrepreneur-ai-assistant
    ```

2. Instalar las dependencias:
    ```bash
    npm install
    ```

3. Construir el paquete `.tgz`:
    ```bash
    npm run pack
    ```
    Esto generará un archivo `entrepreneur-ai-assistant-0.1.0.tgz` en la carpeta de la librería.

   (Estos 3 pasos se pueden omitir ya que en la carpeta testing-app ya se encuentra el .tgz)

5. Instalar la librería en el proyecto (por ejemplo, en la `testing-app`):
    ```bash
    npm install entrepreneur-ai-assistant-0.1.0.tgz
    ```

---

## Cómo levantar la Testing App

1. Navegar a la carpeta de la app:
    ```bash
    cd testing-app
    ```

2. Instalar las dependencias:
    ```bash
    npm install
    ```

3. Crear un archivo `.env` en la raíz de la `testing-app` con el siguiente contenido (URL base del backend LangGraph):
    ```env
    NEXT_PUBLIC_LANGGRAPH_URL=http://localhost:8000/api/v1
    ```

4. Levantar la aplicación en modo desarrollo:
    ```bash
    npm run dev
    ```

    La app deberia levantarse en http://localhost:3000/

Notes:
- El proyecto ahora usa el flujo REST + WebSocket directo contra el backend LangGraph (POST `/conversations/init` → WS `/ws?token=...`).
- Si anteriormente veías referencias a `NEXT_PUBLIC_COPILOT_KEY` u otras variables relacionadas con CopilotKit, fueron parte del flujo antiguo. Actualmente el frontend apunta directamente a `NEXT_PUBLIC_LANGGRAPH_URL` y no requiere la clave pública de CopilotKit.
- La carpeta `entrepreneur-ai-assistant` sigue presente y su `.tgz` puede seguir instalándose si necesitás la librería empaquetada. No es necesario recompilarla para usar el flujo WS directo.
