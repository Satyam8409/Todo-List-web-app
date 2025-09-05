import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import axiosClient from '../utils/axiosClient';

const UpdateTask = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    const fetchTask = async () => {
      try {
        const res = await axiosClient.get(`/task/getTaskById/${id}`);
        console.log("Response:", res.data);

        const task = res.data.specificTask;
        setTitle(task.title || '');
        setDescription(task.description || '');
      } catch (error) {
        console.error('Error fetching task:', error);
      }
    };

    fetchTask();
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await axiosClient.put(`task/update/${id}`, {
        title,
        description,
      });
      navigate('/');
    } catch (error) {
      console.error('Error updating task:', error);
    }
  };

  return (
    <div className="min-h-screen bg-base-200 flex justify-center items-center px-4">
      <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-6">
        <h2 className="text-2xl font-bold text-primary mb-6 text-center">Edit Task</h2>
        <form onSubmit={handleUpdate} className="space-y-4">
          <div>
            <label className="label font-semibold">Title</label>
            <input
              type="text"
              value={title}
              required
              onChange={(e) => setTitle(e.target.value)}
              className="input input-bordered w-full"
            />
          </div>

          <div>
            <label className="label font-semibold">Description</label>
            <textarea
              value={description}
              required
              onChange={(e) => setDescription(e.target.value)}
              className="textarea textarea-bordered w-full h-28"
            />
          </div>

          <button type="submit" className="btn btn-primary w-full mt-4">
            Update Task
          </button>
        </form>
      </div>
    </div>
  );
};

export default UpdateTask;
