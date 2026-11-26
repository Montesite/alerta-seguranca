# Alerta Segurança — contrato de direção

## Mundo: infraestrutura bem passada
Artefatos: feixe de cabos organizado, canaleta/eletroduto, caixa de passagem com parafusos, patch panel com identificação, quadro/rack montado, abraçadeira, poste com fiação embolada (o contraexemplo).
Famílias: (a) cabeamento (feixe, canaleta, abraçadeira) · (b) caixas e quadros (caixa de passagem, rack) · (c) campo (poste, fachada de condomínio).
Escolhido: **o feixe de 3 cabos (vermelho, azul, marinho) que percorre a página** como fio condutor; caixas de passagem marcam as paradas da trajetória.

## Dials
Variância 7 · Movimento 5 · Densidade 4. Tema claro (60% branco), vermelho em campos inteiros, azul em capítulo próprio.

## Esqueleto
- Nav: barra fina branca 72px, logo colorida à esquerda (fundo branco), 5 links + CTA vermelho. Drawer abaixo de 1100px.
- Hero: **editorial deslocado**. Coluna estreita com H1 "Alerta Segurança", H2 slogan, sub e 2 CTAs; foto de câmeras com conduíte sangrando para a direita e para baixo; o feixe de 3 cabos sai da margem esquerda por baixo dos CTAs e entra na foto (desenha no load).
- 1 Problema (campo vermelho): frase grande do mercado + **antes/depois com clip-path** (poste embolado x cabos organizados, imagens ilustrativas) com alça arrastável (input range acessível).
- 2 Serviços: **bento sem gap** (linhas de 1px), 7 itens = CFTV 2x2 com foto + portaria (azul) 2x1 + manutenção (foto) 2x1 + linha de 4 células com tratamentos diferentes (foto, branco, marinho, foto).
- 3 Condomínios (capítulo azul): texto do mercado + foto vertical de prédio com reveal por clip-path + CTA WA pré-preenchido.
- 4 Trajetória: **trilho horizontal com cabo e 4 caixas de passagem** (distribuição e monitoramento, internet via satélite, estruturação da Alerta, hoje). Scroll-snap no mobile.
- 5 Missão, visão e valores: missão e visão em texto grande (coluna 5) + **slices com accordion** para os 5 valores (coluna 7).
- Fechamento: faixa vermelha com CTA WhatsApp + linha de contato (e-mail, endereço, horário, Instagram) + rodapé branco com logo, CNPJ e selo MonteSite.

## 4 componentes-assinatura
Antes/depois clip-path · bento sem gap · cabo com caixas de passagem (linhas) · slices com accordion.

## 2 movimentos
Desenho de linha (feixe do hero no load, cabo da trajetória ao entrar na tela) · reveal de imagem por clip-path (foto do hero, foto do capítulo azul).

## Cor (Committed, vermelho predominante)
- --red #C41C16 (fundo de botão, campo vermelho; branco 5,96:1) · hover #B0170F (7,06:1) · --red-logo #E82820 só em traço/display grande.
- --blue #0F64A8 (texto/ação azul, 6,16:1) · --blue-deep #0B4F87 (capítulo azul, 8,46:1) · --blue-logo #1888D8 só em traço.
- --ink #0E2236 (marinho, texto) · --ink-2 #5A6472 · --surface #F4F7FA (cinza frio) · --line #DCE3EA.
- Erro/foco nunca só por cor.

## Tipografia
Schibsted Grotesk variável (400-800), família única, self-host. Display 700-800 tracking -0.03em; corpo 17px/1.6. Diferente de L&C (Archivo) e Amper (Overpass).

## Raio
Tudo reto (0) nas superfícies e fotos; botões 4px; alça do antes/depois e WhatsApp flutuante redondos (exceção funcional).

## Wireframe
```
[LOGO]            Serviços Condomínios Trajetória Valores Contato [Chamar no WhatsApp]
-------------------------------------------------------------------------------------
 Alerta                         |▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
 Segurança (H1)                 |▓▓ foto câmeras c/ conduíte (sangra) ▓▓▓▓▓▓▓▓▓▓
 Padrão de excelência… (H2)     |▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
 sub                            |▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
 [WhatsApp] [Ver serviços]      |▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
 ═══════ feixe vermelho/azul/marinho ══════╗▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓
-------------------------------------------------------------------------------------
██████████████████ CAMPO VERMELHO ██████████████████████████████████████████████████
 H2 o problema                   | [ antes ◀●▶ depois ]  (clip-path, range)
 parágrafo                       | legenda: imagens ilustrativas
-------------------------------------------------------------------------------------
 H2 Serviços + sub
 +-----------------+--------+--------+
 | CFTV (foto)     | Portaria (azul)  |
 |                 +--------+--------+
 |                 | Manutenção (foto)|
 +--------+--------+--------+--------+
 |Acesso  |Alarmes |Moderniz|Diagnós |
 |(foto)  |(branco)|(marinho)|(foto) |
 +--------+--------+--------+--------+
-------------------------------------------------------------------------------------
████████ CAPÍTULO AZUL ████  H2 condomínios / texto / [WhatsApp]  | foto prédio (clip)
-------------------------------------------------------------------------------------
 H2 Trajetória
 ══[■]══════════[■]══════════[■]══════════[■]══  (cabo desenha)
  distrib.      satélite     estruturação  hoje
-------------------------------------------------------------------------------------
 Missão (grande)          | Excelência técnica            [+]
 Visão (grande)           | Cuidado com os detalhes       [+]
                          | Confiabilidade                [+] …
-------------------------------------------------------------------------------------
██████ FAIXA VERMELHA: H2 Fale com a Alerta + [Chamar no WhatsApp] ██████████████████
 e-mail | endereço | horário | Instagram
 rodapé branco: logo · razão social · CNPJ · selo MonteSite
```
Mobile (<768): tudo em coluna única; foto do hero abaixo do texto em 4:3; bento vira 1 coluna (CFTV 4:3); trilho com scroll-snap horizontal; accordion abaixo de missão/visão.
