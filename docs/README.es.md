# WorldCompiler

[English](../README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · **Español** · [Português (Brasil)](README.pt-BR.md) · [Français](README.fr.md) · [Deutsch](README.de.md)

<p align="center">
  <a href="images/hoenn.jpg"><img src="images/hoenn.jpg" width="54%" alt="Mapa de Hoenn, la región de Pokémon, desde el volcán hasta las islas del este"></a>
  <a href="images/aincrad.jpg"><img src="images/aincrad.jpg" width="45%" alt="Aincrad, el castillo flotante de Sword Art Online"></a>
</p>

**Si pudieras entrar en tu mundo favorito, ¿adónde irías primero?**

Traza una ruta por mar entre las islas de Hoenn. Recorre a pie el borde del primer piso de Aincrad. O empieza por el pueblo que dibujaste en un cuaderno. Con WorldCompiler puedes reunir pistas, rastrear el origen de cada detalle y planear el mapa junto a tu IA.

## Basta con un mensaje

Copia este mensaje tal cual y envíaselo a una IA que pueda leer y escribir archivos y ejecutar comandos en tu equipo. Si quieres, añade el nombre del mundo, la versión que te interesa o tu preferencia por un proyecto independiente.

```text
Ayúdame a crear un mundo siguiendo las instrucciones de AGENTS.md en https://github.com/blessyou617/WorldCompiler
Confirma conmigo qué mundo quiero crear y prepara el espacio de trabajo en mi equipo.
Si ya hay un proyecto compatible, retómalo. Empieza por el mapa base y los datos geográficos.
```

Por defecto, tu IA busca proyectos con el mismo objetivo. Si tiene permiso para reutilizar el trabajo, continúa en una copia local. Necesita tu autorización para publicar o enviar contribuciones a otros proyectos.

**Lo que verás**

1. **Tu mundo cobra forma.** Tu IA revisa lo que ya existe y prepara un resumen. Abre una cita para ver de dónde sale cada detalle. Las dudas y las versiones contradictorias quedan a la vista.
2. **Puedes comparar antes de decidir.** En un mapa hay un puente. En una edición posterior aparece un transbordador. Si la época importa, tu IA puede mostrarte ambas versiones lado a lado en el chat o enviarte un enlace para compararlas en el espacio de trabajo. Puedes elegir una, añadir contexto o dejarlo para después. Mientras tanto, tu IA puede avanzar en otra zona.
3. **Un mapa al que volver.** Elige un mapa de trabajo o deja que lo haga tu IA. Los puntos numerados vinculan cada lugar con sus tareas. Guarda tus ideas personales por separado. Otra IA podrá retomar el proyecto con los mismos registros.

La interfaz del navegador está en chino. Pídele a tu IA que te guíe en español. Tu propio asistente se encarga de investigar. El espacio de trabajo guarda los datos localmente y muestra los mapas que aportas. No genera terreno jugable.

<details>
<summary><strong>Pruébalo sin IA</strong></summary>

[Descarga el ZIP](https://github.com/blessyou617/WorldCompiler/archive/refs/heads/main.zip) y descomprímelo. Necesitas [Python](https://www.python.org/downloads/) 3.8 o posterior y un navegador moderno. En Windows, ejecuta `start-workbench.cmd`. En macOS o Linux, ejecuta `python3 workbench.py --open` desde la carpeta descomprimida. Mantén abierta la terminal.

Elige **打开示例世界** (abrir el mundo de ejemplo) y sigue la ruta **资料库 → 地理证据 → 有争议** (biblioteca → evidencias geográficas → en disputa). Dos registros sitúan un arrecife en distintas direcciones con respecto a un faro. Abre ambas fuentes y piensa qué prueba resolvería la duda.

Detén el servidor con Ctrl+C. Antes de pasar a otra copia del proyecto, haz una copia de seguridad de toda la carpeta `worlds/`. No la incluyas en commits públicos.

</details>

<details>
<summary><strong>Cómo funciona el proyecto</strong></summary>

[Espacio de trabajo local](workbench.md) · [Guía de cartografía](mapping-guide.md) · [Interfaz para IA](agent-api.md) · [Acuerdo sobre el mapa base](base-map.md)

La [guía de Lanwan](../examples/lanwan/README.md) te enseña a recuperar una versión fija del mapa y proponer una corrección sin sobrescribir el trabajo anterior. Lanwan y Mist Isles son ejercicios ficticios. Las descripciones se crearon para estos ejercicios y no proceden de libros ni de documentos escaneados.

[Decisiones fundacionales](constitution.md) · [Producto](product.md) · [Hoja de ruta](roadmap.md) · [Alcance verificado](status.md) · [Cómo contribuir](../AGENTS.md)

</details>

*Las imágenes de Pokémon y Sword Art Online ilustran los mundos que inspiraron esta página. [Créditos de las imágenes](artwork.md)*
