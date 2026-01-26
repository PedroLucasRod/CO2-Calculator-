
# 🍃 Calculadora de Emissão de CO₂

Uma aplicação web intuitiva para calcular emissões de CO₂ de viagens entre cidades brasileiras, comparar diferentes meios de transporte e estimar custos de créditos de carbono.

> **Projeto prático do bootcamp GitHub Copilot da DIO**, focado em engenharia de prompts e desenvolvimento assistido por IA com Prof. Pablo Nunes.

---

[![GitHub repo size](https://img.shields.io/github/repo-size/PedroLucasRod/CO2-Calculator-?style=flat-square&color=10b981)](.)

[![GitHub language count](https://img.shields.io/github/languages/count/PedroLucasRod/CO2-Calculator-?style=flat-square&color=10b981)](.)

[![GitHub stars](https://img.shields.io/github/stars/PedroLucasRod/CO2-Calculator-?style=flat-square&color=10b981)](https://github.com/PedroLucasRod/CO2-Calculator-/stargazers)

[![GitHub forks](https://img.shields.io/github/forks/PedroLucasRod/CO2-Calculator-?style=flat-square&color=10b981)](https://github.com/PedroLucasRod/CO2-Calculator-/network/members)

[![License](https://img.shields.io/badge/license-MIT-green?style=flat-square)](LICENSE)

[🎮 Demo ao Vivo](#demo) | [📝 Report Bug](https://github.com/PedroLucasRod/CO2-Calculator-/issues) | [💡 Solicitar Recurso](https://github.com/PedroLucasRod/CO2-Calculator-/issues)

</div>

---

## ✨ Funcionalidades

- 🗺️ **Cálculo automático de distância** entre principais cidades brasileiras
- 🚗 **Comparação de 4 meios de transporte**: Bicicleta, Carro, Ônibus, Caminhão
- 📊 **Visualização comparativa** com barras de progresso coloridas
- 💰 **Estimativa de créditos de carbono** e custos em reais (R$)
- 🎨 **Interface moderna** com animações suaves e responsiva
- ♿ **Acessível e otimizada** para mobile

---

## 🎯 Objetivos de Aprendizado

Este projeto foi desenvolvido para explorar:

- ✅ Engenharia de prompts com GitHub Copilot
- ✅ Modularização de código JavaScript
- ✅ Arquitetura limpa com separação de responsabilidades
- ✅ CSS moderno com custom properties e animações
- ✅ Design mobile-first responsivo
- ✅ Deploy automatizado com GitHub Actions

---

## 🚀 Demo

![Calculadora CO2](image.png)


**[🎮 Acesse a página demo](https://pedrolucasrod.github.io/CO2-Calculator-/)**

---

## 🛠️ Tecnologias

### Frontend

-**HTML5** - Estrutura semântica

-**CSS3** - Estilos modernos com custom properties, Grid e Flexbox

-**JavaScript (ES6+)** - Lógica modular e vanilla

### Ferramentas & Plataformas

-**GitHub Copilot** - Assistente de IA para codificação

-**GitHub Actions** - CI/CD para deploy automatizado

-**GitHub Pages** - Hospedagem estática

### Padrões & Boas Práticas

-**BEM** - Nomenclatura CSS modular

-**Separation of Concerns** - Arquitetura modular

-**Mobile-First** - Design responsivo

-**WCAG** - Acessibilidade web

---

## 📁 Estrutura do Projeto

```

CO2-Calculator-/

├── .github/

│   └── workflows/

│       └── deploy.yaml              # Workflow de deploy automatizado

├── css/

│   └── style.css                    # Estilos globais e componentes

├── js/

│   ├── app.js                       # Orquestração e inicialização

│   ├── calculator.js                # Engine de cálculo de CO₂

│   ├── config.js                    # Configurações e constantes

│   ├── routes-data.js               # Banco de dados de rotas

│   └── ui.js                        # Renderização de componentes

├── index.html                       # Página principal

├── README.md                        # Esta documentação

└── LICENSE                          # Licença MIT

```

---

## 🧩 Arquitetura Modular

| Arquivo | Responsabilidade |

|---------|------------------|

| **routes-data.js** | Banco de dados de cidades e distâncias entre rotas |

| **config.js** | Fatores de emissão, configurações e inicialização |

| **calculator.js** | Engine de cálculo (emissões, comparações, créditos) |

| **ui.js** | Renderização de componentes e utilidades visuais |

| **app.js** | Orquestração de eventos e fluxo da aplicação |

---

## 💻 Como Executar Localmente

### Pré-requisitos

- Navegador moderno (Chrome, Firefox, Safari, Edge)
- Servidor HTTP local (opcional, para melhor compatibilidade)

### Instalação

**1. Clone o repositório**

```bash

gitclonehttps://github.com/PedroLucasRod/CO2-Calculator-.git

cdCO2-Calculator-

```

**2. Abra o projeto**

<details>

<summary><b>Opção 1: Abrir diretamente no navegador</b></summary>

- macOS: `open index.html`
- Windows: `start index.html`
- Linux: `xdg-open index.html`

</details>

<details>

<summary><b>Opção 2: Usar servidor HTTP local</b></summary>

**Python 3:**

```bash

python-mhttp.server8000

```

**Node.js (npx):**

```bash

npxhttp-server

```

**PHP:**

```bash

php-Slocalhost:8000

```

**VS Code Live Server:**

- Instale a extensão "Live Server"
- Clique com botão direito em `index.html` → "Open with Live Server"

</details>

**3. Acesse no navegador**

```

http://localhost:8000

```

---

## 📊 Dados de Emissão

### Fatores de Emissão (kg CO₂/km)

| Transporte | Emissão | Impacto |

|-----------|---------|--------|

| 🚴 Bicicleta | 0 kg/km | Zero emissão |

| 🚌 Ônibus | 0.089 kg/km | Menor (compartilhado) |

| 🚗 Carro | 0.12 kg/km | Moderado |

| 🚚 Caminhão | 0.96 kg/km | Alto |

### Créditos de Carbono

-**1 crédito = 1.000 kg CO₂**

-**Preço estimado: R$ 50,00 - R$ 150,00 por crédito**

-*Baseado em médias de emissão de transporte brasileiro*

---

## 🎨 Funcionalidades em Detalhe

### 1️⃣ Cálculo Automático de Distância

- Selecione origem e destino
- Sistema busca automaticamente a distância entre cidades
- Opção de inserir distância manualmente se necessário

### 2️⃣ Comparação de Meios de Transporte

- Veja emissões de todos os 4 meios de transporte
- Compare com o carro como referência (100%)
- Visualize barras de progresso coloridas por impacto

### 3️⃣ Estimativa de Créditos

- Cálculo automático de créditos necessários
- Estimativa de preço em reais (mín., máx., média)
- Entenda o valor de compensação

### 4️⃣ Design Responsivo

- Interface fluida em desktop, tablet e mobile
- Animações suaves e transições elegantes
- Foco em acessibilidade e experiência do usuário

---

## 🤖 Desenvolvido com GitHub Copilot

Este projeto explorou técnicas de **engenharia de prompts** com GitHub Copilot:

### Técnicas Utilizadas

1.**Prompts Contextuais** - Fornecer contexto claro e estruturado

```

   "Crie uma função que calcule emissão de CO₂ 

   recebendo distância em km e modo de transporte 

   (bicycle, car, bus, truck) com fatores de emissão."

```

2.**Prompts Incrementais** - Evoluir gradualmente a complexidade

```

   "Agora adicione um método que compare todos os 

   meios de transporte e retorne o resultado 

   ordenado por menor emissão."

```

3.**Prompts de Manutenção** - Refatoração e melhorias

```

   "Refatore o código ui.js aplicando BEM naming 

   convention e adicione animações com fadeInUp 

   de 0.6s de duração."

```

---

## 🚢 Deploy Automatizado

O projeto usa **GitHub Actions** para deploy automático no GitHub Pages.

### Configuração

1.**Habilite GitHub Pages** em `Settings > Pages`

- Source: GitHub Actions

2.**O workflow faz automaticamente:**

- ✅ Faz checkout do código
- ✅ Configura GitHub Pages
- ✅ Faz upload dos arquivos
- ✅ Deploy para `github.io`

3.**Resultado**

```

   https://pedrolucasrod.github.io/CO2-Calculator-/

```

### Workflow YAML

```yaml

name: Deploy to GitHub Pages

on:

  push:

    branches: [main]

  workflow_dispatch:


jobs:

  deploy:

    runs-on: ubuntu-latest

    steps:

      - uses: actions/checkout@v4

      - uses: actions/configure-pages@v4

      - uses: actions/upload-pages-artifact@v3

        with:

          path: '.'

      - uses: actions/deploy-pages@v4

```

---

## 🗺️ Roadmap

Funcionalidades planejadas para futuras versões:

- [ ] Adicionar mais cidades brasileiras
- [ ] Integração com API de rotas (Google Maps / OpenStreetMap)
- [ ] Modo escuro (Dark Mode)
- [ ] Exportação em PDF
- [ ] Histórico de cálculos
- [ ] Compartilhamento em redes sociais
- [ ] Internacionalização (i18n)
- [ ] PWA (Progressive Web App)
- [ ] Comparação de rotas alternativas

---

## 🤝 Contribuindo

Contribuições são bem-vindas! Siga estes passos:

1.**Fork o projeto** (`git checkout -b feature/MinhaFeature`)

2.**Commit suas mudanças** com mensagens descritivas

3.**Push para a branch** (`git push origin feature/MinhaFeature`)

4.**Abra um Pull Request** descrevendo as mudanças

### Convenção de Commits

Seguimos [Conventional Commits](https://www.conventionalcommits.org/):

```

feat: Adiciona nova funcionalidade

fix: Corrige um bug

docs: Atualiza documentação

style: Muda formatação (sem afetar lógica)

refactor: Refatora código existente

test: Adiciona ou atualiza testes

chore: Tarefas gerais (deps, build, etc)

```

Exemplo:

```bash

gitcommit-m"feat: adiciona modo escuro à interface"

```

---

## 📝 Licença

Distribuído sob a licença MIT. Veja [`LICENSE`](LICENSE) para mais informações.

---

## 👨‍💻 Autor

**[Pedro Lucas](https://github.com/PedroLucasRod)**

- GitHub: [@PedroLucasRod](https://github.com/PedroLucasRod)
- Projeto: [CO2-Calculator-](https://github.com/PedroLucasRod/CO2-Calculator-)

---

## 🙏 Agradecimentos

-**[DIO - Digital Innovation One](https://www.dio.me/)** - Bootcamp GitHub Copilot

-**[Prof. Pablo Nunes](https://github.com/pabloaluno)** - Instrutor do bootcamp

-**[GitHub Copilot](https://github.com/features/copilot)** - Assistente IA

- Comunidade open source

---

## 📚 Referências

- [MDN Web Docs](https://developer.mozilla.org/) - Documentação web
- [GitHub Copilot Docs](https://docs.github.com/en/copilot) - Documentação oficial
- [Prompt Engineering Guide](https://www.promptingguide.ai/) - Guia de engenharia de prompts
- [BEM Methodology](http://getbem.com/) - Metodologia BEM
- [Web.dev](https://web.dev/) - Boas práticas web

---


### ⭐ Se este projeto ajudou você, considere deixar uma estrela!

**Feito com ❤️ e ☕ durante o bootcamp GitHub Copilot da DIO**

</div>
