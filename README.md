# React

## Função

```tsx
const teste = () => {
  return 1 + 1;
}
```


## Component

Precisa ser começar maiusculo

```tsx
const Card = () => {
  const title = 'Jurandiidaiid';
  const description = 'sadsadas';
  
  return (
    <div>
      <span>Title: {title}</span>

      <div>
        {description}
      </div>

      <div>Footer</div>
    </div>
  );
}
```

### Passando componente no html

```tsx
export function App() {

  return (
    <>
      olá

      <Card /> <!-- passando componente -->

    </>
  )
}
```

### Com interface

```tsx
interface ICardeProps {
  title: string;
  children: React.ReactNode;
}

const Card = () => {
  
  return (
    <div>
      <span>Title: {props.title}</span>

      <div>
        {props.children} <!-- Usa children quando se quer passar conteudo de fora do componete para dentro do componente -->
      </div>

      <div>Footer</div>
    </div>
  );
}
```

#### Passando componente com interface no html

```tsx
export function App() {

  return (
    <>
      olá

      <Card title='Titulo 1'>
        Abacate Abacate <!-- Passando children -->
      </Card>
    </>
  )
}
```

## Hook

🧠 O que é um hook?
Hooks são funções que começam com use, como:

useState → para armazenar e atualizar valores.

useEffect → para executar efeitos colaterais (como chamadas de API).

useRef, useContext, useMemo, etc.

Eles só podem ser usados dentro de componentes React ou de outros hooks personalizados.

### useState count

```tsx
import { useState } from 'react';

function Contador() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Você clicou {count} vezes</p>
      <button onClick={() => setCount(count + 1)}>Clique aqui</button>
    </div>
  );
}
```

### useState hide

Em vez de usar (isso pesa o DOM)

```html
<p style="display: none">teste</p>
```

Usa-se

```tsx
import { useState } from 'react';

export function pp() {
  const [hide, setHide] = useState(false);

  if (hide) return null; // se quiser que reset o valor ao atualizar a página.

  return (
    <div>
      {hide && <p>Teste</p>}

      <button onClick={() => setHide(!hide)}>Toggle</button>
    </div>
  );
}
```

### useState para listas / para passar varios itens no html

```tsx
import { useState } from "react";

export function App() {
  const [list, setList] = useState([
    { id: 1, label: 'Fazer Café', },
    { id: 2, label: 'Ir para academia', },
    { id: 3, label: 'Fazer comprar', },
    { id: 4, label: 'Tomar gin tonica', },
  ]);

  return (
    <div>
      <input placeholder="Nova Tarefa" />
      <button>Adicionar</button>
      <ol>
        {list.map((listItem) => ( // <!-- Utilize o map como se fosse um ForEach para passar os itens de um objeto -->
          <li key={listItem.id}>
            {listItem.label}
          </li>
        ))}
      </ol>
      
    </div>
  )
}
```

#### Passando valores do input para a lista usando button

```tsx
import { useState } from "react";

export function App() {
  const [value, setValue] = useState('');
  const [list, setList] = useState([
    { id: 1, label: 'Fazer Café' },
    { id: 2, label: 'Ir para academia' },
    { id: 3, label: 'Fazer comprar' },
    { id: 4, label: 'Tomar gin tonica' }
  ]);

  return (
    <div>
      <input 
        value={value} 
        placeholder="Nova Tarefa"
        onChange={(e) => setValue(e.target.value)} // <!-- (e) serve para capturar os eventos do html -->
      />
      
      <button 
        onClick={() => {
          setList([...list, {id: list.length + 1, label: value}]); // <!-- ...list adiciona o conteúdo que ja tinha na liste e o novo conteudo vindo do input depois -->
          setValue('');
        }}
      >
        Adicionar
      </button>

      <ol>
        {list.map((listItem) => (
          <li key={listItem.id}>
            {listItem.label}
          </li>
        ))}
      </ol>

    </div>
  )
}
```

#### Removendo e alterando status da lista

```tsx
import { useState } from "react";

export function App() {
  const [value, setValue] = useState('');
  const [list, setList] = useState([
    { id: 1, label: 'Fazer Café', complete: false },
    { id: 2, label: 'Ir para academia', complete: false },
    { id: 3, label: 'Fazer comprar', complete: false },
    { id: 4, label: 'Tomar gin tonica', complete: false }
  ]);

  return (
    <div>
      <input 
        value={value} 
        placeholder="Nova Tarefa"
        onChange={(e) => setValue(e.target.value)}
      />
      
      <button 
        onClick={() => {
          setList([...list, {id: list.length + 1, label: value, complete:false}]);
          setValue('');
        }}
      >
        Adicionar
      </button>

      <ol>
        {list.map((listItem) => (
          <li key={listItem.id}>
            {listItem.label}

            {listItem.complete ? 'Concluido' : ''} // <!-- Se o complete for true mostra Concluido, se for false não mostra nada -->

            <button 
              onClick={() => {
                setList([
                  ...list.map(item => ({
                    ...item,
                    complete : item.id === listItem.id ? true : item.complete // <!-- Passa complete para true com o id selecionado -->
                  }))
                ]);
              }}
            >
              Concluir
            </button>

            <button onClick={() => setList(list.filter(item =>item.id !== listItem.id))}> // <!-- Filtra o que está na lista pegando a lista menos o item com o id selecionado -->
              Remover
            </button>
          </li>
        ))}
      </ol>

    </div>
  )
}
```

## Criando componente

```tsx
import { useState } from "react";

interface IInputAddProps { // Sempre que tiver um componente que irá receber propriedades deve ter uma interface
    onAdd(value: string): void;
}

export const InputAdd = (props: IInputAddProps) => { // Passa os atributos pelo componente para o html
    const [value, setValue] = useState('');
    
    return (
        <div>
            <input 
                value={value} 
                placeholder="Nova Tarefa"
                onChange={(e) => setValue(e.target.value)}
            />
            
            <button 
                onClick={() => { props.onAdd(value); setValue(''); }}> // <!-- Passa o value do input para a função da interface que irá pelo componente -->
                Adicionar
            </button>
        </div>
    );
}
```

### Passando componente no html

```tsx
import { InputAdd } from "./components/InputAdd";

<div>
  <InputAdd 
    onAdd={({value}) => setList([...list, {id: list.length + 1, label: value, complete:false}])} // <!-- Passa o value que veio pelo compoenente e cria uma nova lista -->
  />
</div>
```

## Deixando o codigo mais limpo

Criando uma funçao chamada handle... dá para deixa o codigo mais limpo e legivel.

Em vez de passa o codigo no corpo do html, crie um função handle fora, para chama-la onde precisar 

```tsx
import { useState } from "react";

interface IInputAddProps {
    onAdd(value: string): void;
}

export const InputAdd = (props: IInputAddProps) => { 
    const [value, setValue] = useState('');

    const handleAdd = () => { // Função Handle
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

            <!-- Passando função handle -->
            <button 
                onClick={handleAdd} 
            > 
                Adicionar
            </button>
        </div>
    );
}
```