const LOCAL_HOSTS = ['localhost', '127.0.0.1'];

export const createBaseUrl = () =>
    LOCAL_HOSTS.includes(window.location.hostname) ? 'http://localhost:7071' : '';
