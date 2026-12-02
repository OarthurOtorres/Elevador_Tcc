const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const { SerialPort } = require('serialport');
const { ReadlineParser } = require('@serialport/parser-readline');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(__dirname));

let emergenciaReal = false;

const portaSerial = new SerialPort({
    path: 'COM7',
    baudRate: 9600,
    autoOpen: true
});

const parser = portaSerial.pipe(new ReadlineParser({ delimiter: '\n' }));

portaSerial.on('open', () => {
    console.log('✅ Bluetooth HC-05 conectado na COM7!');
    io.emit('status_serial', { conectado: true, msg: 'Status: Online (Bluetooth COM7)' });
});

portaSerial.on('error', (err) => {
    console.error('❌ Erro na porta serial:', err.message);
    io.emit('status_serial', { conectado: false, msg: 'Erro na COM7: ' + err.message });
});

parser.on('data', (linha) => {
    const dadoLimpo = linha.trim();
    if (!dadoLimpo) return;

    if (dadoLimpo === '*X1') {
        emergenciaReal = true;
        io.emit('sync_estado', { emergencia: true });
    } else if (dadoLimpo === '*X0') {
        emergenciaReal = false;
        io.emit('sync_estado', { emergencia: false });
    }

    console.log('⬅️ Arduino enviou:', dadoLimpo);
    io.emit('dado_serial', dadoLimpo);
});

io.on('connection', (socket) => {
    console.log('📱 Tela conectada:', socket.id);

    socket.emit('status_serial', {
        conectado: portaSerial.isOpen,
        msg: portaSerial.isOpen ? 'Status: Online (Bluetooth COM7)' : 'Status: Aguardando COM7...'
    });

    socket.emit('sync_estado', { emergencia: emergenciaReal });

    socket.on('comando', (cmd) => {
        console.log('➡️ Comando enviado ao Arduino:', cmd);
        if (portaSerial.isOpen) {
            portaSerial.write(cmd, (err) => {
                if (err) console.error('Erro ao enviar comando:', err.message);
            });
        }
    });
});

const PORTA_HTTP = 3000;
server.listen(PORTA_HTTP, '0.0.0.0', () => {
    console.log(`🚀 Servidor SCADA Online! Acesse: http://localhost:${PORTA_HTTP}`);
});