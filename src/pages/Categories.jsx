
import { Form, useParams } from "react-router-dom";
import PageLayout from "@components/layout/PageLayout";

import '@styles/styles.css';

import ProductCard from "@ui/ProductCard";
// Llamamos al json para cargar la tiendita

import tiendita from '@data/tiendita.json'

export default function CategoriesPage({products}) {

    // Conseguimos los parametros
    const params = useParams();

    // Conseguimos el nombre de la categoria
    const categoriaName = params.slug;

    // Conseguir la categoria
    const categoria = tiendita.categories.find(cat => cat.slug === categoriaName);

    console.log(categoria);
    // Conseguir los productos y filtrar los productos por categoria
    const productos = tiendita.products.filter(prod => prod.categorias.includes(categoria.id));
    console.log(productos);

    // Crear la lista de productos
    const ListProducts = productos.map( product => (
        <ProductCard key={product.id} product={product} />
    ));

    return (
        <>
                <h2> { categoriaName.toUpperCase() } </h2>
                <div className="row">
                    { ListProducts }
                </div> 
        </>
    );
}