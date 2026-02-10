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
