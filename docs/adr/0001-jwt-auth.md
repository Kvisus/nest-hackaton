# JWT for authentication

The API is consumed by clients like Bruno, not only a browser. We authenticate with JWT Bearer tokens (login issues a token; requests send `Authorization: Bearer …`) rather than cookie sessions, so auth stays stateless and easy to exercise from an HTTP client.
