import { useParams } from "react-router-dom";

import tiendita from '@data/tiendita.json'

import ItemDetails from "@ui/ItemDetails";

export default function ProductPage() {

    // Conseguir los parametro 
    const params = useParams();
    const productId = params.productId;
    console.log(productId);

    // Conseguimos el producto filtrando por el id
    const product = tiendita.products.find(prod => prod.id === parseInt(productId));
    console.log(product);

    return (
        <>
            <div className="card card-product mb-3" style={{maxWidth: "540px", margin: "0 auto"}}>
                <div className="row g-0">
                    <div className="col-md-4">
                    <img src="https://placehold.co/600x400" className="img-fluid rounded-start"/>
                    </div>
                    <div className="col-md-8">
                        <ItemDetails product={product} />
                    </div>
                </div>
            </div>
        </>
    );
}  



