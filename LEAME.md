# Página web de MI FINQUITA

## Abrir la página en su computador

1. Instale Node.js (versión LTS) desde https://nodejs.org. Solo se hace una vez.
2. Abra una terminal en esta carpeta y escriba `npm install`. Solo se hace una vez.
3. Escriba `npm run dev` y abra http://localhost:4321 en el navegador.

La página se actualiza sola cuando usted guarda un cambio.

## Poner los datos del negocio

Abra `src/data/negocio.json` y cambie cada `[PENDIENTE]`. No borre las comillas ni las comas.

**Las tres sedes** están en `sedes`. Cada una tiene sus propios datos:

| Dato | Cómo se escribe |
| --- | --- |
| `direccion` | `"Calle 5 # 4-20, barrio Centro"` |
| `telefono` y `whatsapp` | `"300 123 4567"` |
| `horario` | `["Lunes a viernes: 7 a 5", "Sábado: 7 a 1"]` |
| `horarioGoogle` | `"Mo-Fr 07:00-17:00"`: es el que lee Google |
| `enlaceGoogleMaps` | El enlace de "Compartir" en Google Maps |
| `principal` | `true` solo en la oficina principal |

Los botones de WhatsApp de la página escriben a la sede principal. El botón flotante deja escoger sede. Si solo hay un número, abre WhatsApp directo.

**Otros datos:**

| Dato | Cómo se escribe |
| --- | --- |
| `sitioWeb` | `"https://sudominio.com"` |
| `historia` | Uno o dos renglones sobre el negocio. Salen en "Quiénes somos" |
| `stihlDistribuidorAutorizado` | `true` solo si tiene el contrato con STIHL. Si no, `false` |
| `logo` | Guarde el archivo en `public/` y escriba el nombre: `"logo.svg"` |
| `fotoPortada` y `fotoNosotros` | Guarde la foto en `src/assets/fotos/` y escriba el nombre |
| `creditosFotos` | Autores de las fotos libres. Si cambia una foto, borre su crédito |

**Servicios.** La sección de taller y repuestos está escondida porque falta confirmarla. Para mostrarla:

```json
"servicios": [
  { "nombre": "Taller", "descripcion": "Qué arreglan y de qué marcas." },
  { "nombre": "Mantenimiento", "descripcion": "Qué incluye." }
]
```

Para ver todo lo que falta, escriba `npm run pendientes`.

## Cambiar productos

Abra `src/data/productos.json`. Cada producto va entre llaves `{ }` y se separa del siguiente con una coma. Para agregar uno, copie otro completo y cámbiele los datos.

| Campo | Qué poner |
| --- | --- |
| `id` | Nombre corto para la dirección web, sin tildes ni espacios: `"motosierra-poda"`. No lo repita |
| `nombre`, `descripcion`, `uso` | Texto normal |
| `marca` | `"STIHL"` u otra. Los que no tienen marca salen en "Otras marcas" |
| `modelo` | El modelo exacto |
| `categoria` | `motosierras`, `guadanas`, `motobombas`, `fumigadoras`, `motores`, `repuestos`, `aceites`, `herramientas` o `proteccion` |
| `foto` | Nombre del archivo guardado en `src/assets/fotos/`: `"motosierra.jpg"` |
| `ilustracion` | Dibujo que sale mientras no hay foto. Copie el de un producto parecido |
| `datos` | De 2 a 4 datos técnicos: `{ "Potencia": "2,3 kW", "Peso": "4,6 kg" }` |
| `fuente` | La página oficial de donde salieron los datos |
| `porConfirmar` | `true` mientras no sepa si lo vende. No se ve en la página. Bórrelo cuando lo confirme |
| `vitrina` | `true` para que salga en las tarjetas grandes de STIHL |
| `precio` | Número sin puntos ni signo: `850000`. Si no quiere mostrarlo, `null` |
| `disponibilidad` | `"disponible"`, `"agotado"` o `"consultar"` |
| `destacado` | `true` para que salga más grande en computador |
| `palabrasClave` | Otras formas en que la gente lo busca |

**Antes de publicar:** los productos con `"porConfirmar": true` son modelos reales de cada marca, pero falta saber si usted los vende. Borre los que no venda.

Si borra un producto, quítelo también de `src/data/tareas.json`.

**Fotos.** Súbalas en JPG, de 1000 x 800 píxeles, con fondo blanco y el producto completo. La página les baja el peso y crea los tamaños sola.

Las preguntas frecuentes están en `src/data/preguntas.json`, las categorías en `categorias.json` y la guía por trabajo en `tareas.json`.

## Publicar

1. Escriba `npm run build`. La página lista queda en la carpeta `dist`.
2. Entre a https://app.netlify.com/drop y arrastre la carpeta `dist`. También sirve cualquier hosting: suba lo que hay **dentro** de `dist`.
3. Conecte su dominio desde el panel del hosting.

Cada vez que cambie algo, repita los pasos 1 y 2. Ponga su dominio en `sitioWeb` antes de publicar, para que Google y WhatsApp muestren bien los enlaces.

## Fotos y permisos

El archivo `fuentes-imagenes.csv` se abre con Excel. Dice de dónde salió cada foto, de quién es y si hay permiso.

- **`pendiente`:** foto oficial del fabricante, puesta solo para este borrador. Pida permiso a la marca o a su proveedor antes de publicar, o cámbiela por una suya.
- **`sí`:** se puede usar. Las de licencia libre exigen mostrar el autor, y ya sale en el pie de página.

Cuando tenga un permiso, cambie `pendiente` por `sí`. Para ver las que faltan, escriba `npm run pendientes`.

Lo que conviene conseguir:

- **Portada y Quiénes somos:** fotos de sus sedes o de fincas de la región.
- **Aceites Mobil, aceite 4T, aceite de cadena y filtro de aire:** siguen con dibujo.
- **Logo:** en SVG, o en PNG con fondo transparente. El actual es provisional.
- **Imagen para compartir:** `public/compartir.png`, de 1200 x 630. La actual es provisional.
