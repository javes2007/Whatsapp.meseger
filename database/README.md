# Base de datos

PostgreSQL será la fuente principal de datos. Las migraciones se añadirán antes de desplegar cambios del esquema.

Entidades previstas: users, user_profiles, sessions, refresh_tokens, contacts, conversations, conversation_members, messages, message_attachments, groups y notification_preferences.

Las contraseñas se almacenarán con hash seguro. Los archivos privados requerirán autorización y enlaces temporales.
