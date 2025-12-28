import React from 'react';
import './App.css';
import { useState } from 'react';

function App() {
  //  -------STATE---------

  const [toDos, setToDos] = useState([]);
  const [toDo, setToDo] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");

  // -----HANDLERS---------
  const today = new Date();
  const formatted = today.toLocaleDateString("en-US", {
    weekday: "long",

  })

  const handleSave = () => {
    if (editingId == null) return;
    setToDos(
      toDos.map(t =>
        t.id === editingId ? { ...t, text: editingText } : t)
    )
    setEditingId(null);
    setEditingText("");
  }
  // ------JSX---------------- 
  return (
    <div className="app">
      <div className="mainHeading">
        <h1>ToDo List</h1>
      </div>
      <div className="subHeading">
        <br />
        <h2>Whoop, it's {formatted} 🌝 ☕ </h2>
      </div>
      <div className='rows'>
        <div className='todo-left'>
          <div className="input">
          <input value={toDo} onChange={(e) => setToDo(e.target.value)} type="text" placeholder="🖊️ Add item..." />
          <i
            onClick={() => {
              if (!toDo.trim()) return;
              setToDos([
                ...toDos,
                {
                  id: Date.now(), text: toDo.trim(),
                  status: false
                },
              ])
              setToDo("")
            }}
            className="fas fa-plus"></i>
          </div>
          <div className="todos">
            {toDos
              .filter((obj) => obj.status === false)
              .map((obj) => (
                <div className="todo" key={obj.id}>

                  <div className="left">
                    <input
                      type="checkbox"
                      checked={obj.status}
                      onChange={(e) => {
                        setToDos(
                          toDos.map((t) =>
                            t.id === obj.id
                              ? { ...t, status: e.target.checked }
                              : t
                          )
                        );
                      }}
                    />

                    {editingId === obj.id ? (
                      <input
                        type="text"
                        value={editingText}
                        onChange={(e) => setEditingText(e.target.value)}
                        onBlur={handleSave}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") handleSave();
                        }}
                      />
                    ) : (
                      <p>{obj.text}</p>
                    )}
                  </div>

                  <div className="right">
                    <i
                      className="fas fa-times"
                      onClick={() => {
                        setToDos(toDos.filter((t) => t.id !== obj.id));
                      }}
                    ></i>

                    <i
                      className="fas fa-pencil-alt"
                      onClick={() => {
                        setEditingId(obj.id);
                        setEditingText(obj.text);
                      }}
                    ></i>
                  </div>

                </div>
              ))}
          </div>

        </div>
        <div className='todo-right'>
            <h1>Completed Task</h1>
            {toDos.filter((obj) =>
              obj.status).map((obj) => (
                <div className='completed-box' key={obj.id}>{obj.text}</div>
              ))

            }

        </div>
        


      </div>
    </div>
    

    )
}



      export default App;
