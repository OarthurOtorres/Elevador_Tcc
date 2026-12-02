# Elevador Inteligente - TCC EtecLG 🛗

**Curso Técnico em Automação Industrial — 3° AMS**

---

Projeto de automação e controle de um elevador de carga/passageiro utilizando **Arduino Uno** e ambiente **PlatformIO**, com controle de tração, segurança, sinalização sonora e supervisório web.

---

## 🛠️ Tecnologias e Hardware Utilizados

* **Microcontrolador:** Arduino Uno (ATmega328P)
  
* **Linguagem / Framework:** C++ com Framework Arduino (PlatformIO)
  
* **Atuador Principal:** Motor com Driver Ponte H (BTS7960)
  
* **Atuador de Portas:** Servomotor
  
* **Display:** LCD I2C (16x2)
  
* **Comunicação:** Módulo Bluetooth
  
* **Expansão de I/O:** Módulo PCF8574
  
* **Supervisório:** Node.js, WebSockets (Socket.io) e Interface Web em HTML/CSS/JS


---

## 🔌 Diagrama Elétrico e Conexões

<img width="1232" height="847" alt="image" src="https://github.com/user-attachments/assets/e9eb89c1-f05e-4ac7-95fc-69a23bf2f6c9" />

O circuito foi projetado para integrar a eletrônica de potência do acionamento do motor com o sistema de controle digital e sensores do elevador:

- **Controle de Potência (BTS7960):** Conectado aos pinos PWM `D9` e `D10` do Arduino, permitindo o controle de aceleração, desaceleração e sentido de rotação do motor de tração.
- **Expansão I2C (PCF8574):** Interconectado via barramento I2C (pinos `A4` SDA e `A5` SCL) para leitura dos botões de chamada e chaves fim de curso de cada andar.
- **Mecanismos e Sinalização:** O sensor infravermelho aciona a trava de segurança das portas no pino `D8`, enquanto o módulo Bluetooth e o buzzer garantem conectividade sem fio e avisos sonoros de chegada aos andares.

>Para ter acesso a documentação completa acesse [📄 Ver Datasheets e Circuito Elétrico](./docs/datasheets/Documentação.md).

---

## 🎛️ Placa de Circuito Impresso (Shield Customizado)

| Vista Superior (Componentes) | Vista Inferior (Trilhas / Cobre) |
| :---: | :---: |
| <img width="400" alt="PCIVista" src="https://github.com/user-attachments/assets/f0f9dcd9-6b50-4dd6-90f1-e810d0069661" /> | <img width="400" alt="PCIVistaTraseira" src="https://github.com/user-attachments/assets/d69b74a5-5500-4068-a688-b3cb942383ce" /> |

Para garantir maior estabilidade elétrica, eliminar o uso de *protoboards* e conferir um acabamento profissional ao protótipo, foi desenvolvida uma **Placa de Circuito Impresso (PCI)** dedicada para acoplamento direto ao Arduino Uno.

### 🔬 Processo de Fabricação da PCI
A confecção da placa seguiu o processo de fotolitografia artesanal:
1. **Mapeamento e Layout:** Design do circuito impresso desenvolvido no software KiCad.
2. **Transferência de Fotolito:** Impressão do layout do circuito em **papel de retroprojetor (transparência)** com alta densidade de preto.
3. **Insolação e Máscara UV:** Aplicação e cura de **tinta UV fotossensível** exposta à luz ultravioleta para transferência do fotolito para a placa de fenolite/fibra de vidro.
4. **Corrosão e Acabamento:** Banho químico para corrosão do cobre excedente, furação dos ilhós e soldagem dos conectores e componentes.

> 🙏 **Agradecimento Especial:**  
> Um agradecimento muito especial ao **Sérgio Pacheco de Torres**, por todo o apoio técnico, mentoria e por disponibilizar generosamente o espaço e a infraestrutura da sua empresa, a **Premix**, viabilizando a fabricação e montagem da placa de circuito impresso do nosso projeto de TCC.

---

## 🖥️ Interface Supervisória Web (SCADA)

### Tela Inicial:

<img width="1917" height="971" alt="image" src="https://github.com/user-attachments/assets/2eca9a5a-1c11-4133-b927-cc1ff2c89049" />

### Tela de acesso restrito aos administradores/equipe de manutenção:

<img width="1917" height="970" alt="image" src="https://github.com/user-attachments/assets/acbad489-1132-4bdc-bbc7-9368a3feff60" />
 


A interface do supervisório atua como um sistema de monitoramento em tempo real (SCADA) do estado do elevador. Operando em uma **arquitetura Cliente-Servidor** com **Node.js** e **WebSockets (Socket.io)**, o servidor local atua como *gateway* Bluetooth (`HC-05`) e distribui a telemetria pela rede Wi-Fi local (100% offline), permitindo supervisão e controle remoto simultâneos pelo computador e por dispositivos móveis:

- **Acesso Multi-dispositivo em Tempo Real:** Sincronização bidirecional instantânea via WebSockets entre todas as telas conectadas na rede local (PC, celulares e tablets).
- **Monitoramento de Posição:** Exibe em tempo real o andar atual da cabine (com animação gráfica) e o sentido de deslocamento (subindo, descendo ou parado).
- **Gestão de Chamadas e Botoeira Virtual:** Permite realizar chamadas diretamente pela tela, simulando a botoeira física do elevador, com suporte a atalhos de teclado para operação rápida.
- **Diagnóstico e Segurança:** Apresenta indicadores visuais sobre o estado das portas, acionamento do sensor IR (antiesmagamento), leitura dos sensores de fim de curso e intertravamentos de emergência sincronizados entre clientes.
- **Síntese de Voz e Alertas Sonoros:** Utiliza a *Web Speech API* nativa para anunciar vocalmente a chegada aos andares e alertas críticos, além de reproduzir sinais sonoros automáticos ("Ding-Dong" e Sirene).
- **Telemetria Preditiva e Demanda:** Calcula o tempo exato de cada percurso em segundos para alertar sobre possível desgaste mecânico (excesso de atrito no fuso) e exibe gráficos de uso relativo de cada andar.
- **Modo Admin e Override Manual:** Área restrita por senha que permite forçar comandos de motor, alterar configurações internas (como tempo de porta na EEPROM) e alternar entre os modos Automático e Manual.
- **Modo Demonstração (Auto-Loop):** Rotina autônoma de apresentação que movimenta o elevador continuamente entre os andares em uma sequência programada.
- **Exportação de Dados (Datalogger):** Geração e download de relatórios do sistema em formato `.CSV` e logs em `.TXT`, registrando histórico de eventos, horários, andares e métricas de viagem.
---

## 📁 Estrutura do Projeto

```text
Elevador_Tcc/
├── include/               # Arquivos de cabeçalho (.h)
├── src/                   # Código-fonte principal (.cpp)
│   ├── main.cpp           # Loop principal do firmware
│   ├── Logica.cpp         # Lógica de controle dos andares
│   ├── Motor.cpp          # Controle de tração e acionamento da Ponte H
│   ├── Portas.cpp         # Controle de abertura e fechamento das portas (Servo)
│   ├── Display.cpp        # Interface visual no LCD I2C
│   ├── Bluetooth.cpp      # Recepção de comandos via Bluetooth
│   ├── Emergencia.cpp     # Sistema de parada de emergência e interrupções
│   └── DingDong.cpp       # Sinalização sonora de chegada ao andar
├── Supervisorio_html/     # Servidor Gateway e Interface Web SCADA
│   ├── server.js          # Servidor Node.js (ponte Serial Bluetooth <-> WebSockets)
│   ├── package.json       # Dependências do servidor (Express, Socket.io, SerialPort)
│   ├── package-lock.json  # Controle de versões exatas das dependências Node.js
│   ├── index.html         # Estrutura do painel web de monitoramento e controle
│   ├── styles.css         # Estilização visual, animações da cabine e responsividade
│   └── script.js          # Cliente WebSocket, telemetria, síntese de voz e exportação
└── platformio.ini         # Configurações de build e dependências
```

>📖 Guia de Instalação:
>Para ver o tutorial completo de como baixar o código e compilar no VS Code, acesse o [Guia de Execução e Instalação](docs/ComoExecutar.md).

---

## 👥 Integrantes e Orientação

### 👨‍🎓 Alunos Integrantes

---

Arthur Oliveira Torres

Gabriel Moura da Silva

Giovanny Manoel P. Arantes

João Pedro Souza

João Vitor C. de Moura

José Felipe Fiocruci

Júlio César Silva

Kauê Silva Ribeiro

Miguel Oliveira de Moraes

---

### 👨‍🏫 Professor Orientador

Prof. Nivaldo Bertozzo Junior

---

## 🔗 Acesse também:

### 💬 Comunidade: 
Tem alguma dúvida, problema na compilação ou ideia de melhoria? Participe na nossa aba de [Discussões do Repositório](https://github.com/OarthurOtorres/Elevador_Tcc/discussions).

### Site com informações sobre a confecção do trabalho:
https://tccelevadordecarga.my.canva.site/elevadordecargas


