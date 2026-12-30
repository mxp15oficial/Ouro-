# Arquitetura planejada — OURO

## Princípios
- OURO é independente de MXP$15 e 365.
- Separação entre interface pública, serviços de conta, catálogo, promoções e administração.
- Permissões aplicadas no servidor; o navegador nunca decide quem é administrador.
- Registro de auditoria para ações administrativas.
- Segredos somente em variáveis protegidas do ambiente de hospedagem.
- Recursos financeiros e jogos regulados permanecem desativados até confirmação documentada de autorização legal.

## Módulos
- **Início:** destaques, busca e catálogo.
- **Promoções:** eventos, rebate, VIP, códigos e histórico.
- **Conta:** cadastro, autenticação, perfil, segurança e suporte.
- **Carteira demonstrativa:** créditos sem valor monetário, sem depósito ou saque real.
- **Administração:** gestão de usuários, catálogo, campanhas, relatórios e trilha de auditoria, com acesso restrito ao operador autorizado.

## Futuras integrações condicionadas
A arquitetura poderá receber provedores de identidade, banco de dados, jogos e pagamentos somente após revisão jurídica, licenciamento/autorização aplicável, avaliação de segurança e aprovação explícita do responsável. Nenhuma integração deve ser ligada por simples configuração de interface.

## Segurança e integridade
- Autorização server-side e princípio do menor privilégio.
- Validação de entrada e proteção contra abuso.
- Limites de taxa, logs e monitoramento.
- Operações sensíveis com idempotência e trilha de auditoria.
- Não armazenar dados de cartão, senhas em texto puro ou chaves Pix sem necessidade e base legal.
- Testes automatizados para permissões, saldo e integridade transacional antes de qualquer lançamento.

## Estado
Este documento descreve uma arquitetura-alvo. Os módulos de backend, autenticação, banco de dados, jogos reais e pagamentos ainda não estão implementados.
