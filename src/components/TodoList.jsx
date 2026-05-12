import {useState} from 'react';
export default function TodoList() {
  const [tareas, setTareas] = useState([]);
   const [text, setText] = useState('');

   const handleChange = (event) => {
    setText(event.target.value);
  };

  function handleClick() {
    
    setTareas([...tareas, text]);
  }

  return (
    <div>
    <input type="text" value={text} onChange={handleChange} />
    <button onClick={handleClick}>
      Añadir tarea
    </button>
    </div>
  );
}