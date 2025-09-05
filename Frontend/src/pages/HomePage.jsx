import { useSelector, useDispatch } from "react-redux";
import { NavLink, useNavigate } from "react-router";
import { logoutUser } from "../authSlice";
import { useEffect, useState } from "react";
import axiosClient from "../utils/axiosClient";
import TaskDisplay from "../components/TaskDisplay";

export default function HomePage() {
  const { user } = useSelector((state) => state.authen);
  const dispatch = useDispatch();
  const [allTask, setAllTask] = useState(null);
  const [currentFilter, setCurrentFilter] = useState("allTask"); // New state for filtering
  const navigate = useNavigate();

  console.log("all user data",user);
  

  const handleLogout = () => {
    dispatch(logoutUser());
    setAllTask([]);
  };

  useEffect(() => {
    const fetchTask = async () => {
      try {
        const task = await axiosClient.get("/task/getUserAllTask");
        setAllTask(task.data.allProblem);
      } catch (error) {
        console.error("Error fetching problems:", error);
      }
    };
    fetchTask();
  }, [user]);

  if (!user) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  const handelDelete = async (taskId) => {
    try {
      await axiosClient.delete(`/task/delete/${taskId}`);
      setAllTask((prev) => prev.filter((task) => task._id !== taskId));
      alert("Task deleted successfully");
    } catch (error) {
      console.error("Failed to delete task:", error);
      alert("Failed to delete task");
    }
  };

  const handleUpdateTask = async (taskId, updatedFields) => {
    try {
      await axiosClient.put(`/task/update/${taskId}`, updatedFields);
      setAllTask(prev => prev.map(task =>
        task._id === taskId ? { ...task, ...updatedFields } : task
      ));
    } catch (error) {
      console.error("Failed to update task", error);
    }
  };

  // Filtering logic based on the currentFilter state
  const filteredTasks = allTask?.filter(task => {
    switch (currentFilter) {
      case "taskCompleted":
        return task.completed === "completed";
      case "taskNotCompleted":
        return task.completed === "not-completed";
      case "highPriorityTask":
        return task.priority === "high";
      case "mediumPriorityTask":
        return task.priority === "medium";
      case "lowPriorityTask":
        return task.priority === "low";
      default:
        return true; // "allTask" or any other case
    }
  });

  const handleAI = () => {
    navigate("/ai");
  }


  return (
    <>
      <div className="min-h-screen bg-base-200">
        {/* Navbar */}
        <nav className="navbar bg-base-100 shadow-lg px-6">
          <div className="flex-1">
            <NavLink to="/" className="btn btn-ghost text-2xl text-primary">
              TodoList
            </NavLink>
          </div>
          <div className="flex-none gap-4">
            <div className="dropdown dropdown-end">
              <div tabIndex={0} className="btn btn-ghost normal-case text-md">
                {user?.firstName}
              </div>
              <ul className="mt-3 p-2 shadow menu menu-sm dropdown-content bg-base-100 rounded-box w-40">
                <li>{user?.role?.trim() === 'admin' && (<NavLink to='/admin'><button className='hover:cursor-pointer'>Admin</button></NavLink>)}</li>
                <li><button onClick={handleLogout}>Logout</button></li>
              </ul>
            </div>
          </div>
        </nav>

        {/* Main Content Area */}
        <div className="flex">
          {/* Vertical Sidebar */}
          <div className="w-69 bg-base-100 p-4 shadow-lg min-h-screen">
            <div className="menu space-y-2">
              <h3 className="text-lg font-semibold text-gray-700 mb-2">Filters</h3>
              <button
                className={`btn btn-block justify-start ${currentFilter === 'allTask' ? 'btn-active btn-primary' : 'btn-ghost'}`}
                onClick={() => setCurrentFilter("allTask")}
              >
                All Tasks
              </button>
              <button
                className={`btn btn-block justify-start ${currentFilter === 'taskCompleted' ? 'btn-active btn-primary' : 'btn-ghost'}`}
                onClick={() => setCurrentFilter("taskCompleted")}
              >
                Completed
              </button>
              <button
                className={`btn btn-block justify-start ${currentFilter === 'taskNotCompleted' ? 'btn-active btn-primary' : 'btn-ghost'}`}
                onClick={() => setCurrentFilter("taskNotCompleted")}
              >
                Not Completed
              </button>
              <div className="divider"></div>

              <h3 className="text-lg font-semibold text-gray-700 mb-2">Priority</h3>
              <button
                className={`btn btn-block justify-start ${currentFilter === 'highPriorityTask' ? 'btn-active btn-primary' : 'btn-ghost'}`}
                onClick={() => setCurrentFilter("highPriorityTask")}
              >
                High Priority
              </button>
              <button
                className={`btn btn-block justify-start ${currentFilter === 'mediumPriorityTask' ? 'btn-active btn-primary' : 'btn-ghost'}`}
                onClick={() => setCurrentFilter("mediumPriorityTask")}
              >
                Medium Priority
              </button>
              <button
                className={`btn btn-block justify-start ${currentFilter === 'lowPriorityTask' ? 'btn-active btn-primary' : 'btn-ghost'}`}
                onClick={() => setCurrentFilter("lowPriorityTask")}
              >
                Low Priority
              </button>

              <div className="divider"></div>
              <h3 className="text-lg font-semibold text-gray-700 mb-2">AI-Service</h3>
              <button
                className={`btn btn-block justify-start ${currentFilter === 'highPriorityTask' ? 'btn-active btn-primary' : 'btn-ghost'}`}
                onClick={handleAI}
              >
                Ai-Agent
              </button>

            </div>
            
          </div>
            

          {/* Task List Section */}
          <div className="flex-1 mt-8 max-w-3xl mx-auto px-4">
            <div className="flex justify-end mb-4">
              <NavLink to="/createTask" className="btn btn-primary">
                + Add Task
              </NavLink>
            </div>
            <div className="space-y-4">
              {filteredTasks?.length > 0 ? (
                filteredTasks.map((task) => (
                  <div
                    key={task._id}
                    className="card bg-white shadow-md p-4 text-gray-800 border border-base-300"
                  >
                    <div className="flex justify-between items-center">
                      <h3 className="text-xl font-bold text-primary">
                        {task.title}
                      </h3>
                      <div className="flex gap-2">
                        <button
                          className="btn btn-sm btn-error"
                          onClick={() => handelDelete(task._id)}
                        >
                          Delete
                        </button>
                        <NavLink
                          to={`/updateTask/${task._id}`}
                          className="btn btn-sm btn-secondary"
                        >
                          Update
                        </NavLink>
                      </div>
                    </div>
                    <p className="mt-2">{task.description}</p>
                    <TaskDisplay task={task} onUpdate={handleUpdateTask} />
                  </div>
                ))
              ) : (
                <p className="text-center text-lg text-gray-500 mt-16">
                  No tasks to display for this filter.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}


