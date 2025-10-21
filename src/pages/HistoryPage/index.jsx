import React, { useEffect, useState } from 'react'
import BlogHistory from '../../components/BlogHistory'
import DialogBlog from '../../components/DialogBlog'
import DialogConfirm from '../../components/DialogConfirm'
const HistoryPage = () => {
  const [data, setData] = useState(JSON.parse(localStorage.getItem("data_blog")) ? JSON.parse(localStorage.getItem("data_blog")) : []);
  const [open, setOpen] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [content, setContent] = useState("");
  const [title, setTitle] = useState("");
  const [isIdDelete, setIsIdDelete] = useState("");

  const handleDialog = (id) => {
    setOpen(true)
    const newData = data.find(item => item.id === id);
    setContent(newData.content1);
    setTitle(newData.title);
  }
  const handleDialogDelete = (id) => {
    setOpenDelete(true)
    setIsIdDelete(id)
  }
  const handleDelete = (id) => {
    setData(data.filter(item => item.id !== id))
  }

  
  
  useEffect(() => {
    localStorage.setItem("data_blog", JSON.stringify(data))
  }, [data])
  return (
    <div>
      <BlogHistory data={data} handleDialog={handleDialog} handleDialogDelete={handleDialogDelete}/>
      <DialogBlog open={open} onOpenChange={setOpen} data={data} content={content} title={title}/>
      <DialogConfirm open={openDelete} onOpenChange={setOpenDelete} handleDelete={handleDelete} isIdDelete={isIdDelete}/>
    </div>
  )
}

export default HistoryPage
