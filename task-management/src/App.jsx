import './App.css'
import TaskDetail from './components/TaskDetail'
import TaskList from './components/TaskList'
import { BrowserRouter, Routes, Route } from 'react-router'

function App() {

    const tasks = [
        {
            id: 1,
            title: 'Complete this assignment',
            description: 'Install react router, define task data, create the TaskList component, create the TaskDetail component, configure routes in App.jsx, add styling.'
        },
        {
            id: 2,
            title: 'Complete this course',
            description: 'Finish all assignments and final project, graduate super summa cum laude.'
        },
        {
            id: 3,
            title: `Create the world's most radical website`,
            description: 'We could describe the most radical website but it would explode your mind.'
        }
    ];  

  return (
    <>
      <Routes>      
        <Route path="/" element={<TaskList tasks={tasks}/>} />
        <Route path="/task/:taskId" element={<TaskDetail tasks={tasks}/>} />
      </Routes>
    </>
  )
}

export default App
