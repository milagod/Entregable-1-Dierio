const productos = [
    {
       nombreProducto: "Harina 000",
        precio: 1200,
        peso: "1kg",
        categoria: "Harinas",
        stock: 50,
        marca: "Molinos del Sur"
    },
    {
       nombreProducto: "Leche Entera",
        precio: 1500,
        peso: "1L",
        categoria: "Lácteos",
        stock: 40,
        marca: "La Serenísima"
    },
    {
        nombreProducto: "Pan Francés",
        precio: 1000,
        peso: "500g",
        categoria: "Panadería",
        stock: 30,
        marca: "Panadería Central"
    },
    {
        nombreProducto: "Galletitas Chocolinas",
        precio: 900,
        peso: "170g",
        categoria: "Galletitas",
        stock: 60,
        marca: "Bagley"
    },
    {
        nombreProducto: "Azúcar Blanca",
        precio: 1100,
        peso: "1kg",
        categoria: "Almacén",
        stock: 45,
        marca: "Ledesma"
    }
];

function verificarDisponibilidad(nombreBuscado) {

    let producto = productos.find(p => p.nombreProducto === nombreBuscado);

    if (!producto) {
        console.log("El producto no existe en la tienda.");
    } else if (producto.stock > 0) {
        console.log(`Tenemos ${producto.nombreProducto} disponible a $${producto.precio}.`);
    } else {
        console.log(`El producto ${producto.nombreProducto} está sin stock.`);
    }
};

function recorrerProductos() {

    for (let i = 0; i < productos.length; i++) {

        console.log(`Producto: ${productos[i].nombreProducto}`);
        console.log(`Precio: $${productos[i].precio}`);
        console.log(`Stock disponible: ${productos[i].stock}`);
        console.log("---------------------------");

    }
};