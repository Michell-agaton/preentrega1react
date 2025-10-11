import ItemCount from "@ui/ItemCount";

export default function ItemDetails({product}){
    return (
        <div className="card-body">
            <h5 className="card-title"> {product.nombre}</h5>
            <p className="card-text">Precio: $ {product.precio} </p>
            <ItemCount stock={product.stock} />
            <p className="card-text"><button className="btn btn-primary">Agregar al carrito</button></p>
        </div>
    );
}