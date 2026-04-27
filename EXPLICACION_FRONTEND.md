# Resumen del Proyecto: Frontend (La Interfaz de Usuario)

## ¿Qué construimos?
Construimos la cara visible de la aplicación utilizando la última versión de **Angular**. Es una pantalla limpia y moderna que se conecta a nuestro servidor (BFF) para mostrar el listado de los episodios de Rick & Morty, permitiendo navegar entre páginas.

## ¿Por qué lo hicimos así? (Beneficios de Negocio)
1. **Ligereza y Velocidad:** Al usar las últimas herramientas de Angular y no depender de pesadas librerías externas de diseño, la aplicación pesa muy poco. Esto significa que descarga y se muestra al instante, incluso en conexiones a internet lentas.
2. **Mantenimiento Económico:** La forma en que se escribió el código es modular, lo que permite que en el futuro otro programador pueda agregar nuevas pantallas o funcionalidades sin romper lo que ya está hecho.

## Funcionalidades Clave (Explicación Sencilla)

### 1. Sistema Reactivo Inteligente (Angular Signals)
- **Qué es:** Es la forma más moderna de decirle a la pantalla que algo cambió (por ejemplo, cuando pasamos de la página 1 a la página 2).
- **Por qué:** En sistemas antiguos, cuando un dato cambiaba, el navegador volvía a dibujar casi toda la pantalla para asegurar que la información estuviera actualizada. Con "Signals", Angular funciona como un sistema de notificaciones ultra preciso: solo actualiza el pequeño fragmento de texto o botón que cambió, dejando el resto de la página intacto. Esto hace que la web se sienta fluida como una aplicación móvil.

### 2. Carga Diferida o "Perezosa" (Lazy Loading / @defer)
- **Qué es:** Es una técnica donde no le pedimos al navegador que cargue información que el usuario aún no está viendo.
- **Por qué:** Si hay 20 episodios en una lista, pero en la pantalla de tu celular solo caben 4, el sistema solo "dibuja" y procesa esos 4. A medida que deslizas el dedo hacia abajo (haces *scroll*), va dibujando el resto mágicamente. Esto ahorra batería y memoria en el dispositivo del cliente de forma drástica.

### 3. Componentes Independientes (Standalone)
- **Qué es:** Cada pieza de la pantalla (como la tarjeta de un episodio) funciona por sí sola, sin depender de un archivo central gigante que le diga qué hacer.
- **Por qué:** Permite que la aplicación arranque más rápido y hace que el trabajo en equipo sea más fácil, ya que los programadores no chocan entre sí al modificar archivos centrales.

### 4. Diseño Propio (CSS Puro)
- **Qué es:** Se escribió el diseño visual (colores, sombras, animaciones) desde cero, sin instalar plantillas pre-fabricadas (como Bootstrap o Tailwind).
- **Por qué:** Cumplimos un requisito de la prueba que demuestra dominio real de maquetación web. Además, le da un aspecto "Premium" y único a la marca, evitando que se vea genérica.
