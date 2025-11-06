import { useParams } from "react-router";
import TaskList from "./TaskList";

const TaskDetail = ({ tasks }) => {

    const { taskId } = useParams();

    const task = tasks.find((task) => task.id === Number(taskId));

    return (
        <>
            {typeof task === 'undefined' || typeof task.id !== 'number' ? 
            'Error: invalid task or task data' : 
            <div id="task-description">
                <h3>Task Description</h3>
                <p>{task.description}</p>
            </div>
            }
        </>
    );
}

export default TaskDetail;