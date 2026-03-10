import {useState} from 'react';
import NoteContext from "./NoteContext";

const NoteStates = (props) => {
const host = "http://localhost:5000";
   const notesinitial =[];
const [notes, setnotes] = useState(notesinitial);
//get all note
const getNotes = async () => {
    // Get token inside the function, not at definition time
    const token = localStorage.getItem("token");
    console.log("Token from localStorage:", token);
    
    if (!token) {
      console.log("No token found");
      return;
    }
    
    const response = await fetch(`${host}/api/notes/fetchallnotes`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      "auth-token": token
    },
  });
  
  console.log("Response status:", response.status);
  
  // Check if response is ok (status 200-299)
  if (!response.ok) {
    console.error("Error fetching notes:", response.status, response.statusText);
    setnotes([]);
    return;
  }
  
  const json = await response.json()
  console.log("Notes data:", json)
  // Ensure notes is always an array
  if (Array.isArray(json)) {
    setnotes(json);
  } else {
    setnotes([]);
  }
}


//add note
const addNote = async (title, description, tag) => {
    const response = await fetch(`${host}/api/notes/addnotes/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "auth-token":localStorage.getItem("token")
    },
    body: JSON.stringify({
      title: title,
      description: description,
      tag: tag
    })
  });

  // Check if response is ok
  if (!response.ok) {
    console.error("Error adding note:", response.status, response.statusText);
    return;
  }

  const note = await response.json();
  // Ensure note is valid before adding
  if (note && note._id) {
    setnotes(notes.concat(note))
  }
}



//delete note
const deleteNote =async(id)=>{
     const response = await fetch(`${host}/api/notes/deletenotes/${id}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      "auth-token": localStorage.getItem("token")
    },

  });

  // Check if response is ok
  if (!response.ok) {
    console.error("Error deleting note:", response.status, response.statusText);
    return;
  }

  const json = await response.json();
  console.log(json);
  const newNotes = notes.filter((note)=>{return note._id !==id})
  setnotes(newNotes)
}
//edit a note
const editNote =async(id,title,description,tag)=>{
  const response = await fetch(`${host}/api/notes/updatenotes/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      "auth-token":localStorage.getItem("token")
    },
    body: JSON.stringify({
      title: title,
      description: description,
      tag: tag
    })
  });

  // Check if response is ok
  if (!response.ok) {
    console.error("Error updating note:", response.status, response.statusText);
    return;
  }

  const json = await response.json();
   console.log(json);
let newNotes =JSON.parse(JSON.stringify(notes))
   for(let index=0;index<newNotes.length;index++){
    const element = newNotes[index];
    if(element._id ===id){
      newNotes[index].title=title;
        newNotes[index].description=description;
          newNotes[index].tag=tag;
             break;
    }
 
   }
   setnotes(newNotes)
}
  return (
    <NoteContext.Provider value={{notes,setnotes,addNote,deleteNote,editNote,getNotes}}>
      {props.children}
    </NoteContext.Provider>
  );
};

export default NoteStates;