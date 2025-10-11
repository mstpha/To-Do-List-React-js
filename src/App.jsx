import { useState } from 'react'


function App() {
  const [tasks, setTasks] = useState([])
  const [taskName, setTaskName] = useState("")
  const [state, setState] = useState("pending")
  const [editingId, setEditingId] = useState(null)
  
  const addTask = () => {
    if (taskName !== "" && (state === "done" || state === "pending")) {
      const maxId = tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) : 0
      setTasks([...tasks, { id: maxId+1, name: taskName, statetype: state }])
      setTaskName("")
      setState("pending")
    }
  }
  
  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id))
  }
  const editingOn=(id)=>{
    setEditingId(id)
    const task = tasks.find(task =>task.id === id)
    setTaskName(task.name)
    setState(task.statetype)
  }
  const editTask = () => {
    const id=editingId
    const task = tasks.find(task => task.id === id)
    if (task) {
      setTasks([...tasks.filter(task => task.id !== id),
         { id: task.id, name: taskName, statetype: state }]
         .sort((a, b) => a.id - b.id))    
      setTaskName("")
      setState("pending")
    }
  }
  
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h2 className="text-xl font-bold mb-4">Add Task</h2>
        <div className="flex gap-4 items-center mb-4 flex-wrap">
          <div>
            <label className="mr-2">Task:</label>
            <input 
              value={taskName} 
              onChange={(e) => setTaskName(e.target.value)}
              className="border-2 px-2 py-1 rounded"
              placeholder="Enter task name"
            />
          </div>
          <div>
            <label className="mr-2">State:</label>
            <select 
              value={state} 
              onChange={(e) => setState(e.target.value)}
              className="border-2 px-2 py-1 rounded"
            >
              <option value="pending">Pending</option>
              <option value="done">Done</option>
            </select>
          </div>
          <button 
            type="button" 
            onClick={addTask}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Add
          </button>
                    <button 
            type="button" 
            onClick={editTask}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Edit
          </button>
        </div>
      </div>

      <div>
        <h1 className="text-2xl font-bold mb-4">To Do List</h1>
        <table className="min-w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="border border-gray-300 px-4 py-2">ID</th>
              <th className="border border-gray-300 px-4 py-2">Task Name</th>
              <th className="border border-gray-300 px-4 py-2">State</th>
              <th className="border border-gray-300 px-4 py-2">Edit</th>
              <th className="border border-gray-300 px-4 py-2">Delete</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => (
              <tr key={task.id} className="hover:bg-gray-50">
                <td className="border border-gray-300 px-4 py-2">{task.id}</td>
                <td className="border border-gray-300 px-4 py-2">{task.name}</td>
                <td className="border border-gray-300 px-4 py-2">
                  <span className={task.statetype === "done" ? "text-green-600 font-semibold" : "text-yellow-600 font-semibold"}>
                    {task.statetype}
                  </span>
                </td>
                <td className="border border-gray-300 px-4 py-2 text-center">
                  <button 
                    onClick={() => editingOn(task.id)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
                  >
                    Edit
                  </button>
                </td>
                <td className="border border-gray-300 px-4 py-2 text-center">
                  <button 
                    onClick={() => deleteTask(task.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {tasks.length === 0 && (
          <p className="text-gray-500 text-center mt-4">No tasks yet. Add one above!</p>
        )}
      </div>
    </div>
  )
}

export default App