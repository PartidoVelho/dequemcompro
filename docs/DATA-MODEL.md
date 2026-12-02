# Modelo de dados

O catálogo está em src/data/organizations.json. Cada organização tem id estável, name, aliases, logo opcional, legacy e claims.

Cada claim tem id, topic, summary, status, period e sources. Cada fonte tem title e url.

A estrutura separa organização, alegação e evidência. Evite booleanos genéricos como supports_bolsonarism ou hurt_human_rights: eles apagam autoria, período, contexto, grau de certeza e fonte.

Os oito registros antigos foram preservados como itens legados, com status needs-review. A migração não confirma as alegações; os links foram mantidos para facilitar a revisão.
