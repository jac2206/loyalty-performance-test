export const basethresholds = {
    // porcentaje de errores
    http_req_failed: ['rate<0.05'],

    // tiempos de respuesta
    http_req_duration: [
      'p(90)<1000',
      'p(95)<1500',
      'p(99)<2500',
      'avg<800',
    ],

    // tiempo backend
    http_req_waiting: ['avg<700'],

    // checks
    checks: ['rate>0.9'],
};