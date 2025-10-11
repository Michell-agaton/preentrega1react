import { Outlet } from "react-router-dom";
import NavBar from "@ui/NavBar";
// Llamamos al json para cargar las categorias
import tiendita from '@data/tiendita.json'

export default function PageLayout() {
    return(
        <>
            <NavBar categories={tiendita.categories}/>
            
            <main className="container" style={{ marginTop: "30px" }}>
                <Outlet />
            </main>
                
            {/* <Footer/> Opcional. */}
            
        </>
    );
}