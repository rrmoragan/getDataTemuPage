# getDataTemuPage
Obtiene datos de diferentes paginas internas del portal temu.com
-- obtiene datos de productos
-- obtiene listado completo de todas las ordenes creadas
-- obtiene detalles de 1 orden de compra especificada

Listado de archivo:
==================================================================
    get-product-data.v3.js
    get-product-data.readme.txt,  contiene detalles de uso

Versiones:
==================================================================
-- v3.9.4
-- getProductSize(), se agregan validaciones cuando d.store.sku[].sizeDescHoverLists[] tiene un arreglo vacio

-- v3.9.3
-- getProductSize(), actualizando lectura de tallas de los productos

-- v3.9.2
-- printFilesName(),  actualizando edición automatica de archivos

-- v3.9.1
-- getProductSize(),  se modifica para malidar "Tamaño" y "Material"
-- getProductImages(), en el listado de imagenes en el listado de colores se le antepone la cadena ' ... ' a cada elemento de color

-- v3.9.0
-- getHash(),         se crea la funcion para controlar los indices en el arreglo de tallas para los productos
-- getProductSize(),  se ordenan las tallas agrupanddolas por grupos de color

-- v3.8.9
-- listFilesImages(), se corrige comenatario en el nombre de la miniatura
-- getProductSize(),  en la lectura de las talla se agrega un espacio antes de la medida cm, quedando de la forma: "66-70 cm"

-- v3.8.8
-- listFilesImages(), se agrega la cadena preview-#####-, donde ##### es el sku del producto

-- v3.8.7
-- listFilesVideo(),  se modifica la descarga de videos para que el nombre de los mismos no sea redundante, 
--                    ejemplo:
--                    2d9a4d99b9aaa212177e7c7854154c43ab1aeeb2.f30[2d9a4d99b9aaa212177e7c7854154c43ab1aeeb2.f30].mp4
--                    pasa a ser:
--                    vid-2d9a4d99b9aaa212177e7c7854154c43ab1aeeb2.f30.mp4
--                    yt-dlp "https://goods-vod.kwcdn.com/goods-video/58a29ef24561d17496a09df388c19a9b0d1e1568gs2CV.f30.mp4" --restrict-filenames --no-overwrites -o "vid-%(id)s.%(ext)s"
--                           --restrict-filenames --no-overwrites -o "vid-%(id)s.%(ext)s"
-- getProductSize(),  se modifica la lectura para recuperar detalles adicionales y soporte para la lectura de objetos
--                    se retira el mensaje  medida: ###### cuando no se encuentran los valores buscados

-- v3.8.6
-- getProductSize(),  se modifica el listado de tallas para proporcionar los sizeTipd

-- v3.8.5
-- getProductSize(),  se modifica el listado de tallas para proporcionar todos los detalles en la talla listada
-- listFilesImages(), se actualiza con la nueva dinamica de lectura de colores

-- v3.8.4
-- listFilesVideo(),  se agrega validación omitir descarga en caso de que ya exista el archivo en localhost
-- listFilesImages(), se modifica para que trabaje solo las imagenes, se modifica el script el uso con la terminal
-- listImages(),      se crea la función la cual contiene la logica para la ejecución de las funciones listFilesVideo() y listFilesImages()
-- printFilesName(),  se agrega el comando find grep

-- v3.8.3
-- listFilesVideo(),  se agrega parametro en la línea de descarga de video
-- printFilesName(),  se agrega comentarion para el nombrado de archivos preview

-- v3.8.2
-- listFilesImages(), se formatea los codigos de salida
-- getProductData(), cambia el formato en que se despliega el precio, agregando la fecha en que recupera el precio actual
-- getCurrentDateYMD(), recupera la fecha actual en formato Y-m-d

-- v3.8.1
-- getPrice(), fix en la recupeción del precio

-- v3.8
-- se crea la funcion getPrice()
-- getProductDetails(), se separa la lectura del precio en una nueva funcion getPrice()

-- v3.7.5
-- se crea la funcion listFilesVideo() encargada de obtener el/los datos de videos del/los productos
-- se retira el codigo de obtención de video de listFilesImages()
-- getProductImages(), se agrega una separación para un copiado mas comodo
-- getProductImages(), se retira el codigo de obtención de video

-- v3.7.4
-- getProductData() corrección en la url del proveedor

-- v3.7.3
-- se retira la funcion aplicarEstilos()

-- v3.7.2
-- listFilesImages(), se agrega una variable para modificar los indices en el listado de las imagenes

-- v3.7.1
-- aplicarEstilos(), se corrigen estilos maximos para desktop

-- v3.7
-- Se agrega la funcion aplicarEstilos(), encargada de modificar estilos

-- v3.6
-- se agregan las funciones
-- printFilesName() imprime el listado de archivos necesarios para almacenar datos
-- listFilesImages() imprimer el codigo sh necesario para descargar las imagenes del producto en el localhost
-- getProductId() muestra el id del producto

-- v3.5.5
-- function getProductImages(), en el listado de imagenes se agrega el titulo del color del producto

-- v3.5
-- function getProductData(), corrección en la muestra del precio

-- v3.4
-- v3.3
-- function getProductData(), se agrega validación para la captura del precio del producto
-- function getProductImages(), se agrega validacion para la captura del listado de imagenes de productos
-- function getProductSize(), se corrige el despliegue de los colores con las tallas disponibles por cada color

-- v3.2
-- function getProductImages(), se agrega validación para detectar si la variable d.store.goods.video.videoUrl existe
-- function getProductData(), se corrige la url del producto
-- function getProductData(), se corrige lectura del precio

