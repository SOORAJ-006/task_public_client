"use client"

import { TaskType } from "@/types/custom.types"
import axios from "axios"
import { ChangeEvent, FormEvent, useState } from "react"

interface FormDataType {
  _id: string
  title: string
  description: string | null
  category: "cat1" | "cat2" | "cat3"
  status: "inProgress" | "pending" | "completed"
}

type Props = {
  isVisible: boolean
  onClose: () => void
  pushState: (data: TaskType) => void
}

const CreateFormTask: React.FC<Props> = ({ isVisible, onClose, pushState }) => {

  const [formData, setFormData] = useState<FormDataType>({
    _id:"",
    title: "",
    description: null,
    category: "cat1",
    status: "pending"
  })

  if (!isVisible) return null

  const onFormChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const onSubmitBtn = async (e: FormEvent) => {
    e.preventDefault()

    const res = await axios.post(
      "http://localhost:3000/task",
      formData
    )

    onClose();
    pushState(formData)

    console.log(res.data)
  }

  return (


    <div className="fixed inset-0 z-50 flex items-center justify-center">

      {/* overlay */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* modal */}
      <div className="relative bg-white p-8 rounded-xl shadow-xl w-full max-w-lg">

        {/* close button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-600 hover:text-black"
        >
          ✕
        </button>

        <form onSubmit={onSubmitBtn}>

          <input
            name="title"
            onChange={onFormChange}
            className="w-full bg-gray-200 p-3 mb-4 rounded"
            placeholder="Title"
          />

          <input
            name="description"
            onChange={onFormChange}
            className="w-full bg-gray-200 p-3 mb-4 rounded"
            placeholder="Description"
          />

          <select
            name="category"
            value={formData.category}
            onChange={onFormChange}
            className="w-full bg-gray-200 p-3 mb-4 rounded"
          >
            <option value="cat1">Cat 1</option>
            <option value="cat2">Cat 2</option>
            <option value="cat3">Cat 3</option>
          </select>

          <select
            name="status"
            value={formData.status}
            onChange={onFormChange}
            className="w-full bg-gray-200 p-3 mb-4 rounded"
          >
            <option value="inProgress">In Progress</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </select>

          <button
            type="submit"
            className="w-full bg-black text-white p-3 rounded-lg"
          >
            Create Task
          </button>

        </form>

      </div>

    </div>

  )
}

export default CreateFormTask