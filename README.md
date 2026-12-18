# Vieja Mala · Carta digital

Carta digital de Vieja Mala, bodegón en Gutiérrez, Maipú (Mendoza).
Sitio estático (HTML + CSS + JS), sin build.

Los platos, precios, horarios y datos de contacto se editan en el [panel de Comanda](https://comanda-chi-lime.vercel.app/panel). Al abrir o recargar la carta, el navegador consulta la [carta pública de Vieja Mala](https://comanda-chi-lime.vercel.app/api/public/menus/vieja-mala), que lee Supabase. Este sitio funciona sin claves ni variables de entorno.

- `index.html` y `app.js` — presentación, búsqueda y detalle de platos
- `carta-client.js` — adaptación local del cliente de Comanda para poder iniciar la carta aun si el servidor de Comanda falla
- `menu.js` — respaldo estático para cuando falla la consulta y el navegador no tiene una copia guardada
- `qr.html` — tarjeta A6 para imprimir en las mesas
- `qr.svg` / `qr.png` — QR que apunta a https://vieja-mala-carta.vercel.app

Para comprobar el origen de los datos, abrí la consola y ejecutá `cartaLista(({ origen }) => console.log(origen))`. El resultado normal es `api`. Si aparece `cache` o `respaldo`, la página avisa que los precios pueden haber cambiado. Una respuesta 404 indica que la carta dejó de estar publicada y evita mostrar copias anteriores.
