#  Guia Passo a Passo: Baixar e Executar o Projeto no VS Code

Este documento fornece o tutorial completo para baixar o código-fonte do **Elevador Inteligente**, configurá-lo no **Visual Studio Code** via **PlatformIO IDE**, compilar o firmware no **Arduino Uno** e iniciar o **Servidor Supervisório (Node.js + WebSockets)**.

---

## 📋 1. Pré-requisitos Necessários

Antes de começar, certifique-se de ter os seguintes softwares instalados no seu computador:

1. **Visual Studio Code (VS Code):** [Download do VS Code](https://code.visualstudio.com/)
2. **Node.js (versão LTS):** [Download do Node.js](https://nodejs.org/)
   - *Nota: O Node.js é o motor necessário para rodar o servidor local do supervisório, permitindo conectar ao Bluetooth do Arduino e distribuir a tela para o PC e celular ao mesmo tempo.*
3. **Extensão PlatformIO IDE no VS Code:**
   - Abra o VS Code.
   - Pressione `Ctrl + Shift + X` (ou clique no ícone de quadrados na barra lateral esquerda).
   - Pesquise por **PlatformIO IDE** e clique em **Install**.
   - *Nota: Após a instalação do PlatformIO IDE, é necessário reiniciar o VS Code para que a extensão seja ativada corretamente.*
4. **Cabo USB Tipo A/B:** Para conectar o Arduino Uno ao computador.

---

## 📥 2. Baixando o Código do Repositório

### Download em arquivo ZIP
1. Na página inicial deste repositório no GitHub, clique no botão verde **`<Code>`**.
2. Selecione **Download ZIP**.
3. Após o download, extraia a pasta em qualquer local do seu computador (ex: Área de Trabalho ou Documentos).

---

## 📂 3. Abrindo o Projeto no VS Code

1. Abra o **Visual Studio Code**.
2. No menu superior, clique em **File (Arquivo) ➔ Open Folder... (Abrir Pasta...)** ou use o atalho `Ctrl + K Ctrl + O`.
3. Navegue até a pasta onde você descompactou o projeto (`Elevador_Tcc`) e clique em **Selecionar Pasta**.
4. **Aguarde a inicialização:** O PlatformIO irá identificar o arquivo `platformio.ini` e baixará automaticamente todas as bibliotecas e ferramentas necessárias para o Arduino ATmega328P. Uma barra azul/cinza aparecerá no rodapé do VS Code.

---

## 🛠️ 4. Compilando e Gravando no Arduino

1. Conecte o seu **Arduino Uno** ao computador usando o cabo USB.
2. Na barra inferior esquerda do VS Code (barra de atalhos do PlatformIO), clique nos ícones:
   - **`✓` (Build):** Clique para compilar o código e verificar se não há erros.
   - **`→` (Upload):** Clique para gravar o firmware diretamente no Arduino Uno.
3. Aguarde até aparecer a mensagem **`[SUCCESS]`** no terminal do VS Code.

### ❓ Erro no programa ao abrir ou compilar?
Caso ao compilar apareça algum erro `[FAILED]` ou ocorram avisos de cabeçalho não encontrado (linhas vermelhas sob os `#include`), siga as orientações:

#### Passo 1: Recriar o índice do C/C++ no VS Code
- Pressione `Ctrl + Shift + P`, digite **`PlatformIO: Rebuild C/C++ Project Index`** e pressione `Enter`.
- *Verificação:* Aguarde alguns segundos e confirme se as linhas vermelhas sob os `#include` desapareceram.

#### Passo 2: Executar a compilação de teste
- Clique no ícone de verificação **`✓` (Build)** na barra inferior do VS Code.
- *Verificação:* O painel de Output/Terminal deve finalizar o processo exibindo a mensagem **`[SUCCESS]`** em verde.

---

## 💻 5. Executando o Supervisório Web (Node.js + WebSockets)

Diferente de uma página comum, o supervisório funciona com um **pequeno servidor local em Node.js**. Ele atua como uma **ponte inteligente**: conecta-se ao Bluetooth do Arduino de um lado e envia os dados em tempo real (via WebSockets) para qualquer navegador aberto na sua rede Wi-Fi local — **sem precisar de internet**.

### Passo 1: Emparelhar o Módulo HC-05 e descobrir a Porta COM
1. Ligue o circuito do Arduino para alimentar o módulo Bluetooth HC-05 (o LED vermelho do HC-05 começará a piscar rapidamente).
2. No Windows, acesse **Configurações > Bluetooth e dispositivos > Adicionar dispositivo**.
3. Selecione a opção **Bluetooth** e escolha o dispositivo **HC-05** na lista.
4. Quando solicitado o PIN de emparelhamento, digite `1234` ou `0000` e confirme.
5. Abra o **Gerenciador de Dispositivos** do Windows, expanda **Portas (COM e LPT)** e anote o número da porta de saída do Bluetooth (ex: `COM7`).
6. No VS Code, abra o arquivo `Supervisorio_html/server.js` e verifique se o número da porta está igual ao do seu Windows:
   ```javascript
   const PORTA_BLUETOOTH = 'COM7'; // Altere se o seu Windows atribuiu outra porta COM


### Passo 2: Instalar as bibliotecas do Servidor (apenas na primeira vez)
No VS Code, abra o terminal integrado pressionando Ctrl + ' (ou menu Terminal > New Terminal).

Digite o comando abaixo para entrar na pasta do supervisório e aperte Enter:

Bash
cd Supervisorio_html
Digite o comando para baixar automaticamente as bibliotecas do servidor (express, socket.io e serialport):

Bash
npm install
(Aguarde alguns segundos até a instalação concluir e o cursor voltar a piscar).


### Passo 3: Ligar o Servidor Supervisório
Ainda dentro da pasta Supervisorio_html no terminal, digite:

Bash
node server.js
O terminal confirmará que o servidor está no ar e conectado ao elevador:

O LED do módulo HC-05 mudará seu padrão de piscada (passando a piscar em intervalos mais longos), confirmando que a comunicação Bluetooth com o servidor foi estabelecida.

Importante: Mantenha essa janela do terminal aberta enquanto estiver usando o elevador.


### Passo 4: Acessar o Painel no Computador e no Celular
Com o servidor rodando, você pode abrir o supervisório em quantos aparelhos quiser ao mesmo tempo:

No mesmo Computador: Abra qualquer navegador (Chrome, Edge, etc.) e digite na barra de endereços:http://localhost:3000

No Celular ou Tablet (pela rede Wi-Fi local):

Conecte o computador e o celular na mesma rede Wi-Fi (pode ser um roteador sem internet ou o roteador portátil/hotspot do celular).

Abra um novo terminal no Windows e digite ipconfig para descobrir o Endereço IPv4 do computador (ex: 192.168.1.15).

No navegador do celular, digite http://IP_DO_COMPUTADOR:3000 (ex: http://192.168.1.15:3000).

Tudo o que você apertar no celular aparecerá instantaneamente na tela do computador e vice-versa.

Com o firmware gravado no Arduino, a placa energizada e o servidor Node.js rodando, o sistema do elevador inteligente está 100% pronto para testes e operação!

Agora você já pode realizar chamadas de andares pelo PC ou celular, monitorar o deslocamento da cabine em tempo real e testar os mecanismos de segurança (como a barreira IR de porta e os botões de emergência).

---

## 🔗 Acesse também:

### 💬 Comunidade:
Tem alguma dúvida, problema na compilação ou ideia de melhoria? Participe na nossa aba de [Discussões do Repositório](https://github.com/OarthurOtorres/Elevador_Tcc/discussions).


### Navegação do Repositório:

[⬅️ Voltar ao README Principal](../../README.md) | [📄 Ver Datasheets e Circuito Elétrico](./docs/datasheets/Documentação.md).
