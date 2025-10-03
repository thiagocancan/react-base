
import { TodoItem } from "./components/TodoItem";
import { InputAdd } from "./components/InputAdd";
import { List } from "./components/List";
import { useState } from "react";
import { TodoAPI } from "shared/services/todoAPI";


TodoAPI.getAll().then(data => console.log('APP', data));

export function App() {
  const [list, setList] = useState([
    { id: 1, label: 'Fazer Café', complete: false },
    { id: 2, label: 'Ir para academia', complete: false },
    { id: 3, label: 'Fazer comprar', complete: false },
    { id: 4, label: 'Tomar gin tonica', complete: false }
  ]);

  const handleAdd = (value: string) => {
    setList([...list, {id: list.length + 1, label: value, complete:false}]); // Passa o value que veio pelo compoenente e cria uma nova lista
  }

  const handleComplete = (id: number) => {
    setList([
      ...list.map(item => ({
        ...item,
        complete : item.id === id ? true : item.complete
      }))
    ])
  }

  const handleRemove = (id: number) => {
    setList(list.filter(item =>item.id !== id))
  }


  return (
    <div>
      <InputAdd 
        onAdd={handleAdd}
      />

      <List>
        {list.map((listItem) => (
          <TodoItem
            key={listItem.id}

            id={listItem.id}
            label={listItem.label}
            complete={listItem.complete}

            onRemove={() => handleRemove(listItem.id)}
            onComplete={() => handleComplete(listItem.id)}
          />
        ))}
      </List>

    </div>
  )
}