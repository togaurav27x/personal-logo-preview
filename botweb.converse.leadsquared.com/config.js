window.CONFIG = {
    getCurrentConfig: function() {
        return {
            // API Configuration
            API_PREFIX: 'https://botapi.converse.leadsquared.com/api/cai/',
            ANALYTICS_PREFIX: 'https://analytics.converse.leadsquared.com/',
            SHARED_SERVICE: 'https://sharedservice.converse.leadsquared.com/',

            // Analytics & Monitoring
            CLARITY_KEY: 'nq4fq7sd15',
            PENDO_KEY: '2c38642a-1d45-4700-5b16-e4490072a8c9',

            // Coralogix Configuration
            CORALOGIX_PUBLIC_KEY: 'cxtp_9oB4ySwqfagBFNvCKq75nB7sAWh4fX',
            CORALOGIX_APPLICATION: 'bot-web',
            CORALOGIX_VERSION: '1.0.0',
            CORALOGIX_DOMAIN: 'AP1',
            CORALOGIX_CLOUD_REGION: 'ap-south-1',
            CORALOGIX_SESSION_SAMPLE_RATE: 100,
            CORALOGIX_ENVIRONMENT: 'prod',
            CORALOGIX_SUBSYSTEM: 'frontend',

            // Environment Configuration
            EMULATOR_URL: 'https://botweb.converse.leadsquared.com/',
            RESTRICTED_TENANT_IDS: '',
            USE_MOCK_SERVER: 'disabled',
            DEBUG_API_LOGGING: 'false',

            // Build Configuration
            NODE_ENV: 'production',
            MODE: 'prod-mum',
        };
    },
};