import { useForm } from "react-hook-form";
import axiosClient from "../utils/axiosClient";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";
import { useNavigate } from "react-router";
import useVoiceTyping from "../components/useVoiceTyping";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMicrophone } from '@fortawesome/free-solid-svg-icons';

const createTaskSchema = z.object({
  title: z.string().min(3, "Title should be clear"),
  description: z.string().min(10, "Description should be clear"),
  priority: z.enum(['low', 'medium', 'high']),
  dueDate: z.string().min(1, "Due date is required"),
  time: z.string().optional(),
});

export default function CreateTask() {
  const {
    register,
    handleSubmit,
    setValue, 
    formState: { errors },
  } = useForm({ resolver: zodResolver(createTaskSchema) });

  const navigate = useNavigate();

  const handleCreateData = async (formData) => {
    try {
      await axiosClient.post("/task/create", formData);
      navigate("/");
    } catch (error) {
      console.error("Error creating task:", error);
    }
  };

  const { isListening: isTitleListening, startListening: startTitleListening } = useVoiceTyping((result) => {
    setValue("title", result, { shouldValidate: true });
  });

  const { isListening: isDescListening, startListening: startDescListening } = useVoiceTyping((result) => {
    setValue("description", result, { shouldValidate: true });
  });

  return (
    <div className="min-h-screen flex justify-center items-center bg-base-200 px-4">
      <div className="w-full max-w-md bg-white p-6 shadow-lg rounded-xl">
        <h2 className="text-2xl font-bold text-primary mb-6 text-center">Create New Task</h2>
        <form onSubmit={handleSubmit(handleCreateData)} className="space-y-4">

          {/* Title Field with Voice Typing */}
          <div>
            <label className="label">
              <span className="label-text font-semibold">Title</span>
            </label>
            <div className="flex items-center gap-2">
              <input
                className={`input input-bordered w-full ${errors.title ? "input-error" : ""}`}
                type="text"
                placeholder="Enter title"
                {...register("title")}
              />
              <button
                type="button"
                onClick={startTitleListening}
                className={`btn btn-square ${isTitleListening ? 'btn-error' : 'btn-ghost'}`}
              >
                <FontAwesomeIcon icon={faMicrophone} />
              </button>
            </div>
            {errors.title && (
              <p className="text-error text-sm mt-1">{errors.title.message}</p>
            )}
            {isTitleListening && <p className="text-sm text-gray-500 mt-1">Listening for title...</p>}
          </div>

          {/* Description Field with Voice Typing */}
          <div>
            <label className="label">
              <span className="label-text font-semibold">Description</span>
            </label>
            <div className="flex items-center gap-2">
              <textarea
                className={`textarea textarea-bordered w-full h-28 ${errors.description ? "textarea-error" : ""}`}
                placeholder="Enter description"
                {...register("description")}
              />
              <button
                type="button"
                onClick={startDescListening}
                className={`btn btn-square ${isDescListening ? 'btn-error' : 'btn-ghost'}`}
              >
                <FontAwesomeIcon icon={faMicrophone} />
              </button>
            </div>
            {errors.description && (
              <p className="text-error text-sm mt-1">{errors.description.message}</p>
            )}
            {isDescListening && <p className="text-sm text-gray-500 mt-1">Listening for description...</p>}
          </div>

          {/* Priority Field */}
          <div>
            <label className="label">
              <span className="label-text font-semibold">Priority</span>
            </label>
            <select
              className="select select-bordered w-full"
              {...register("priority")}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
          {/* Due Date Field */}
          <div>
            <label className="label">
              <span className="label-text font-semibold">Due Date</span>
            </label>
            <input
              className="input input-bordered w-full"
              type="date"
              {...register("dueDate")}
            />
          </div>
          {/* Time Field */}
          <div>
            <label className="label">
              <span className="label-text font-semibold">Time (Optional)</span>
            </label>
            <input
              className="input input-bordered w-full"
              type="time"
              {...register("time")}
            />
          </div>

          {/* Submit Button */}
          <button type="submit" className="btn btn-primary w-full mt-4">
            Create Task
          </button>
        </form>
      </div>
    </div>
  );
}



