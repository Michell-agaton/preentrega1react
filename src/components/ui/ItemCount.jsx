
export default function ItemCount({stock}){
    return (
        <div className="d-flex align-items-center">
            <button className="btn btn-outline-primary">-</button>
            <span className="mx-3">0</span>
            <button className="btn btn-outline-primary">+</button>
            <span className="ms-3">Stock disponible: {stock}</span>
        </div>
    );
}