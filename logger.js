const winston = require('winston');
require('winston-syslog');

const logger = winston.createLogger({
    level: 'info',
    format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.json()
    ),
    transports: [
        // Console (for local dev)
        new winston.transports.Console(),

        // Syslog transport
        new winston.transports.Syslog({
            host: 'localhost',
            port: 514,
            protocol: 'udp4',
            app_name: 'node-logging-app'
        })
    ]
});

module.exports = logger;
