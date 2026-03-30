import { TaskType } from '@/types/custom.types'
import axios from 'axios'
import React from 'react'

type Props = {
  task: TaskType
}

const TaskCard: React.FC<Props> = ({ task }) => {

  const deleteTask = async () => {
    try {
      const res = await axios.delete(`http://localhost:3000/task/${task._id}`);
      console.log("task deleted : ", res)
    } catch (error: any) {
      console.log(error.message)
    }

  }

  return (
    <div className="max-w-sm rounded overflow-hidden shadow-lg border-2 rounded-2xl px-4">
      <div className="px-6 py-4">
        <div className="font-bold text-xl mb-2">{task.title}</div>
        <p className="text-gray-700 text-base">
          {task.description}
        </p>
      </div>
      <div className="px-6 pt-4 pb-2">
        <span className="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2 mb-2">{task.category}</span>
        <span className="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2 mb-2">{task.status}</span>
      </div>

      <div className="px-6 pt-4 pb-2">
        <span className="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2 mb-2">edit</span>
        <span onClick={deleteTask} className="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2 mb-2">delete</span>
      </div>
    </div>
  )
}

export default TaskCard