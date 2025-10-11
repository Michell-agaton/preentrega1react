
import { Form, useParams } from "react-router-dom";

import tiendita from '@data/tiendita.json'

import ProductCard from "@ui/ProductCard";

import '@styles/styles.css';

export default function Home() {

    const productos = tiendita.products;
    console.log(productos);

    const ListProducts = productos.map( product => (
            <ProductCard key={product.id} product={product} />
    ));


    return (
        <> 
        <div className="bg-dark py-5 mb-4 w-100">
            <div className="container container-fluid">
                <div className="text-center text-white">
                    <h1 className="display fw-bolder">Bienvenido a La Michi Tienda</h1>
                </div>
            </div>
        </div>
            <div className="row">
                { ListProducts }
            </div>
        </>
    );
}