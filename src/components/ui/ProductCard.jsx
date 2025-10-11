import { Link } from "react-router-dom";

export default function ProductCard({product}) {
    return (
        <div className="card m-3" style={{ width: "18rem"}}>
            <img src={'https://placehold.co/100x100'} className="card-img-top" alt={product.nombre}></img>
            <div className="card-body">
                <h5 className="card-title">{product.nombre}</h5>
                <p className="card-text">${product.precio}</p>
                <Link to={'/product/' + product.id} className="btn btn-primary">Ver mas...</Link>
            </div>
        </div>
    );
} 