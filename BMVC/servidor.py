import http.server
import socketserver

PORTA = 8080

Handler = http.server.SimpleHTTPRequestHandler

with socketserver.TCPServer(("", PORTA), Handler) as httpd:
    print(f"--- Servidor BMVC I rodando na porta {PORTA} ---")
    print(f"--- Abra http://localhost:{PORTA} no seu navegador ---")
    httpd.serve_forever()