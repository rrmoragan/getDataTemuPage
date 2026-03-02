let version = "\nTemu Data Display v3.9.4";

function getPrice(d) {
    let message = "";

    let priceData = [];
    let priceText = "-- sin datos --";
    let currency = "MX";
    let urlSku = "";
    let priceSpecial = "";
    let price = "";
    let listSku = null;

    message = "obteniendo precio por talla unica"
    if (d?.store?.skuModuleMap?.priceModule?.data?.goodsSalePriceRich?.ariaLabel != undefined ) {
        // return Special-Price
        return d.store.skuModuleMap.priceModule.data.goodsSalePriceRich.ariaLabel.replace(/[^0-9.]/g, '');
    }


    /* obteniendo precio del producto de la url con sku custom*/
    if (d?.store?.webLayoutData?.commonData?.query?.sku_id != undefined) {
        urlSku = d.store.webLayoutData.commonData.query.sku_id;

        if (d?.store?.skuModuleMap?.priceModule?.data?.skuSalePriceRichMap != undefined) {
            listSku = d.store.skuModuleMap.priceModule.data.skuSalePriceRichMap;
            if( listSku[ urlSku ].ariaLabel != undefined ) {
                priceSpecial = d.store.skuModuleMap.priceModule.data.skuSalePriceRichMap[ urlSku ].ariaLabel;
            }
        }

        if (d?.store?.moduleMap?.priceModule?.data?.skuSalePriceRichMap) {
            listSku = d.store.skuModuleMap.priceModule.data.skuSalePriceRichMap;
            if ( listSku[ urlSku ] != undefined ) {
                listSku = listSku[ urlSku ];
                if ( listSku.ariaLabel != undefined ) {
                    console.log("se obtiene precio - opcion 1");
                    return listSku.ariaLabel;
                }
                if( listSku[0].ariaLabel != undefined ) {
                    console.log("se obtiene precio - opcion 2");
                    return listSku[0].ariaLabel;
                }
            }
        }

        console.log("se obtiene el precio del sku marcado en la url");
        return price;
    }

    if ( d.store.goods.skc.length == 0 ) {
        if( d.store.sku.length == 0 ) {
            priceText = "-- sin datos --";
        }
        else {
            if ( d.store.skuControl == undefined ) {
                priceText = "-- sin datos --";
            }
            else {
                let skuId = d.store.skuControl.defaultSkuId;
                d.store.sku.forEach( item => { 
                    item.salePriceRich.forEach( ip => {
                        if ( ip.type == "price" ) {
                            priceText = '$' + ip.text + " " + currency;
                            console.log( priceText );
                        }
                    } );
                } );
            }
        }
    }
    else if ( d.store.goods.skc.length > 0 ) {
        d.store.goods.skc.forEach( item => { 
            if( item.salePriceRich ){ 
                item.salePriceRich.forEach( priceData => { 
                    if( priceData.type == "price" ){ 
                        priceText = "$" + priceData.text + " " + currency;
                    } 
                } ); 
            } 
            else { 
                priceText = "-- sin datos --";
            } 
        } );
    }

    return priceText;
}
function getProductData(d) {
    let product = "\nProducto";
    let locationUrl = "";
    let priceData = [];
    let priceText = "";
    let currency = "MX";

    let sku = d.store.goodsId;
    let title = d.store.goods.goodsName;
    let proveedor = d.store.mall.mallData.mallName;
    let urlProveedor = "https://www.temu.com" + d.store.mall.mallData.seoUrl;

    /* obteniendo url del producto */
    if( window.location.pathname == "/goods_snapshot.html" ) {
        locationUrl = window.location.href;
    }
    else {
        locationUrl = window.location.origin + window.location.pathname;
    }

    priceText = getPrice(d) + ", Fecha: " + getCurrentDateYMD();

    product = product + "\n ... Sku: " + sku;
    product = product + "\n ... Url: " + locationUrl;
    product = product + "\n ... Nombre: " + title;
    product = product + "\n ... Proveedor: " + proveedor;
    product = product + "\n ... Url proveedor: " + urlProveedor;
    product = product + "\n ... Precio: " + priceText;

    return "\n" + product;
}
function getCurrentDateYMD() {
    const date = new Date();

    const year  = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Mes inicia en 0
    const day   = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
}
function getProductDetails(d) {
    let detaills = "\nDetalles del producto";

    d.store.goods.goodsProperty.forEach( item => {
        let val = "";
        item.values.forEach( aValues => {
            if (val == ""){
                val = aValues;
            }
            else {
                val = val + ", " + aValues;
            }
        } );
        detaills = detaills + "\n ... " + item.key + ":  " + val;
    } );

    return "\n" + detaills;
}
function getHash(str){
  let hash = 0;

  if(str.length <= 0) { return ""; }

  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0; // fuerza a entero de 32 bits
  }

  if(hash < 0) {
    hash = hash * -1;
  }

  return hash;
}
function getProductSize(d) {
    const data = {};
    let message = "\n\nListado de tallas";
    let i = 1;

    /** recorre d.store.sku y llena el objeto data agregando el sku, color, e indice de tamaño
     * data[i] = {
                'hash':   hash,
                'color':  "color: xxxxxx",
                'talla':  "talla: xxxxxx",
                'medida': ####,
                'sku':    ####
            };
     */
    d.store.sku.forEach( size => {
        let sku = size.skuId;

        if ( size.specs != undefined ) {
            let color  = "";
            let talla  = "";
            let tallaVal  = "";
            let medida = "";
            let hash = "";

            size.specs.forEach( it => {
                if(it.specKey == "Color") {  
                    color  = color + "color: " + it.specValue;
                    hash = getHash(it.specValue);
                }
                if(it.specKey == "Tamaño" || it.specKey == "Material") {
                    talla  = talla + "talla: " + it.specValue;
                    tallaVal = it.specValue;
                    medida = it.specValueId;
                }
            } );

            data[i] = {
                'hash': hash,
                'color': color,
                'talla': talla,
                'tallaValue': tallaVal,
                'medida': medida,
                'sku': sku,
                'skuOp': size.goodsId
            };
            i++;
        }
    });

    /* esta es la ruta para obtener los detalles de las medidas
    d.store.sizeSpecModule.sizeSpecContentMap[1].sizeSpecValueContentMap[9005].sizeBubble.sizePropertyList[0].textRich */
    if( d.store.sizeSpecModule != undefined ) {

        let selectLocationId = 0;
        if( d.store.sizeSpecModule.selectLocationId > 0 ) {
            selectLocationId = d.store.sizeSpecModule.selectLocationId;
        }

        Object.entries(data).forEach( ([key, it]) => {
            let meds = it.medida; /* 9005 */
            if( d.store.sizeSpecModule.sizeSpecContentMap != undefined ) {

                Object.keys(d.store.sizeSpecModule.sizeSpecContentMap).forEach(key => {
                    if( key == selectLocationId ) {
                        if( d.store.sizeSpecModule.sizeSpecContentMap[key].sizeSpecValueContentMap != undefined ) {
                            if( d.store.sizeSpecModule.sizeSpecContentMap[key].sizeSpecValueContentMap[ meds ] != undefined ) {
                                if( d.store.sizeSpecModule.sizeSpecContentMap[key].sizeSpecValueContentMap[ meds ].sizeBubble != undefined ) {
                                    let medida = d.store.sizeSpecModule.sizeSpecContentMap[key].sizeSpecValueContentMap[ meds ].sizeBubble;

                                    let medidaTip  = "";
                                    let medidaCab  = "";
                                    let medidaData = "";

                                    /* leyendo tips */
                                    if( medida.realSizeTips != undefined ) {
                                        if( medida.realSizeTips.textRich != undefined ) {
                                            medida.realSizeTips.textRich.forEach( tipItem => {
                                                if(tipItem.id == 3) {
                                                    medidaTip = tipItem.value;
                                                }
                                                if(tipItem.id == 4) {
                                                    medidaTip = medidaTip + tipItem.value;
                                                }
                                            } );
                                        }
                                    }

                                    /* leyendo medida */
                                    if( medida.sizePropertyList != undefined ) {
                                        if( medida.sizePropertyList[0] != undefined ) {
                                            if( medida.sizePropertyList[0].textRich != undefined ) {
                                                medida.sizePropertyList[0].textRich.forEach( lMedida => {

                                                    /* obteniendo cabecera de atributo */
                                                    if( lMedida.id == 1 ) {
                                                        medidaCab = lMedida.value;
                                                    }

                                                    /* obteniendo valor del atributo */
                                                    if( lMedida.id == 2 ) {
                                                        
                                                        if(medidaData != ""){
                                                            medidaData = medidaData + ", ";
                                                        }

                                                        medidaData = medidaData + medidaCab + lMedida.value.replace(/(\d)(cm)$/i, '$1 cm');
                                                    }
                                                } );

                                                if( medidaTip != "" ) {
                                                    medidaData = medidaData + medidaTip.trim();
                                                }
                                                it.medida = medidaData;
                                            }
                                            else {

                                            }
                                        }
                                        else {
                                            it.medida = "";
                                        }
                                    }
                                }
                            }
                        }
                    }
                } );
            }
        } );
    }
    else {
        console.log("obteniendo medidas opcion 2");

        const dataSku = {};
        let i = 0;

        Object.entries(d.store.sku).forEach( ([key, it]) => {
            i = it.skuId;

            if( it.sizeDescHoverLists != undefined && it.sizeDescHoverLists > 0 ) {
                dataSku[ i ] = {};
                dataSku[ i ]['sku']       = it.goodsId;
                dataSku[ i ]['skuId']     = it.skuId;
                dataSku[ i ]['size']      = it.sizeDescHoverLists[0].sizeDescList[0].content;
                dataSku[ i ]['sizeShort'] = "";

                Object.entries(it.specs).forEach( ([kkey, med]) => {
                    if( med.specKeyId == 3001 ) {
                        dataSku[ i ]['sizeShort'] = med.specValue;
                    }
                } );
            }
        } );

        Object.entries( data ).forEach( ([key, it]) => {
            it.medida = "";
            if( dataSku[ it.sku ] != undefined ) {
                if( it.tallaValue == dataSku[ it.sku ].sizeShort ) {
                    it.medida = dataSku[ it.sku ].size;
                }
            }
        } );
    }

    /* obtiene el listado de los diferentes colores disponibles como hashes para manejarlo como indice secundario del arreglo */
    const listHashes = [...new Set(
      Object.values(data).map(item => item.hash)
    )];

    listHashes.forEach( h => {
        Object.entries(data).forEach( ([key,talla]) => {
            if(talla.hash != undefined) {
                if(talla.hash == h) {
                    if(talla.color  != "") { message = message + "\n ... " + talla.color; }
                    if(talla.talla  != "") { message = message + ", " + talla.talla; }
                    if(talla.medida != "") { message = message + ", ... medidas - " + talla.medida; }
                }
            }    
        } );
        message = message + "\n";
    } );

    return message ;
}
function getProductImages(d) {
    let images = "\nListado de imágenes";

    images = images + listFilesVideo(d);

    /* listando imagenes */

    /* caso 1 */
    if( d.store.goods.skc.length > 0 ) {
        console.log("listando imagenes caso 1");

        d.store.goods.skc.forEach( prod => { 
            images = images + "\n\n ... Color: " + prod.specValue;

            prod.gallery.forEach( image => { 
                images = images + "\n ... image: " + image.url;
            } );
        } );

        images = "\n" + images + "\n\n\n ======================= \n ";
        return images;
    } 

    /* caso 2 */
    if( d.store.goods.gallery.length > 0 ) {
        if( d.store.formatSkuData != undefined ) {
            if( d.store.formatSkuData.skuTypeValues != undefined ) {
                d.store.formatSkuData.skuTypeValues.forEach( skuData => { 
                    if( skuData.type == "Color" ){
                        let colores = skuData.values;
                        colores.forEach( color => {
                            images = images + "\n\n ... Color: " + color;
                        } );
                    } 
                } );
            }
        }

        d.store.goods.gallery.forEach( img => {
            images = images + "\n ... image: " + img.url;
        } );

        images = "\n" + images + "\n\n\n ======================= \n ";
        return images;
    }

    /* caso 3 */
    if( d.store.goods.skc.length > 0 ) {
        console.log("listando imagenes caso 3");

        d.store.goods.skc.forEach( opc => { 
            images = images + "\n\ncolor: " + opc.specValue;
            opc.gallery.forEach( img => { 
                images = images + "\n ... image: " + img.url;
            } );
        } );

        images = "\n" + images + "\n\n\n ======================= \n ";
        return images;
    }

    return "list images ....";
}
function listFilesVideo(d) {
    let message = "";
    let videoName    = " --restrict-filenames";
    let unicDownload = " --no-overwrites";
    let formatName = ' -o "vid-%(id)s.%(ext)s"'
    
    if ( d?.store?.goods?.gallery ) {
        d.store.goods.gallery.forEach( item => { 
            if( item.video != undefined ) {
                message = message + "\n\n## utilizando metodo 1"
                message = message + "\nyt-dlp \"" + item.video.videoUrl + '"' + videoName + unicDownload + formatName;
            } 
        } );
    }
    if( message != "" ) {
        return message;
    }

    if (d?.store?.goods?.bannerList) {
        d.store.goods.bannerList.forEach( item => { 
            if( item.video != undefined ) { 
                message = message + "\n\n## utilizando metodo 2"
                message = message + "\nyt-dlp \"" + item.video.videoUrl + '"' + videoName + unicDownload + formatName;
            } 
        } );
    }
    if( message != "" ) {
        return message;
    }

    if (d?.store?.goods?.video?.videoUrl) {
        message = "\n\n## utilizando metodo 3"
        message = message + "\nyt-dlp  \"" + d.store.goods.video.videoUrl + '"' + videoName + unicDownload + formatName;
        return message;
    }

    if ( d?.store?.goods?.skc[0]?.gallery[0]?.video ) {
        message = "\n\n## utilizando metodo 4"
        message = message + "\nyt-dlp  \"" + d.store.goods.skc[0].gallery[0].video.videoUrl + '"' + videoName + unicDownload + formatName;
        return message;
    }

    return "";
}
function listFilesImages(d, indx=0) {
    let images = "";

    /* caso 1 */
    if( d.store.goods.skc.length > 0 ) {
        let i = 1;
        let j = 1;
        if(indx > 0){ j = indx; }
        images = images + "\n\n" + "declare -A files=(";

        d.store.goods.skc.forEach( prod => { 
            images = images + "\n\n    ## " + prod.specValue + "    " + "preview-" + d.store.goods.goodsId + "-";

            i = 1;
            prod.gallery.forEach( image => {
                images = images + "\n    " +
                    '["' + j + "." + String(i).padStart(4, '0') + "." + d.store.goodsId + ".jpg" + '"]="' +
                    image.url+ '"';
                i++;
            } );

            j++;
        } );

        images = images + "\n)\n" 
            + "\n" + 'for file in "${!files[@]}"; do' 
            + "\n" + '    [ -f "$file" ] || wget -O "$file" "${files[$file]}"'
            + "\n" + 'done'
        console.log("procesando ... imageUrl caso 1");
        return images;
    }
    
    /* caso 2 */
    if ( d?.store?.goods?.gallery ) {
        if( d.store.goods.gallery.length > 0 ) {
            images = images + "\n\ndeclare -A files=(";

            /* colocando notas sobre los colores */
            if(d.store.formatSkuData != undefined) {
                if (d.store.formatSkuData.skuTypeValues != undefined) {
                    if ( d.store.formatSkuData.skuTypeValues.length > 0 ) {
                        images = images + "\n\n    ## preview-" + d.store.goods.goodsId + "-";
                        d.store.formatSkuData.skuTypeValues.forEach( item => { 
                            if( item.type == 'Color' ) {
                                item.values.forEach( color => { 
                                    images = images + "\n    ## color: " + color;
                                } );
                            }
                        } );
                    }
                    images = images + "\n";
                }
            }
            else {
                images = images + "\n    ## color: " + d.store.currentSpecSelect.Color;
            }

            /* colocando arreglo con las imagenes */
            let i = 1;
            d.store.goods.gallery.forEach( img => {
                images = images + "\n    " 
                    + '["' + "1." + String(i).padStart(2, '0') + "." + d.store.goodsId + '.jpg"]="' 
                    + img.url+ '"';
                i++;
            } );

            images = images + "\n)\n" 
                + "\n" + 'for file in "${!files[@]}"; do' 
                + "\n" + '    [ -f "$file" ] || wget -O "$file" "${files[$file]}"'
                + "\n" + 'done';

            console.log("procesando ... imageUrl caso 2");
            return images;
        }
    }

    /* caso 3 */
    if( d.store.goods.skc.length > 0 ) {
        d.store.goods.skc.forEach( opc => { 
            images = images + "\n\ncolor: " + opc.specValue;
            opc.gallery.forEach( img => { 
                images = images + "\n ... image: " + img.url;
            } );
        } );

        console.log("procesando ... imageUrl caso 3");
        return images;
    }

    return "list images ....";
}
function listImages(d, indx=0) {
    let images = "\n\nListado de imágenes\n\n\n#!/bin/bash";
    let finimages = "\n\necho \"-- finite --\""

    return images 
        + listFilesVideo(d) 
        + listFilesImages(d, indx) 
        + finimages 
        + "\n\n\n ======================= \n "
    ;
}
function printFilesName(d) {
    let product = "\n\nfiles ...";
    product = product + "\n==============================================\n";
    product = product + "\n" + '<!-- sku -->';
    product = product + "\n" + 'preview-' + d.store.goodsId + "-";
    product = product + "\n" + 'find | grep ' + d.store.goodsId;
    product = product + "\n";

    let fileData   = d.store.goodsId + "-" + getProductId(d) + ".txt";
    let fileImages = "images-" + d.store.goodsId + ".sh";

    product = product + "\n==============================================\n";
    product = product + "\n touch  " + fileImages;
    product = product + "\n touch  sku-" + d.store.goodsId + ".html";
    product = product + "\n nano   " + fileData;
    product = product + "\n start .";
    product = product + "\n start  " + fileData;
    product = product + "\n start  " + fileImages;
    product = product + "\n\n==============================================\n ";

    return product
}
function getProductId(d) {
    let detaills = "\nDetalles del producto";

    d.store.goods.goodsProperty.forEach( item => {
        item.values.forEach( aValues => {
            if( item.key == "ID del artículo" ) {
                detaills = aValues;
            }
        } );
    } );

    return detaills;
}

const productData = window.rawData;
const d = window.rawData;
const gData = {};

let messageProduct = "";
    messageProduct = messageProduct + getProductData(productData);
    messageProduct = messageProduct + getProductDetails(productData);
    messageProduct = messageProduct + getProductSize(productData);
    messageProduct = messageProduct + getProductImages(productData);
console.log(version + messageProduct);
console.log(version + printFilesName(productData) );
console.log(version + listImages(productData, 1) );
