import { useState } from "react";

interface IInputAddProps { // Sempre que tiver um componente que irá receber propriedades deve ter uma interface
    onAdd(value: string): void;
}

export const InputAdd = (props: IInputAddProps) => { // Passa os atributos para pelo componente
    const [value, setValue] = useState('');

    const handleAdd = () => {
        props.onAdd(value); 
        setValue('');
    }
    
    return (
        <div>
            <input 
                value={value} 
                placeholder="Nova Tarefa"
                onChange={(e) => setValue(e.target.value)}
            />
            
            <button 
                onClick={handleAdd} // Passa o value do input para a função da interface que irá pelo componente
            > 
                Adicionar
            </button>
        </div>
    );
}