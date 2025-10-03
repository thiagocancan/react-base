import { useState } from "react";

interface ITodoItemsProps {
    id: number;
    label: string;
    complete: boolean;

    onComplete(): void;
    onRemove(): void;
}

export const TodoItem = ({id, label, complete, onRemove, onComplete}: ITodoItemsProps) => {

    return (
        <li key={id}>
            {label}

            {complete ? 'Concluido' : ''}

            <button 
            onClick={onComplete}
            >
            Concluir
            </button>

            <button onClick={onRemove}>
            Remover
            </button>
        </li>
    );
}