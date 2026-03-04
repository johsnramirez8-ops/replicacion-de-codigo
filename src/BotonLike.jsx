    import { useState } from 'react';

    function BotonLike() {
        const [likes ,setlikes] = useState(0);
        const darlike = () => {
            setlikes(likes + 1);
        };
        return (
            <div style={{textAlign: 'center', marginTop: '20px'}}>
            <h2>post: ¿la pizza con piña es buena ?</h2>
            {/*conectar el clic  del boton*/}
            <button onClick={darlike} style={{fontSize: '20px', padding: '10px '}}>
                me gusta ({likes})

                </button>  
                {/* un poco de logico extra */}
                {likes > 10 && <p>¡wow , esto se esta volviendo viral!</p>}
            </div>
        );
    }
    export default BotonLike
