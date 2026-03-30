"use client"

import { useEffect, useState } from "react";
import CreateFormTask from "./components/CreateFormTask.components";
import { TaskType } from "@/types/custom.types";
import axios from "axios";
import TaskCard from "./components/TaskCard.component";

export default function Home() {

  const [resData, setResData] = useState<TaskType[]>([]);
  const [isFormVisible, setIsFormVisible] = useState<boolean>(false)

  const fetchData = async () => {
    try {
      const res = await axios.get('http://localhost:3000/task');
      setResData(res.data)
    } catch (error: any) {
      console.log(error.message)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  useEffect(() => {
    console.log("resData : ", resData)
  }, [resData])

  const onBtnVisibleClick = () => {
    setIsFormVisible(!isFormVisible)
  }

  const pushState = (data: TaskType) => {
    setResData( (prev)=> (
      [...prev, data]
    ))
  }


  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">

        <button onClick={onBtnVisibleClick} className="btn border rounded-2xl px-4 py-2">Add Task</button>

        {resData?.map((data) => (
          <TaskCard task={data} key={data._id}/>
        ))}

        <CreateFormTask isVisible={isFormVisible} onClose={() => setIsFormVisible(false)} pushState={pushState}/>
      </main>
    </div>
  );
}
