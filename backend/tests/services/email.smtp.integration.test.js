import { createServer } from 'node:net';
import { describe, expect, it, vi } from 'vitest';

/**
 * Exercise the real Nodemailer SMTP client through the existing mail service.
 * The fixture binds only loopback on an ephemeral port; it never uses Brevo
 * or reads SMTP credentials from the environment.
 */
describe('email.service — transport SMTP local réel', () => {
    it('authentifie le client et remet un message à un serveur SMTP de test', async () => {
        const sockets = new Set();
        const messages = [];
        const recipients = [];
        const username = 'smtp-fixture-user';
        const password = 'smtp-fixture-password';
        const plainAuth = Buffer.from('\0' + username + '\0' + password).toString('base64');
        let authenticated = false;
        const server = createServer((socket) => {
            sockets.add(socket);
            socket.on('close', () => sockets.delete(socket));
            socket.on('error', () => socket.destroy());
            socket.setEncoding('utf8');
            let buffer = '';
            let data = null;
            let awaitingAuth = false;
            const reply = (line) => socket.write(line + '\r\n');
            const authenticate = (value) => {
                authenticated = value === plainAuth;
                reply(authenticated ? '235 2.7.0 Authentication successful' : '535 Authentication failed');
            };
            reply('220 localhost SMTP fixture');
            socket.on('data', (chunk) => {
                buffer += chunk;
                let end;
                while ((end = buffer.indexOf('\r\n')) !== -1) {
                    const line = buffer.slice(0, end);
                    buffer = buffer.slice(end + 2);
                    if (data !== null) {
                        if (line === '.') {
                            messages.push(data.join('\n'));
                            data = null;
                            reply('250 Message accepted');
                        } else {
                            data.push(line);
                        }
                    } else if (awaitingAuth) {
                        awaitingAuth = false;
                        authenticate(line);
                    } else if (/^(EHLO|HELO) /i.test(line)) {
                        reply('250-localhost');
                        reply('250 AUTH PLAIN');
                    } else if (/^AUTH PLAIN(?: |$)/i.test(line)) {
                        const value = line.slice(10).trim();
                        if (value) {
                            authenticate(value);
                        } else {
                            awaitingAuth = true;
                            reply('334 ');
                        }
                    } else if (/^MAIL FROM:/i.test(line)) {
                        reply(authenticated ? '250 Sender accepted' : '530 Authentication required');
                    } else if (/^RCPT TO:/i.test(line)) {
                        recipients.push(line);
                        reply(authenticated ? '250 Recipient accepted' : '530 Authentication required');
                    } else if (line === 'DATA' && authenticated) {
                        data = [];
                        reply('354 End data with <CRLF>.<CRLF>');
                    } else if (line === 'QUIT') {
                        reply('221 Bye');
                        socket.end();
                    } else {
                        reply('500 Unexpected command');
                    }
                }
            });
        });

        try {
            await new Promise((resolve, reject) => {
                server.once('error', reject);
                server.listen(0, '127.0.0.1', () => {
                    server.removeListener('error', reject);
                    resolve();
                });
            });
            vi.resetModules();
            vi.doMock('../../config/smtp.config.js', () => ({
                smtpConfig: {
                    host: '127.0.0.1',
                    port: server.address().port,
                    secure: false,
                    auth: { user: username, pass: password },
                    connectionTimeout: 2000,
                    greetingTimeout: 2000,
                    socketTimeout: 2000,
                },
                emailSender: { address: 'sender@example.test', name: 'SMTP fixture' },
            }));
            const { sendEmail } = await import('../../services/email.service.js');
            const result = await sendEmail({
                to: 'recipient@example.test',
                subject: 'SMTP local smoke',
                text: 'Local smoke body',
            });

            expect(authenticated).toBe(true);
            expect(result.accepted).toEqual(['recipient@example.test']);
            expect(result.rejected).toEqual([]);
            expect(recipients).toEqual(['RCPT TO:<recipient@example.test>']);
            expect(messages).toHaveLength(1);
            expect(messages[0]).toContain('Subject: SMTP local smoke');
            expect(messages[0]).toContain('Local smoke body');
        } finally {
            for (const socket of sockets) socket.destroy();
            if (server.listening) await new Promise((resolve) => server.close(resolve));
            vi.doUnmock('../../config/smtp.config.js');
            vi.resetModules();
        }
    }, 10000);
});
