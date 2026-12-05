<div align="center">

<img src="docs/Imagenes%20Proyecto/Logo%20NexuStock.png" alt="NexuStock" width="340">

### Gestión predictiva de inventario para carnicerías independientes

**capstone_2026_duoc_alameda** · Capstone 2026 · Ingeniería en Informática · Duoc UC, sede Alameda

[![CI](https://github.com/Blackmist02/NexuStock/actions/workflows/ci.yml/badge.svg)](https://github.com/Blackmist02/NexuStock/actions/workflows/ci.yml)
![Modelo](https://img.shields.io/badge/modelo-Random%20Forest%201.1.0-c8553d)
![MAE](https://img.shields.io/badge/MAE-5%2C24%20kg-435a4b)
![Metodología](https://img.shields.io/badge/metodolog%C3%ADa-cascada-8a5a12)
![Idioma](https://img.shields.io/badge/idioma-espa%C3%B1ol-5f5748)

[**Demo en línea**](https://nexustock-omega.vercel.app) · [**Conoce NexuStock**](https://nexustock-omega.vercel.app/conoce) · [**Estado de la API**](https://nexustock-api.onrender.com/api/health) · [**Evidencias**](#estructura-del-repositorio-y-evidencias)

<img src="docs/capturas/10-dashboard.png" alt="Dashboard de NexuStock" width="900">

</div>

---

## Contenido

1. [Nombre del proyecto](#nombre-del-proyecto)
2. [Descripción](#descripción)
3. [Estructura del repositorio y evidencias](#estructura-del-repositorio-y-evidencias)
4. [Tecnologías utilizadas](#tecnologías-utilizadas)
5. [Instrucciones para ejecutar el proyecto localmente](#instrucciones-para-ejecutar-el-proyecto-localmente)
6. [Integrantes del equipo con sus roles](#integrantes-del-equipo-con-sus-roles)
7. [Metodología de trabajo del equipo (cascada)](#metodología-de-trabajo-del-equipo-cascada)
8. [Arquitectura de la solución](#arquitectura-de-la-solución)
9. [Recorrido por las vistas](#recorrido-por-las-vistas)

---

## Nombre del proyecto

# NexuStock

| | |
| --- | --- |
| **Qué es** | Sistema web de gestión y predicción de inventario para carnicerías de gestión independiente |
| **Cliente piloto** | Carnicería **El Buen Pastor**, pyme independiente de la región de O'Higgins (datos reales 2022–2024) |
| **Asignatura** | Capstone (APT122 / PTY4614) · Ingeniería en Informática · Duoc UC, sede Alameda · sección 001D |
| **Docente** | Felipe Krauss Benavente |
| **Equipo** | Ignacio Mella (Software Engineer) · Manuel Bustamante (Data Scientist) |
| **Estado** | Requerimientos RF-01 a RF-13 implementados · demo publicada con CI/CD · Fase 3 (presentación final) |

---

## Descripción

> Las carnicerías independientes deciden qué y cuánto comprar casi siempre por intuición. Eso produce dos pérdidas que se repiten cada semana: **quiebres de stock** (ventas perdidas porque el producto se acabó) y **merma** (carne fresca que se compra de más y se pierde antes de venderse).

**NexuStock** reemplaza esa intuición por datos. Combina un **núcleo transaccional** (productos, inventario, ventas, compras, mermas, proveedores y usuarios con roles) con un **motor de Machine Learning** que proyecta la demanda semanal de cada producto y la convierte en **alertas** y **sugerencias de compra**: cuánto pedir, a qué proveedor y hasta qué fecha. Todo en un dashboard pensado para que una persona sin conocimientos técnicos decida la compra con un vistazo.

| | Para quién | Qué resuelve |
| --- | --- | --- |
| 🥩 | Dueños y encargados de carnicerías pequeñas, sin área de TI | Abastecimiento basado en datos en vez de intuición |
| 📉 | El negocio | Menos merma por descomposición y menos ventas perdidas por desabastecimiento |
| 🛠️ | El soporte | El Equipo NexuStock (soporte técnico) mantiene y reentrena el modelo; el cliente no necesita personal técnico |

### Funcionalidades principales

| Módulo | Qué hace |
| --- | --- |
| **Dashboard** | Valor del inventario, productos en quiebre o con stock bajo, demanda real vs. proyectada y sugerencias de compra |
| **Inventario y movimientos** | Registro de ventas, compras y mermas (a mano o por CSV, con revisión previa y opción de deshacer); cada movimiento actualiza el stock en una transacción |
| **Predicción** | Demanda semanal por producto, categoría o total, con proyección de hasta 4 meses y calendario de eventos (feriados, Fiestas Patrias, días de pago) |
| **Alertas** | Niveles **quiebre**, **bajo** y **óptimo**; cantidad sugerida y fecha límite para pedir según el tiempo de entrega del proveedor |
| **Precisión del modelo** | MAE en operación y registro y activación de versiones del modelo |
| **Seguridad y equipo** | Roles `administrador`, `operador` y `ti`; contraseñas con bcrypt, sesión JWT en cookie httpOnly, protección CSRF y recuperación de contraseña |
| **Uso en celular** | La interfaz se adapta al teléfono: las tablas pasan a tarjetas |

### Resultados del modelo

Random Forest **1.1.0**, entrenado con 2022–2023 y evaluado con las 52 semanas de 2024. Métrica: **error medio absoluto (MAE) en kg por producto y semana**.

| Métrica | Random Forest 1.1.0 (activo) | Línea base: promedio de 8 semanas | Mejora |
| --- | :---: | :---: | :---: |
| Semanas en general | **5,237 kg** | 5,63 kg | −7 % |
| Semanas con feriados | **8,933 kg** | 9,61 kg | −7 % |

También se compararon regresión lineal (5,53 / 9,59) y Ridge (5,52 / 9,60) en [`03_modelado.ipynb`](<src ML/notebooks/03_modelado.ipynb>). La versión 1.1.0 trata el 18 y 19 de septiembre como días de atención (el cliente confirmó que el local abre esos días). La 1.0.0 se conserva para volver atrás.

<table>
<tr>
<td align="center"><b>−5,2 pp</b><br><sub>merma: de 6,2 % a 1,0 % de lo comprado</sub></td>
<td align="center"><b>−0,6 pp</b><br><sub>venta perdida: de 3,3 % a 2,7 %</sub></td>
<td align="center"><b>$8.627.638</b><br><sub>ahorro anual estimado (CLP)</sub></td>
<td align="center"><b>48 días</b><br><sub>de ahorro pagan un año de suscripción</sub></td>
</tr>
</table>

<sub>Simulación día a día sobre los datos reales 2024 de El Buen Pastor, con el modelo 1.1.0 y un margen de seguridad de 20 % (<a href="src%20ML/notebooks/04_evaluacion_impacto.ipynb">04_evaluacion_impacto.ipynb</a>). No es una medición con NexuStock operando en el negocio.</sub>

---

## Estructura del repositorio y evidencias

La estructura sigue el repositorio tipo de la asignatura ([capstone_2026_duoc_alameda](https://github.com/FelipeKraussDOUC/capstone_2026_duoc_alameda)): evidencias por fase, código fuente y máquinas virtuales.

```
NexuStock/
├── Fase 1/                    Definición del proyecto
│   ├── Evidencias Grupales/
│   └── Evidencias Individuales/
├── Fase 2/                    Desarrollo del proyecto
│   ├── Evidencias Grupales/
│   ├── Evidencias Individuales/
│   └── Evidencias Proyecto/       documentos en cascada, actas, viabilidad, presentaciones y video
├── Fase 3/                    Presentación final
│   ├── Evidencias Grupales/
│   └── Evidencias Individuales/
├── src Frontend/              Next.js 16 · interfaz web y dashboard
├── src Backend/               Node.js 22 + Express 5 · API REST, reglas de negocio y pruebas
├── src ML/                    Python 3.12 · datos, notebooks, modelo y motor de predicción
├── Maquinas virtuales/        Docker · docker-compose, Dockerfiles, esquema SQL y .env.example
├── docs/                      capturas, logos, paleta de colores y mockups
└── .github/workflows/         integración y despliegue continuo
```

### Fase 1 · Definición del proyecto

| Carpeta | Evidencia |
| --- | --- |
| [Evidencias Grupales](<Fase 1/Evidencias Grupales>) | 1.4 Formativa de la Fase 1 · 1.5 Guía de definición del proyecto APT · Presentación del proyecto |
| [Evidencias Individuales](<Fase 1/Evidencias Individuales>) | 1.1 Autoevaluación de competencias · 1.2 Diario de reflexión · 1.3 Autoevaluación (Ignacio Mella y Manuel Bustamante) |

### Fase 2 · Desarrollo del proyecto

| Carpeta | Evidencia |
| --- | --- |
| [Evidencias Grupales](<Fase 2/Evidencias Grupales>) | 2.4 Guía de desarrollo del proyecto APT · 2.6 Informe final del proyecto APT |
| [Evidencias Individuales](<Fase 2/Evidencias Individuales>) | 2.1 Diario de reflexión de la Fase 2 (Ignacio Mella y Manuel Bustamante) |
| [Evidencias Proyecto](<Fase 2/Evidencias Proyecto>) | Ver detalle abajo |

<details open>
<summary><b>Fase 2 / Evidencias Proyecto</b></summary>

| Tipo | Archivo | Contenido |
| --- | --- | --- |
| 📘 Requerimientos | [Documento 01 - Documento de Requerimientos Simplificado](<Fase 2/Evidencias Proyecto/Documento 01 - Documento de Requerimientos Simplificado.docx>) | Requerimientos funcionales RF-01 a RF-13 y no funcionales (estándar IEEE 830) |
| 📗 Diseño | [Documento 02 - Documento de Diseño](<Fase 2/Evidencias Proyecto/Documento 02 - Documento de Diseño.docx>) | Diseño basado en UML: casos de uso, clases, secuencia, componentes, despliegue y modelo de datos v5 |
| 📝 Control de avance | [Acta 1 · estudiantes](<Fase 2/Evidencias Proyecto/Acta_de_control_de_avance_1_Estudiantes.pdf>) · [Acta 1 · revisión docente](<Fase 2/Evidencias Proyecto/Acta_de_control_de_avance_1_Revisión_Docente.pdf>) | 4 actas entregadas por el equipo y 3 revisadas por el docente |
| | [Acta 2 · estudiantes](<Fase 2/Evidencias Proyecto/Acta_de_control_de_avance_2_Estudiantes.pdf>) | |
| | [Acta 3 · estudiantes](<Fase 2/Evidencias Proyecto/Acta_de_control_de_avance_3_Estudiantes_Entrega_atrasada.pdf>) · [Acta 3 · revisión docente](<Fase 2/Evidencias Proyecto/Acta_de_control_de_avance_3_Revisión_Docente.pdf>) | |
| | [Acta 4 · estudiantes](<Fase 2/Evidencias Proyecto/Acta_de_control_de_avance_4_Estudiantes.pdf>) · [Acta 4 · revisión docente](<Fase 2/Evidencias Proyecto/Acta_de_control_de_avance_4_Revisión_Docente.pdf>) | |
| 📊 Viabilidad | [Estudio de viabilidad](<Fase 2/Evidencias Proyecto/NexuStock - Estudio de viabilidad.docx>) | Viabilidad técnica, económica y operativa |
| | [Evaluación económica](<Fase 2/Evidencias Proyecto/NexuStock - Evaluación económica.xlsx>) | Flujo de caja a 5 años por escenario, VAN, TIR, ROI y sensibilidad |
| | [Comparativa cloud y TCO 3 años](<Fase 2/Evidencias Proyecto/NexuStock - Comparativa cloud y TCO 3 años.xlsx>) | Comparación de proveedores cloud y costo total de propiedad |
| | [Informe de viabilidad (Gesti)](<Fase 2/Evidencias Proyecto/NexuStock - Informe de viabilidad (Gesti).pdf>) | Resumen del estudio de viabilidad generado en Gesti – Workspace, la plataforma de gestión de proyectos del equipo |
| 🎤 Presentaciones | [Presentación 1 - Versión anterior](<Fase 2/Evidencias Proyecto/NexuStock - Presentación 1 - Versión anterior.pptx>) · [Presentación 2 - Semana 13](<Fase 2/Evidencias Proyecto/NexuStock - Presentación 2 - Semana 13.pptx>) | Presentaciones de avance de la Fase 2 |
| 🎬 Video | [Video demostrativo](<Fase 2/Evidencias Proyecto/Video demostrativo.mp4>) | Recorrido por la plataforma |

</details>

### Fase 3 · Presentación final

| Carpeta | Evidencia |
| --- | --- |
| [Evidencias Grupales](<Fase 3/Evidencias Grupales>) | [Presentación final del proyecto](<Fase 3/Evidencias Grupales/PresentaciónProyecto.pptx>) |
| [Evidencias Individuales](<Fase 3/Evidencias Individuales>) | 3.1 Diario de reflexión de la Fase 3 (Ignacio Mella y Manuel Bustamante) |

Cada carpeta de código tiene su propio README con el detalle técnico: [src Backend](<src Backend/README.md>) (endpoints, roles y reglas de cálculo), [src ML](<src ML/README.md>) (modelo, contrato con el backend y validación) y [Maquinas virtuales](<Maquinas virtuales/README.md>) (Docker, puertos y variables).

---

## Tecnologías utilizadas

<p>
<img src="https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white" alt="Next.js">
<img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black" alt="React">
<img src="https://img.shields.io/badge/TypeScript-estricto-3178C6?logo=typescript&logoColor=white" alt="TypeScript">
<img src="https://img.shields.io/badge/Node.js-22-5FA04E?logo=nodedotjs&logoColor=white" alt="Node.js">
<img src="https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white" alt="Express">
<img src="https://img.shields.io/badge/PostgreSQL-16-4169E1?logo=postgresql&logoColor=white" alt="PostgreSQL">
<img src="https://img.shields.io/badge/Python-3.12-3776AB?logo=python&logoColor=white" alt="Python">
<img src="https://img.shields.io/badge/scikit--learn-Random%20Forest-F7931E?logo=scikitlearn&logoColor=white" alt="scikit-learn">
<img src="https://img.shields.io/badge/Docker-Compose-2496ED?logo=docker&logoColor=white" alt="Docker">
<img src="https://img.shields.io/badge/GitHub%20Actions-CI%2FCD-2088FF?logo=githubactions&logoColor=white" alt="GitHub Actions">
<img src="https://img.shields.io/badge/Vercel-frontend-000000?logo=vercel&logoColor=white" alt="Vercel">
<img src="https://img.shields.io/badge/Render-API-46E3B7?logo=render&logoColor=black" alt="Render">
<img src="https://img.shields.io/badge/Supabase-PostgreSQL-3FCF8E?logo=supabase&logoColor=white" alt="Supabase">
</p>

| Capa | Tecnología | Por qué |
| --- | --- | --- |
| **Frontend** | Next.js 16 (App Router) · React 19 · TypeScript · CSS propio con temas oscuro y crema · gráficos SVG propios | Dashboard rápido con tablas, gráficos y formularios de carga. Next reenvía `/api/*` al backend, así la cookie de sesión viaja en el mismo origen |
| **Backend** | Node.js 22 · Express 5 · `pg` · zod · JWT · bcryptjs · helmet | API REST con la lógica de negocio (stock, niveles, sugerencias y alertas), la autenticación y la orquestación del modelo |
| **Base de datos** | PostgreSQL 16 | Control transaccional del inventario: cada venta, compra o merma actualiza el stock en una transacción. Esquema v5 de 12 tablas |
| **Machine Learning** | Python 3.12 · pandas · scikit-learn (Random Forest) · joblib · Jupyter | Análisis exploratorio, variables de calendario y modelo de demanda semanal. El backend lo ejecuta como proceso hijo; si no responde en 2 s usa el promedio histórico |
| **Contenedores** | Docker · Docker Compose | El mismo entorno en cualquier equipo y la misma imagen del backend en local y en la nube |
| **CI/CD** | GitHub Actions | Lint, pruebas, validación del modelo y build en cada push; redespliegue de la demo al fusionar en `main` |
| **Cloud (demo)** | Vercel · Render · Supabase | Planes gratuitos para la etapa demo. El destino productivo según la evaluación TCO es Azure Chile Central (fase futura) |
| **Gestión** | Git y GitHub · Gesti – Workspace (Kanban y Gantt) | Ramas por integrante con pull requests aprobados por ambos y seguimiento del plan en cascada |

---

## Instrucciones para ejecutar el proyecto localmente

El entorno local corre con Docker: PostgreSQL y el backend (API + motor ML) en contenedores, y el frontend con `npm run dev`. El detalle de cada archivo está en [Maquinas virtuales/README.md](<Maquinas virtuales/README.md>).

### Requisitos previos

| Herramienta | Versión |
| --- | --- |
| [Git](https://git-scm.com/) | cualquiera reciente |
| [Docker Desktop](https://www.docker.com/products/docker-desktop/) | abierto y con el motor corriendo |
| [Node.js](https://nodejs.org/) | 22 LTS (incluye npm) |
| Python | no es necesario: la carga de datos también corre en un contenedor |

### 1. Clonar el repositorio

```bash
git clone https://github.com/Blackmist02/NexuStock.git
cd NexuStock
```

### 2. Levantar la base de datos, el backend y el frontend

> **Windows:** doble clic en `Maquinas virtuales/iniciar-servidor.bat`. Hace todo este paso y abre el navegador.

```bash
cd "Maquinas virtuales"
cp .env.example .env                 # en Windows (cmd): copy .env.example .env
docker compose up -d --build         # PostgreSQL en el puerto 5433 y API en el 4000

cd "../src Frontend"
npm install
npm run dev                          # frontend en http://localhost:3000
```

Comprobación: http://localhost:4000/api/health debe responder `{"status":"OK", ..., "database":"OK"}`.

### 3. Crear la cuenta de administrador

Abrir http://localhost:3000. La base parte vacía, así que la página lleva a **Crear cuenta**: la primera cuenta es la de administrador y pide el nombre de la carnicería. Después el registro público se cierra y el resto del equipo se crea en *Configuración → Equipo*.

### 4. Cargar los datos históricos reales

```bash
cd "Maquinas virtuales"
docker compose --profile carga run --rm carga --hasta 2024-09-22
docker compose restart backend
```

El primer comando carga el catálogo (24 productos y 15 proveedores), el calendario de eventos, el modelo 1.1.0 y las ventas, compras y mermas reales de la carnicería piloto entre el 01-01-2022 y el **22-09-2024** (96.998 ventas, 8.743 compras y 1.926 mermas). El segundo reinicia el backend para que tome el modelo recién registrado: sin ese paso la predicción usa el promedio histórico.

> Con Python 3.12 instalado, la misma carga se puede hacer con `cd "src ML"`, `pip install -r requirements-dev.txt` y `python cargar_bd.py --hasta 2024-09-22`.

<details>
<summary><b>Primeras pruebas con los CSV de prueba</b></summary>

<br>

La prueba simula el uso real: el sistema está en el **lunes 23-09-2024**, con la historia cargada hasta el domingo anterior, y el encargado sube las ventas, compras y mermas de esa semana. Los archivos están en [`src ML/data/plantillas para testing/`](<src ML/data/plantillas para testing/>), en el mismo formato que las plantillas que descarga la plataforma.

| Archivo | Contenido (23 al 29-09-2024) |
| --- | --- |
| `ventas_2024-09-23_2024-09-29.csv` | 617 ventas (727 kg) |
| `compras_2024-09-23_2024-09-29.csv` | 57 compras (828,1 kg) |
| `mermas_2024-09-23_2024-09-29.csv` | 12 mermas (77,7 kg) |

1. **Configuración → Fecha del sistema:** elegir `23-09-2024` y *Guardar fecha*. Como los datos son históricos, «hoy» en NexuStock es una fecha de referencia.
2. **Configuración → Carga de datos (CSV):** elegir los tres archivos, cargar hasta `29-09-2024` (o el atajo **1 semana**), dejar marcado *Mover la fecha del sistema* y presionar **Revisar archivos**. La plataforma valida sin guardar nada y muestra qué va a importar.
3. Presionar **Importar 686 movimientos**. Todo se aplica en una sola transacción y la fecha pasa al **30-09-2024**.
4. Revisar el **Dashboard**, **Predicción → Demanda y alertas** (debe indicar *«Proyección con el modelo RandomForestRegressor 1.1.0»*), **Precisión del modelo** y **Alertas**.

![Revisión de la carga de CSV](docs/capturas/04-carga-csv.png)

Para repetir: **Configuración → Carga de datos → Deshacer movimientos desde una fecha**, elegir `23-09-2024` y *Deshacer 686 movimientos*. Para empezar de cero: `docker compose down -v` en `Maquinas virtuales` (borra la base local) y volver al paso 2.

</details>

<details>
<summary><b>Probar la plataforma desplegada (Vercel + Render + Supabase)</b></summary>

<br>

| Componente | Servicio | URL |
| --- | --- | --- |
| Frontend | Vercel | https://nexustock-omega.vercel.app |
| API + motor ML | Render (Docker) | https://nexustock-api.onrender.com/api/health |
| Base de datos | Supabase (PostgreSQL, RLS activo) | sin acceso público: solo la API se conecta |

La demo tiene los datos reales hasta septiembre de 2024 y el modelo 1.1.0 activo. La página pública https://nexustock-omega.vercel.app/conoce presenta el proyecto sin iniciar sesión.

**Credenciales:** la cuenta de administrador (`admin@nexustock.cl`) y las cuentas por rol se entregan directamente al docente y a la comisión. Sus contraseñas no se publican porque el repositorio es público.

**Antes de empezar:** Render Free apaga el backend tras 15 minutos sin uso; la primera petición puede tardar hasta 1 minuto. Antes de presentar, el equipo ejecuta *Actions → Calentar demo*.

Las mismas pruebas con CSV se aplican en la demo: primero deshacer desde el `23-09-2024` y luego importar los tres archivos. Al terminar, los datos quedan iguales que antes.

</details>

<details>
<summary><b>Pruebas automatizadas, integración y despliegue continuo</b></summary>

<br>

```bash
cd "src Backend"
npm install
npm run lint && npm test             # reglas de negocio y utilidades (sin base de datos)
# + API completa contra PostgreSQL (la base debe terminar en _test; se borra y recrea):
#   TEST_DATABASE_URL=postgres://nexustock:nexustock_dev@localhost:5433/nexustock_test npm test

cd "../src ML"
pip install -r requirements.txt
python tests/validar_predict.py      # debe terminar en «Resultado: OK»

cd "../src Frontend"
npm run lint && npm run build
```

Las pruebas de sistema contra la demo (seguridad, rendimiento y fallas del motor) y su informe están en [src Backend/test/sistema](<src Backend/test/sistema/>).

| Workflow | Cuándo corre | Qué hace |
| --- | --- | --- |
| [**CI**](.github/workflows/ci.yml) | Cada push a `main` o `Features/*` y cada pull request | Lint y pruebas del backend contra un PostgreSQL 16 descartable, validación del modelo, `tsc`, lint y build del frontend, e imágenes Docker de producción |
| [**CD**](.github/workflows/cd.yml) | Cuando CI termina en verde sobre `main` | Redespliega el backend en Render y el frontend en Vercel, y prueba `/api/health` |
| [**Calentar demo**](.github/workflows/demo-calentar.yml) | A mano, antes de presentar | Despierta el backend de Render Free |

</details>

---

## Integrantes del equipo con sus roles

<table>
<tr>
<td width="50%" valign="top">

### Ignacio Mella
**Software Engineer**

Arquitectura del sistema · diseño y administración de la base de datos · lógica del backend (movimientos, inventario y alertas) · construcción de la API · seguridad · despliegue en la nube

</td>
<td width="50%" valign="top">

### Manuel Bustamante
**Data Scientist**

Limpieza y procesamiento de los datos históricos · análisis exploratorio · modelo predictivo de demanda · evaluación con MAE · integración del motor ML con el backend · frontend y dashboard

</td>
</tr>
</table>

Las tareas de integración (reglas de alertas, despliegue, pruebas de sistema, capacitación y pruebas de aceptación) se trabajaron en conjunto. El rol técnico que gestiona el modelo en producción lo cumple el **Equipo NexuStock (soporte técnico)**, no el cliente.

---

## Metodología de trabajo del equipo (cascada)

El proyecto se desarrolla en **cascada**: cada etapa termina con su entregable aprobado antes de pasar a la siguiente, y cualquier cambio de alcance se registra en un **control de cambios** en acta. La Fase 1 se planificó con un enfoque ágil; en la Fase 2 el equipo pasó a cascada por un alcance acotado, entregables documentales formales y la validación con la carnicería piloto.

```mermaid
flowchart LR
    A["1 · Requerimientos<br/>Documento 01"] --> B["2 · Diseño<br/>Documento 02 (UML)"]
    B --> C["3 · Construcción<br/>BD, API, motor ML y frontend"]
    C --> D["4 · Pruebas<br/>unitarias, API y sistema"]
    D --> E["5 · Despliegue<br/>demo con CI/CD"]
    E --> F["6 · Cierre<br/>capacitación, UAT y entrega"]
    style A fill:#fbe9e4,stroke:#c8553d
    style B fill:#fbe9e4,stroke:#c8553d
    style C fill:#f6f2ea,stroke:#8a5a12
    style D fill:#f6f2ea,stroke:#8a5a12
    style E fill:#e3ebe5,stroke:#435a4b
    style F fill:#e3ebe5,stroke:#435a4b
```

| Etapa | Entregables principales |
| --- | --- |
| **1. Requerimientos** | Documento 01: requerimientos funcionales RF-01 a RF-13 y no funcionales |
| **2. Diseño** | Documento 02: casos de uso, clases, secuencia, componentes, despliegue y modelo de datos v5 |
| **3. Construcción** | Base de datos, API, motor ML (EDA, variables, modelo 1.0.0 → 1.1.0), frontend e integración |
| **4. Pruebas** | Pruebas unitarias y de API en la CI, pruebas de integración y de sistema en la demo |
| **5. Despliegue** | Demo en Vercel + Render + Supabase con CI/CD; estudio de viabilidad, evaluación económica y comparativa TCO |
| **6. Gestión del cambio y cierre** | Capacitación por rol, pruebas de aceptación y de usabilidad, documentación y presentación final |

**Seguimiento:** plan de tareas en Gesti – Workspace (Kanban y carta Gantt con responsables, fechas y dependencias) y [actas de control de avance](<Fase 2/Evidencias Proyecto>) revisadas por el docente.

**Flujo en GitHub:** cada integrante trabaja en su rama (`Features/Ignacio`, `Features/Manuel`); a `main` solo se integra por pull request aprobado por ambos y con la CI en verde. Cada fusión en `main` redespliega la demo.


---

## Arquitectura de la solución

NexuStock separa responsabilidades en capas. El frontend nunca accede directamente al motor de Machine Learning ni a la base de datos: todo pasa por el backend, que actúa como orquestador.

```mermaid
flowchart LR
    U(["👤 Usuario<br/>administrador · operador · ti"])

    subgraph Vercel["☁️ Vercel"]
        FE["<b>Frontend</b><br/>Next.js 16 · React 19<br/>vistas + proxy /api/*"]
    end

    subgraph Render["☁️ Render · contenedor Docker"]
        BE["<b>API REST</b><br/>Node.js 22 · Express 5<br/>autenticación, reglas y alertas"]
        ML["<b>Motor ML</b><br/>Python 3.12 · predict.py<br/>Random Forest 1.1.0"]
    end

    subgraph Supabase["☁️ Supabase"]
        DB[("<b>PostgreSQL 16</b><br/>esquema v5 · 12 tablas")]
    end

    U -- HTTPS --> FE
    FE -- "/api/* · cookie de sesión" --> BE
    BE -- "JSON por stdin/stdout<br/>proceso hijo · tope 2 s" --> ML
    BE -- "SQL con TLS" --> DB

    style FE fill:#fbe9e4,stroke:#c8553d
    style BE fill:#f6f2ea,stroke:#8a5a12
    style ML fill:#e3ebe5,stroke:#435a4b
    style DB fill:#eef1f8,stroke:#4169e1
```

En local la arquitectura es la misma: el frontend corre con `npm run dev` y la API, el motor y PostgreSQL en los contenedores de `Maquinas virtuales/docker-compose.yml`.

### Flujo de una predicción

```mermaid
sequenceDiagram
    autonumber
    participant F as Frontend
    participant A as API (Express)
    participant M as Motor ML (Python)
    participant D as PostgreSQL
    F->>A: GET /api/dashboard
    A->>D: ventas de las 8 semanas previas y calendario
    A->>M: variables por producto (JSON)
    M-->>A: demanda semanal proyectada
    Note over A,M: si el motor falla o tarda más de 2 s,<br/>se usa el promedio histórico (RF-11)
    A->>A: reglas de umbral: nivel, cantidad sugerida y fecha límite
    A->>D: registra la predicción y las alertas
    A-->>F: KPIs, niveles y sugerencias de compra
```

**Reglas de negocio:** un producto está en **quiebre** si su stock es menor que la demanda proyectada; en **bajo** si es menor que la demanda × (1 + margen de seguridad) o que su stock mínimo; y en **óptimo** en otro caso. La cantidad sugerida es demanda × (1 + margen) − stock, acotada por la vida útil, y la fecha límite para pedir es la fecha estimada de quiebre menos el tiempo de entrega del proveedor, ajustada al día hábil anterior.

### Modelo de datos (v5 · 12 tablas · 15 relaciones)

```mermaid
erDiagram
    CATEGORIAS ||--o{ PRODUCTOS : agrupa
    PROVEEDORES ||--o{ PRODUCTOS : abastece
    PRODUCTOS ||--o{ VENTAS : registra
    PRODUCTOS ||--o{ COMPRAS : registra
    PRODUCTOS ||--o{ MERMAS : registra
    PROVEEDORES ||--o{ COMPRAS : recibe
    USUARIOS ||--o{ VENTAS : ingresa
    USUARIOS ||--o{ COMPRAS : ingresa
    USUARIOS ||--o{ MERMAS : ingresa
    USUARIOS |o--o{ CONFIGURACION : actualiza
    PRODUCTOS ||--o{ PREDICCIONES : proyecta
    MODELOS_ML |o--o{ PREDICCIONES : genera
    PRODUCTOS ||--o{ ALERTAS_INVENTARIO : alerta
    PROVEEDORES ||--o{ ALERTAS_INVENTARIO : sugiere
    PREDICCIONES |o--o{ ALERTAS_INVENTARIO : origina
    EVENTOS_CALENDARIO {
        int id_evento
        date fecha
        string nombre
        string tipo
    }
```

`EVENTOS_CALENDARIO` no tiene relaciones: el motor la lee para construir las variables de calendario. El esquema completo está en [Maquinas virtuales/init.sql](<Maquinas virtuales/init.sql>) y el diseño en el [Documento 02](<Fase 2/Evidencias Proyecto/Documento 02 - Documento de Diseño.docx>).

---

## Recorrido por las vistas

<details open>
<summary><b>En el celular</b></summary>

<br>

La interfaz se adapta al teléfono: las tablas pasan a ser tarjetas para leer todo sin desplazarse hacia los lados.

![NexuStock en el celular](docs/capturas/20-movil.png)

</details>

<details>
<summary><b>En el computador (13 vistas)</b></summary>

<br>

| Vista | Captura |
| --- | --- |
| **Inicio de sesión** · temas oscuro y crema | ![Login](docs/capturas/00-login.png) |
| **Recuperar contraseña** · enlace de un solo uso | ![Recuperar contraseña](docs/capturas/07-recuperar-contrasena.png) |
| **Conoce NexuStock** · página pública | ![Conoce](docs/capturas/08-conoce.png) |
| **Dashboard** · KPIs, tendencia y sugerencias | ![Dashboard](docs/capturas/10-dashboard.png) |
| **Inventario** · stock y nivel por producto | ![Inventario](docs/capturas/11-inventario.png) |
| **Detalle de producto** · serie de 30 días y movimientos | ![Detalle de producto](docs/capturas/12-detalle-producto.png) |
| **Proveedores** · tiempo de entrega y días hábiles | ![Proveedores](docs/capturas/13-proveedores.png) |
| **Alertas** · activas e historial | ![Alertas](docs/capturas/14-alertas.png) |
| **Predicción** · real, registrada y proyectada | ![Predicción](docs/capturas/15-prediccion.png) |
| **Calendario** · feriados y eventos del modelo | ![Calendario](docs/capturas/16-calendario.png) |
| **Precisión del modelo** · MAE y versiones | ![Precisión del modelo](docs/capturas/17-precision-modelo.png) |
| **Historial** · movimientos y exportación CSV | ![Historial](docs/capturas/18-historial.png) |
| **Configuración** · negocio, carga de datos, equipo y permisos | ![Configuración](docs/capturas/19-configuracion.png) |

</details>

---

<div align="center">
<sub>NexuStock · Capstone 2026 · Ingeniería en Informática · Duoc UC, sede Alameda<br>Ignacio Mella · Manuel Bustamante · Docente: Felipe Krauss Benavente</sub>
</div>
