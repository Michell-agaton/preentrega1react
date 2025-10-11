
import { Form, useParams } from "react-router-dom";

import tiendita from '@data/tiendita.json'

import ProductCard from "@ui/ProductCard";

export default function Home() {

    const productos = tiendita.products;
    console.log(productos);

    const ListProducts = productos.map( product => (
            <ProductCard key={product.id} product={product} />
    ));

    return (
        <>
            <h1>Bienvenido a La Michi Tienda</h1>

            <div className="row">
                { ListProducts }
            </div>
        </>
    );
}