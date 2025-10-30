import { useParams } from "react-router";
import TaskList from "./TaskList";

const TaskDetail = ({ tasks }) => {

    const { taskId } = useParams();

    const task = tasks.find((task) => task.id === Number(taskId));
    console.log(task);

    return (
        <>
            <p>{task}</p>
        </>
    );
}

export default TaskDetail;