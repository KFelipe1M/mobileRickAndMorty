# 🌌 mobileRickAndMorty

Aplicação mobile desenvolvida com **Ionic, Angular e Capacitor**, com o objetivo de consultar e apresentar informações da série *Rick and Morty* por meio da Rick and Morty API. O projeto possui duas áreas principais: **Personagens** e **Episódios**, acessíveis por uma navegação em abas.

---
### Links para a API e documentação do RickandMorty
**Repositório da API:** https://github.com/afuh/rick-and-morty-api  
**API:** https://rickandmortyapi.com/  
**Documentação da API:** https://rickandmortyapi.com/documentation

## Identificação do projeto

| Informações gerais|  |
|---|---|
| Aluno | kauã Filipe Moreno Marques |
| Matrícula | 01791750 |
| Professor | JOAO FERREIRA DA SILVA JUNIOR |
| Disciplina | Códigos de alta performance Mobile |
| Tecnologia principal | Ionic + Angular |
| API externa | Rick and Morty API |
| Ambiente testado | Windows 10, em navegador Brave |

## 1. Descrição e objetivo da aplicação

O **Rick and Morty Mobile** é uma aplicação híbrida de consulta desenvolvida com Ionic e Angular que consome dados públicos da **Rick and Morty API** para apresentar informações sobre personagens e episódios da série *Rick and Morty*. A aplicação organiza sua navegação principal por meio de abas e busca demonstrar, na prática, a estruturação de um projeto frontend moderno com consumo de serviços HTTP (`GET`), tipagem e tratamento de respostas JSON, aplicação de filtros e pesquisa, paginação dos resultados e gestão explícita dos diferentes estados da interface.

### 1.1 Tela de Personagens
A área de personagens permite consultar e filtrar os registros disponibilizados pela API. Entre as informações apresentadas para cada personagem estão:

* **Imagem do personagem:** retrato visual retornado pela API para identificação rápida na listagem.
* **Nome:** identificação do personagem na série.
* **Espécie (`species`):** classificação biológica ou tipológica do personagem conforme a API como `Human`, `Alien`, `Humanoid`, `Robot`, `Cronenberg`, `Mythological Creature`, `Animal`, `Poopybutthole` ou `unknown` (quando não definida).
* **Gênero (`gender`):** atributo de gênero registrado na API, cujos valores padrão são `Male`, `Female`, `Genderless` (sem gênero) e `unknown` (desconhecido).
* **Status (`status`):** indica se o personagem está vivo (`Alive`), morto (`Dead`) ou com situação desconhecida (`unknown`), exibidos na interface como vivo, morto ou desconhecido.
* **Origem (`origin`):** local ou dimensão de origem associada ao personagem.
* **Localização atual (`location`):** última localização conhecida do personagem segundo os dados retornados.

A tela também oferece recursos de pesquisa e filtragem incluindo critérios como nome, status, espécie e gênero conforme disponibilizado na interface — permitindo localizar personagens de forma rápida e combinada.

### 1.2 Tela de Episódios
A área de episódios apresenta os episódios cadastrados na API. As informações exibidas incluem:

* **Nome do episódio:** título oficial do episódio.
* **Código de identificação:** padrão de temporada e episódio, como `S01E01`.
* **Data de exibição:** data original em que o episódio foi ao ar.
* **Personagens associados:** informações ou referências aos personagens que participam do episódio, conforme os dados disponibilizados pela API.

A tela oferece pesquisa por nome e/ou código do episódio, além de filtro por temporada conforme implementado na interface, com carregamento de resultados por paginação.

### 1.3 Estados da interface
Durante as consultas, a aplicação pode apresentar quatro estados principais:

* **Carregamento:** exibido enquanto aguarda a resposta da API.
* **Resultados:** exibido quando a consulta retorna registros correspondentes.

---

## 2. Estrutura de pastas e organização do projeto

O projeto utiliza a organização modular do Angular. As páginas ficam separadas por funcionalidade, enquanto modelos e serviços concentram, respectivamente, os formatos dos dados e a comunicação com a API.

A estrutura abaixo apresenta a organização principal da aplicação. Arquivos de configuração, dependências instaladas e arquivos auxiliares também podem existir na raiz.

```text
mobileRickAndMorty/
│
├── src/
│   ├── app/
│   │   │
│   │   ├── explore-container/
│   │   │   └── ...                         # Componente auxiliar do Ionic
│   │   │
│   │   ├── tab1/
│   │   │   ├── tab1-routing.module.ts      # Rota da tela de personagens
│   │   │   ├── tab1.module.ts              # Módulo da tela de personagens
│   │   │   ├── tab1.page.html              # Estrutura visual da tela
│   │   │   ├── tab1.page.scss              # Estilos da tela
│   │   │   ├── tab1.page.ts                # Lógica da tela
│   │   │   └── tab1.page.spec.ts           # Testes da página
│   │   │
│   │   ├── tab2/
│   │   │   ├── tab2-routing.module.ts      # Rota da tela de episódios
│   │   │   ├── tab2.module.ts              # Módulo da tela de episódios
│   │   │   ├── tab2.page.html              # Estrutura visual da tela
│   │   │   ├── tab2.page.scss              # Estilos da tela
│   │   │   ├── tab2.page.ts                # Lógica da tela
│   │   │   └── tab2.page.spec.ts           # Testes da página
│   │   │
│   │   ├── tabs/
│   │   │   ├── tabs-routing.module.ts      # Rotas das abas
│   │   │   ├── tabs.module.ts              # Módulo de navegação
│   │   │   ├── tabs.page.html              # Barra de abas
│   │   │   ├── tabs.page.scss              # Estilos da navegação
│   │   │   └── tabs.page.ts                # Lógica da navegação
│   │   │
│   │   ├── models/
│   │   │   └── episode.model.ts            # Interfaces dos dados de episódios
│   │   │
│   │   ├── services/
│   │   │   └── rick-and-morty.service.ts   # Requisições à API
│   │   │
│   │   ├── app-routing.module.ts           # Rotas principais da aplicação
│   │   ├── app.component.html              # Componente raiz
│   │   ├── app.component.scss              # Estilos do componente raiz
│   │   ├── app.component.ts                # Lógica do componente raiz
│   │   └── app.module.ts                   # Módulo principal Angular
│   │
│   ├── assets/                             # Imagens e recursos estáticos
│   ├── environments/                       # Configurações de ambiente
│   ├── theme/                              # Variáveis e temas do Ionic
│   ├── global.scss                         # Estilos globais
│   ├── index.html                          # Documento HTML principal
│   ├── main.ts                             # Inicialização da aplicação
│   └── test-setup.ts                       # Configuração do ambiente de testes
│
├── capacitor.config.ts                     # Configuração do Capacitor
├── angular.json                            # Configuração do Angular CLI
├── package.json                            # Dependências e scripts npm
├── package-lock.json                       # Versões bloqueadas das dependências
├── tsconfig.json                           # Configuração do TypeScript
├── README.md                               # Instruções do projeto
├── LICENSE                                 # Licença do projeto
└── .gitignore                              # Arquivos ignorados pelo Git
```

### 2.1 Organização modular

O projeto utiliza módulos Angular (NgModules). Cada página possui seu próprio módulo e arquivo de rotas, enquanto o módulo `tabs` organiza a navegação entre as páginas. Essa separação facilita a manutenção e evita concentrar toda a aplicação em um único arquivo.

---

## 3. Tecnologias, linguagens, bibliotecas e versões

As versões abaixo correspondem às declarações encontradas no `package.json` do projeto. Uma faixa iniciada por `^` ou `~` representa uma regra de compatibilidade de versão definida pelo npm, não necessariamente uma versão única instalada em qualquer computador.

### 3.1 Tecnologias e dependências

| Tecnologia / biblioteca | Versão declarada |
|---|---:|
| Angular (`@angular/*`) | 22.3.2 |
| Angular CLI (`@angular/cli`) | 22.3.0 |
| Angular Build (`@angular/build`) | 22.3.0 |
| Ionic Angular (`@ionic/angular`) | ^9.0.0 |
| Ionic Angular Toolkit | ^13.0.0 |
| TypeScript | ~6.0.0 |
| RxJS | ~7.8.0 |
| Capacitor Core | 9.2.0 |
| Capacitor CLI | 9.2.0 |
| Capacitor App | 9.0.2 |
| Capacitor Haptics | 9.0.0 |
| Capacitor Keyboard | 9.0.0 |
| Capacitor Status Bar | 9.0.2 |
| Ionicons | ^8.1.0 |
| tslib | ^2.3.0 |

### 3.2 Linguagens e formatos

- **TypeScript:** linguagem utilizada para a lógica das páginas, serviços, modelos e integração com a API.
- **HTML:** estrutura dos componentes e das telas.
- **SCSS/CSS:** estilização dos componentes e da interface.
- **JSON:** formato utilizado nas respostas da API e nos arquivos

### 4. Obtendo o código-fonte

O projeto pode ser obtido de duas maneiras: clonando o repositório utilizando Git ou realizando o download manual dos arquivos diretamente pelo GitHub.

### 4.1. Clonar o repositório (Git Clone)

Para obter o projeto através do Git, é necessário ter o Git instalado no computador.

Abra o terminal (PowerShell, CMD ou Git Bash).

Acesse a pasta onde deseja armazenar o projeto.

Execute o comando:
```bash
git clone https://github.com/KFelipe1M/mobileRickAndMorty
```

Entre no diretório criado:

```bash
cd mobileRickAndMorty_main
```

Instale as dependências:
```bash
npm install
```

Após a instalação, o projeto estará preparado para execução.
```bash
npm install
```

### 5.2. Opção 2 - Download manual pelo GitHub

Caso não possua Git instalado, também é possível obter o projeto diretamente pelo navegador.

1. Acesse o repositório público: `https://github.com/SEU-USUARIO/mobileRickAndMorty`
2. Clique no botão **Code**.
3. Selecione a opção **Download ZIP**.
4. Aguarde o download do arquivo compactado.
5. Extraia o conteúdo utilizando o Explorador de Arquivos do Windows.
6. Abra a pasta extraída.
7. Clique com o botão direito em uma área vazia da pasta e selecione a opção para abrir o terminal, ou abra o terminal e navegue até o diretório:
   
```bash
cd C:\Projetos\mobileRickAndMorty
```

5.3. Instale as dependências:
```bash
npm install
```

## 5.3. Instalação e execução da aplicação

A aplicação utiliza **Ionic** com **Angular**. Para executar o projeto, é necessário possuir **Node.js** e **npm** instalados, além das dependências do projeto.

### 5.4. Instalação do Ionic CLI

Caso o Ionic CLI ainda não esteja instalado globalmente, execute:

```bash
npm install -g @ionic/cli
```

Para verificar se a instalação foi realizada corretamente:

```bash
ionic --version
```

### 5.5. Instalação das dependências

Dentro da pasta raiz do projeto, execute:

```bash
npm install
```

Esse comando realiza a instalação das bibliotecas e dependências necessárias, incluindo Angular, Ionic, TypeScript, RxJS e Capacitor, conforme definido no `package.json`. Aguarde a conclusão do processo antes de iniciar a aplicação.

### 5.6. Inicialização do projeto Ionic

Para inicializar a configuração do Ionic CLI no projeto, caso necessário, utilize:

```bash
ionic init
```

O comando `ionic init` serve para inicializar ou configurar os metadados do projeto Ionic. Ele não substitui a instalação das dependências e não precisa ser executado a cada inicialização da aplicação. Como o projeto já possui sua configuração Ionic e Capacitor, em uma instalação normal basta instalar as dependências e executar o servidor.

### 5.7. Executar a aplicação

Para iniciar a aplicação no navegador, utilize:

```bash
ionic serve
```

Esse comando inicia o servidor de desenvolvimento do Ionic e disponibiliza a aplicação em um endereço local, normalmente:

```text
http://localhost:8100
```

O terminal informará o endereço e a porta utilizados. Abra o endereço apresentado em um navegador atualizado, como Google Chrome, Microsoft Edge ou Firefox.

O servidor permanece ativo enquanto o terminal estiver em execução. Para encerrar a aplicação, pressione:

```text
Ctrl + C
```

### 5.8. Executar em uma porta específica

Caso a porta padrão esteja ocupada, é possível definir outra porta:

```bash
ionic serve --port 8200
```

Nesse caso, acesse:

```
text
http://localhost:8200
```
---
# 6. interface mobile no navegador (DevTools / F12)

Mesmo executando a aplicação no navegador com `ionic serve`, é possível visualizar e testar o comportamento da interface como em um smartphone ou tablet antes de gerar uma compilação nativa. As Ferramentas do Desenvolvedor (DevTools) oferecem um modo de visualização responsiva que ajusta a largura da tela, simula eventos de toque e permite alternar entre diferentes resoluções.

### 6.1. Abrindo o modo responsivo (F12)
Com a aplicação rodando no navegador (por exemplo, em `http://localhost:8100`):

1. Pressione `F12` no teclado (ou `Ctrl + Shift + I` no Windows/Linux; `Cmd + Option + I` no macOS), ou clique com o botão direito do mouse na página e selecione **Inspecionar**.
2. Na barra superior do painel de inspeção, clique no ícone de **Alternar barra de ferramentas de dispositivo / Modo responsivo** (representado por um smartphone e um tablet, geralmente acessível também pelo atalho `Ctrl + Shift + M` no Windows/Linux ou `Cmd + Shift + M` no macOS).
3. A área da aplicação será enquadrada em uma janela de visualização reduzida, simulando o viewport de um dispositivo móvel.

### 6.2. Escolhendo dispositivos, resoluções e orientação
Na barra superior do modo responsivo, você pode ajustar o comportamento da tela de diferentes maneiras:

### 6.3 Escolhendo Dispositivos, Resoluções e Orientação
* **Modelos ou dimensões livres:** escolha um dispositivo na barra superior ou use o modo responsivo para redimensionar manualmente ou informar largura e altura (como `375x812` ou `390x844`).
* **Zoom / escala:** ajuste o nível de zoom (por exemplo, `50%`, `75%` ou `100%`) para visualizar a tela inteira confortavelmente.
* **Rotação:** alterne entre orientação vertical (retrato) e horizontal (paisagem) para observar a adaptação do layout.

Caso o layout demore a se ajustar após mudar a largura ou o dispositivo, atualize a página com `F5` ou `Ctrl + R`. Lembre-se de que a simulação no navegador exige conexão com a internet para buscar os dados da API, valida a interface web e o consumo do serviço, mas não substitui testes em ambiente nativo quando há dependência direta de recursos de hardware ou sistema operacional.

