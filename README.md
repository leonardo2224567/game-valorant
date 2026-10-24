# Anime Strike

Protótipo de FPS tático local com Vite, Three.js e modelos low-poly procedurais. Os personagens, armas e efeitos são geometria original de treinamento; o projeto não inclui sprites, modelos ou trilhas oficiais.

## Executar

```bash
npm install
npm run dev
```

O Vite disponibiliza o jogo em `http://localhost:5173/`. Para gerar a versão de produção:

```bash
npm run build
```

## Controles

- `W`, `A`, `S`, `D`: mover
- Mouse: mirar
- Clique esquerdo: disparar
- `Q`: habilidade do agente
- `E` pressionado: plantar ou desarmar quando estiver no local correto
- `R`: recarregar
- `1`, `2`, `3`: principal, secundária e faca
- `Z` / roda do mouse: arma anterior / alternar slots
- Clique direito com a faca: ataque pesado
- `Shift`: correr
- `Esc`: pausar
- `B`: abrir a loja durante a fase de compra

## Menu e apresentação

O lobby tem navegação para Jogar, Agentes, Mapas, Arsenal, Perfil, Configurações e Créditos. Jogar lista oito modos, recordes locais e uma fila simulada cancelável; nesta etapa, apenas Partida Rápida inicia a partida atual. Os demais modos estão explicitamente marcados como em desenvolvimento, e o ranqueado informa que depende do treino básico. A galeria reutiliza os modelos 3D rotativos, mostra função, habilidade e indicadores táticos; os cartões de mapa atualizam o mapa escolhido para a partida. O perfil e seus resultados ficam no `localStorage` do navegador. A cena do lobby usa câmera orbital, partículas e iluminação cel-shaded; os agentes têm sombreamento toon e contorno procedural.

O protótipo atual tem cinco mapas e quinze agentes selecionáveis. A partida existente, com bots locais, spike e habilidade `Q`, foi mantida. A fase de compra dura 30 segundos no início de cada metade e 20 segundos nos demais rounds; a vitória é por seis rounds e a economia reinicia na troca de lado. Animações rigadas, bots com economia, modos Treino/Personalizada funcionais, habilidades `E`/`X`, áudio, scoreboard avançado, pós-processamento e outras partes da missão ainda são etapas futuras.

## Economia e catálogo

O balanceamento da economia fica em `src/data/economy.json`; as armas, custos e atributos de combate ficam em `src/data/weapons.json`. O jogo inicia com 800 créditos e sidearm gratuito, abre a loja com `B` durante a preparação, paga recompensas de round/abate/objetivo e oferece compra, venda e recompra do loadout. A economia e os slots são regras puras em `src/economy/economy.js`.

Execute `npm test` para rodar os testes de economia e validação do catálogo.

## Capturas de tela

Capturas do menu e da partida ainda não estão incluídas: este ambiente não tem Playwright, Puppeteer ou outro executor de navegador com captura instalado. Para registrar imagens, abra o endereço local acima e capture as telas no navegador.

## Próximas etapas sugeridas

1. Modularização de lógica, UI, mapas, IA, habilidades e áudio.
2. Fluxos de menu e lobby completos, modos de partida e acessibilidade.
3. Personagens articulados e animações.
4. Mapas temáticos, layouts variados e iluminação.
5. VFX, áudio espacial e pós-processamento.
6. Otimização, testes de fluxo e polimento.
