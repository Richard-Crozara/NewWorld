# Migração 001 — banco em português

## Escopo

- 14 tabelas, 10 sequências e 31 restrições (a restrição de papel de campanha é substituída por equivalente em português).
- Tabelas, colunas, códigos internos e consultas do backend sincronizados com a API existente.
- **Senha:** a coluna `password` passa a `senha_hash`; os hashes permanecem exatamente os mesmos. A API continua recebendo `senha`.
- **Sessão:** claim JWT `username`, chave local `newworld_token`, variáveis de ambiente e rotas da API permanecem compatíveis.
- Nenhum registro, tabela ou coluna é excluído. Nomes e descrições de personagens, idiomas e antecedentes etc. não são traduzidos automaticamente.
- Atributos, recursos e proficiências duplicados ficam preservados. O backend usa as tabelas complementares; investigar e separar a limpeza estrutural em uma migração posterior.
- Registros complementares ausentes são reconstruídos a partir dos valores antigos; proficiências indisponíveis usam o padrão falso. Não sobrescreve fichas existentes.
- Corrige a consulta por `id` na tabela de participantes, que tem chave composta e não tem essa coluna.

## Teste no pgAdmin

1. Confirme o backup completo original e a cópia `new_world_refatoracao`.
2. Com o backend parado, abra o Query Tool **da cópia**. Abra e execute por inteiro `backend/banco/migracoes/001-padronizacao-portugues.sql`. Não execute no banco original.
3. Confira as mensagens. A migração é transacional; falhas desfazem as alterações. Se houver erro e a sessão permanecer em transação abortada, execute `ROLLBACK;`.
4. Execute `backend/banco/verificar-refatoracao.sql` na cópia: 14 tabelas e fichas completas, além dos totais de registros.
5. Integre os arquivos atualizados na branch de refatoração. No **.env local do backend**, mude somente `DB_NAME` para `new_world_refatoracao`. Não envie o .env ao GitHub ou a terceiros.
6. Inicie o backend e teste login, cadastro, campanhas, participantes, criação/edição da ficha, rolagens, armas e ataques.
7. Só após aprovação, planejar migração definitiva e backup final. O script tem proteção de nome de banco para evitar alterações no original; não alterá-la por conta própria.

O SQL precisa ser executado em PostgreSQL real; verificações estáticas e simulações não substituem os testes na cópia.
