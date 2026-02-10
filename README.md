# 🚩 Evaluación Técnica: Despliegue de Infraestructura Segura

Este repositorio contiene una aplicación Node.js básica. Tu objetivo es realizar el despliegue profesional en un servidor Linux (Ubuntu Server) siguiendo los estándares de seguridad y disponibilidad solicitados.

---

## 🎯 Objetivos Obligatorios

### 1. Hardening de Acceso

- **SSH Seguro**: Configurar el acceso mediante llaves autorizadas.
- **Bloqueo de Credenciales**: Inhabilitar por completo el acceso al servidor mediante contraseñas.
- **Root**: El acceso directo como root debe estar restringido (solo usuario con privilegios sudo).

### 2. Gestión de Recursos

- **Memoria Extendida**: Configurar un área de intercambio (Swap) de exactamente 2GB.
- **Persistencia**: La configuración debe sobrevivir a un reinicio del sistema.

### 3. Seguridad de Red (Firewall)

- **Política de Denegación**: Cerrar todos los puertos del servidor por defecto.
- **Excepciones**: Habilitar únicamente el tráfico necesario para administración remota y servicios web estándar (HTTP/HTTPS).

### 4. Integración y Despliegue

- **Acceso a Repositorio**: Configurar la conexión con GitHub mediante Deploy Keys (solo lectura) para este repositorio.
- **Clonación**: El proyecto debe residir en una ruta de servidor estándar para aplicaciones web.
- **Gestión de Procesos**: La aplicación debe ser administrada por un gestor de procesos que garantice:
  - Reinicio automático en caso de fallo.
  - Carga automática al iniciar el sistema (boot).
  - Nombre del proceso: `web-api`.

### 5. Servidor Web y Proxy

- **Proxy Inverso**: Implementar Nginx como capa frontal.
- **Configuración**: El tráfico entrante por el puerto estándar web debe ser redirigido internamente a la aplicación Node.js que corre en el puerto 3000.
- **Optimización**: El cliente no debe poder acceder directamente al puerto 3000 desde el exterior.

---

## 🔍 Verificación del Instructor

Se considerará la evaluación como **APROBADA** si se cumplen los siguientes puntos:

- ✅ **Prueba de Password**: Al intentar entrar por SSH sin la llave privada, el servidor debe cortar la conexión inmediatamente.
- ✅ **Prueba de Swap**: El comando de estado de memoria debe reflejar los 2GB activos.
- ✅ **Prueba de Firewall**: Un escaneo de puertos o el estado del firewall debe mostrar solo 3 puertos abiertos.
- ✅ **Prueba de Persistencia**: Tras un `sudo reboot`, la aplicación debe estar disponible en la IP pública en menos de 60 segundos sin intervención manual.
- ✅ **Logs**: El alumno debe ser capaz de mostrar los logs en tiempo real de la aplicación activa.

---

## 💻 Código Base (server.js)

```javascript
const http = require("http");
const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader("Content-Type", "text/html");
  res.end(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Server Status</title>
      <style>
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px;
        }
        .container {
          background: white;
          border-radius: 20px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
          padding: 60px 40px;
          text-align: center;
          max-width: 500px;
          width: 100%;
          animation: fadeIn 0.6s ease-out;
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .status-icon {
          font-size: 80px;
          margin-bottom: 20px;
          animation: pulse 2s ease-in-out infinite;
        }
        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.1);
          }
        }
        h1 {
          color: #333;
          font-size: 32px;
          margin-bottom: 15px;
          font-weight: 700;
        }
        .status {
          display: inline-block;
          color: #10b981;
          background: #d1fae5;
          padding: 8px 20px;
          border-radius: 20px;
          font-weight: 600;
          margin-bottom: 20px;
          font-size: 18px;
        }
        p {
          color: #666;
          font-size: 16px;
          line-height: 1.6;
          margin-bottom: 30px;
        }
        .footer {
          margin-top: 40px;
          padding-top: 30px;
          border-top: 2px solid #f0f0f0;
          color: #999;
          font-size: 14px;
          font-weight: 500;
        }
        .footer strong {
          color: #667eea;
          font-weight: 700;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="status-icon">🚀</div>
        <h1>Server Status</h1>
        <span class="status">ONLINE</span>
        <p>Despliegue verificado correctamente. El servidor está funcionando sin problemas.</p>
        <div class="footer">
          By <strong>AppWise Academy</strong>
        </div>
      </div>
    </body>
    </html>
  `);
});
server.listen(3000, "127.0.0.1");
```

---

**By AppWise Academy**
