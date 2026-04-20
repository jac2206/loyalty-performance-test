# 🚀 k6 Performance Testing – Loyalty Backend

Proyecto base para pruebas de rendimiento (Smoke, Load y Stress) usando k6 sobre un backend de lealtad.

---

# 🧠 Objetivo

Validar:

- ✔️ Disponibilidad (status 200)
- ✔️ Latencia (p90, p95, p99)
- ✔️ Estabilidad (errores < 5%)
- ✔️ Capacidad (usuarios concurrentes)

---

# 🧱 Estructura del Proyecto

```bash
k6-tests
├── config
│   ├── base.config.js     # thresholds base reutilizables
│   └── env.js             # configuración global (BASE_URL)
│
├── data
│   └── users.js           # usuarios de prueba
│
├── services
│   ├── auth.service.js    # llamadas HTTP login
│   └── account.service.js# llamadas HTTP balance
│
├── scenarios
│   ├── users
│   │   └── login
│   │       └── login.smoke.js
│   │
│   └── accounts
│       └── balance
│           ├── balance.smoke.js
│           ├── balance.load.js
│           └── balance.stress.js
│
├── reports                # resultados de pruebas
└── package.json
```

---

# 🧠 Descripción de capas

| Carpeta | Descripción |
|--------|------------|
| config | Configuración global (URL, thresholds base) |
| data | Datos de prueba (usuarios, payloads) |
| services | Encapsula llamadas HTTP (simula cliente real) |
| scenarios | Casos de prueba (smoke, load, stress) |
| reports | Salida de pruebas (json, csv) |

---

# ⚙️ Configuración

## 📌 config/env.js

```js
export const config = {
  BASE_URL: 'https://loyalty-backend-production-545b.up.railway.app',
};
```

---

## 📌 config/base.config.js

```js
export function getBaseThresholds() {
  return {
    http_req_failed: ['rate<0.05'],
    http_req_duration: [
      'p(90)<1000',
      'p(95)<1500',
      'p(99)<2500',
      'avg<800',
    ],
    http_req_waiting: ['avg<700'],
    checks: ['rate>0.9'],
  };
}
```

---

# 🧪 Tipos de pruebas

| Tipo | Objetivo |
|------|--------|
| 🧪 Smoke | Validar que la API responde |
| ⚡ Load | Evaluar comportamiento bajo carga |
| 💣 Stress | Encontrar el límite del sistema |

---

# 🔁 Flujo probado

- 🔐 Login
- 💰 Balance

---

# 🚀 Ejecución

## Smoke

```bash
npm run k6:smoke:login
npm run k6:smoke:balance
```

## Load

```bash
npm run k6:load:balance
```

## Stress

```bash
npm run k6:stress:balance
```

---

# 📦 Scripts

```json
{
  "scripts": {
    "k6:smoke:login": "k6 run scenarios/users/login/login.smoke.js",
    "k6:smoke:balance": "k6 run scenarios/accounts/balance/balance.smoke.js",
    "k6:load:balance": "k6 run scenarios/accounts/balance/balance.load.js",
    "k6:stress:balance": "k6 run scenarios/accounts/balance/balance.stress.js"
  }
}
```

---

# 📊 Ejemplo de salida real de k6

```bash
  █ THRESHOLDS

    checks
    ✓ 'rate>0.9' rate=100.00%

    http_req_duration
    ✓ 'p(95)<1200' p(95)=178.89ms

    http_req_failed
    ✓ 'rate<0.05' rate=0.00%

    http_req_waiting
    ✓ 'avg<700' avg=140.93ms


  █ TOTAL RESULTS

    http_req_duration: avg=141ms p(90)=171ms p(95)=178ms max=483ms
    http_req_failed: 0.00%
    http_reqs: 4998 (27.7 req/s)
    iteration_duration: avg=1.28s
```

---

# 📊 Métricas explicadas

| Métrica | Descripción |
|--------|------------|
| http_req_duration | Tiempo total de la petición |
| http_req_waiting | Tiempo que tarda el backend |
| http_req_failed | % de errores |
| http_reqs | requests por segundo |
| iteration_duration | duración total del flujo |
| checks | validaciones exitosas |

---

# 📈 Percentiles

| Percentil | Significado |
|----------|------------|
| p(90) | 90% de requests |
| p(95) | 🔥 SLA principal |
| p(99) | picos extremos |

👉 p95 es el más importante en producción.

---

# 📊 Generación de reportes

k6 genera:

- JSON
- CSV

---

## Ejecutar con salida

```bash
k6 run scenarios/accounts/balance/balance.load.js --out json=reports/balance-load.json --out csv=reports/balance-load.csv
```

---

## Resultado

```bash
reports/
├── balance-load.json
└── balance-load.csv
```

---

# 📈 Uso de archivos

| Archivo | Uso |
|--------|----|
| JSON | análisis técnico |
| CSV | abrir en Excel |
| consola | monitoreo rápido |

---

# 🧠 Buenas prácticas

- ✔️ Usar login real (no token fijo)
- ✔️ Separar pruebas por endpoint
- ✔️ Evitar sobrecargar endpoints de escritura
- ✔️ Ejecutar pruebas individualmente
- ✔️ Usar thresholds claros

---

# ⚠️ Notas importantes

- k6 no usa `.env`
- usar `JSON.stringify()` para JSON

---

# 🔥 Próximos pasos

- [ ] Transactions (GET)
- [ ] Accumulate
- [ ] Redeem
- [ ] Métricas por endpoint (tags)
- [ ] Dashboard (Grafana)

---
