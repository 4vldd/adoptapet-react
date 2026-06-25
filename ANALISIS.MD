Tabla de Elementos de React

Componente | Lo uso para dividir la pantalla en bloques, MascotaCard para la ficha de cada animalito, ListaMascotas para agruparlas y FiltroEspecie para la botonera de arriba. | Porque en vez de tener un código gigante y enredado, nos permite modularizar la interfaz. Así, si algo falla en una tarjeta, lo arreglo ahí mismo sin echar a perder el resto de la página.

JSX | Lo ocupo en todos los archivos del proyecto para armar la parte visual mezclando las etiquetas de HTML con JavaScript. | Es el adecuado porque nos deja armar el diseño de la página de una, metiendo los datos de los animalitos directo en el texto sin dar mil vueltas.

Props | Las uso para pasar la información de los animales hacia abajo, desde el archivo principal hasta llegar a cada tarjeta. | Porque son ideales para mandarle datos a los componentes hijos, asegurando que cada tarjeta muestre su propia info sin mezclarse.

Estado (useState) | Lo implemento en el archivo principal para guardar lo que la persona escribe en el buscador y el botón de especie seleccionado. | Es el ideal porque la página necesita recordar esos cambios que hace el usuario para actualizar los resultados en la pantalla al tiro.

Renderizado de listas | Ocupo el .map() dentro de ListaMascotas para recorrer las 12 mascotas y transformarlas en tarjetas visuales. | Es la mejor opción para no escribir todo a mano. Al usar el id como key, el programa sabe exactamente cuál es cuál y no se confunde.

Renderizado condicional | Lo aplico para que aparezca el aviso si el filtro queda vacío, y para prender la etiqueta de urgencia. | Porque nos sirve para mostrar u ocultar cosas en la pantalla dependiendo de lo que el usuario esté apretando en el momento.

Preguntas

1. ¿Qué ventaja tiene dividir el directorio en componentes en lugar de escribir todo en un solo archivo?

Que queda todo mucho más ordenado y es más fácil trabajar. Si metes todo en un solo archivo se vuelve una ensalada gigante donde cuesta pillar los errores. Al separarlo en bloques chicos, si te piden cambiar algo de una tarjeta, arreglas solo ese archivo y no rompes el resto de la página.

2. ¿Qué diferencia hay entre props y estado en tu solución? Da un ejemplo concreto de cada uno tomado de esta aplicación.

La diferencia es que las props vienen desde afuera y no se pueden cambiar, mientras que el estado se maneja por dentro y cambia con el uso que le dé la persona.


Ejemplo de Prop: El nombre o la raza que le mandamos a MascotaCard. La tarjeta solo puede mostrar pero no modificar.
Ejemplo de Estado: El texto que el usuario escribe en el buscador, el valor va cambiando a cada rato a medida que la persona escribe.