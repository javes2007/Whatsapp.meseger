# Seguridad

- Nunca guardar contraseñas en texto plano; usar Argon2id o bcrypt con parámetros actuales.
- Validar autenticación y pertenencia a cada conversación en el servidor en cada operación.
- No confiar en IDs enviados por el cliente para autorizar lectura o escritura.
- Mantener secretos en variables de entorno y fuera del repositorio.
- Validar tipo, tamaño y contenido de archivos subidos; almacenar en bucket privado.
- Aplicar límites de solicitudes y protección contra fuerza bruta.
- Usar HTTPS en todos los entornos desplegados.
- Implementar y revisar el diseño criptográfico antes de prometer cifrado de extremo a extremo.
