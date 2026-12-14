# Roadmap

## Checkout oficial — dezembro de 2026
- [x] Confirmar nova falha: create-order retornou 500; preflight e calculate-shipping responderam 200.
- [ ] Identificar a causa do 500 — aguarda nova tentativa do usuário com registro específico da falha.
- [ ] Validar criação completa após corrigir a causa confirmada.
- [x] Disponibilizar create-order com autenticação interna e comunicação do navegador.
- [x] Validar comunicação autenticada, cotação Melhor Envio e proteção do pagamento sem cobrança real.
- [x] Executar verificação de segurança.
- [x] Solicitar publicação oficial (commit 0ffebd8).
- [ ] Confirmar versão publicada — publicação solicitada; última consulta ainda indica versão anterior, aguardando processamento da plataforma.
- [x] Relatar limites: domínio respondeu HTTP 200; 45 testes passaram; sem cobrança real, sem validação ponta a ponta do pedido/pagamento/etiqueta.
- [ ] Validar compra completa e vínculo do pedido ao comprador — depende de compra iniciada pelo usuário; não gerar cobrança de teste em produção.

- [x] Diagnosticar Git, commit e ambiente Live.
- [x] Preservar e validar products e product-images do Live.
- [x] Validar esquema, migrations, tipos, políticas e integridade.
- [x] Publicar e testar calculate-shipping com logs.
- [x] Testar Preview em desktop e celular sem compra real.
- [x] Executar Quick scan.
- [x] Publicar frontend somente se todos os testes passarem.
- [x] Validar site publicado e relatar URL, commit e erros.
