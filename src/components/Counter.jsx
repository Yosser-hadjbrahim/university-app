
import { useState } from "react";

function Counter() {

    const [count, setCount] = useState(0);

    function incrementer() {
        setCount(count + 1);
    }

    return (
        <div className="counter">

            <h2>Compteur : {count}</h2>

            <button onClick={incrementer}>
                Ajouter +1
            </button>

        </div>
    );
}

export default Counter;

