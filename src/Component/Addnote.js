import { useContext,useState } from "react";
import noteContext from "../Context/Notes/NoteContext"
import main from "../images/main.jpg";

export const Addnote=(props)=>{
 const context =useContext(noteContext);
  const {addNote} =context;
  const [note, setNote] = useState({title:"",description:"",tag:""});
  const handleclick =(e)=>{
    e.preventDefault();
     addNote(note.title,note.description,note.tag);
     setNote({title:"",description:"",tag:""})
      props.showAlert("Added Succesfully","success")
  }
  const onChange=(e)=>{
    setNote({...note,[e.target.name]:e.target.value})
  }
    return(
        <div>
             <div className="container my-3">
              <div
  className="container my-4 p-4 rounded-3 shadow-lg"
  style={{
    backgroundImage: `linear-gradient(rgba(255,255,255,0.9), rgba(255,255,255,0.9)), url(${main})`,
    backgroundSize: "cover",
    backgroundPosition: "center"
  }}
>
        <h1>Add a Note</h1>
        <form className="my-3">
          <div className="mb-3">
            <label htmlFor="title" className="form-label">
              Title
            </label>
            <input
              type="text"
              className="form-control"
              id="title"
              name="title"
              value={note.title}
              aria-describedby="emailHelp"
              onChange={onChange} minLength={3} required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="description" className="form-label">
              Description
            </label>
            <input
              type="text"
              className="form-control"
              id="description"
               name="description"
                value={note.description}
              onChange={onChange} minLength={5} required
            />
          </div>
           <div className="mb-3">
            <label htmlFor="tag" className="form-label">
              Tag
            </label>
            <input
              type="text"
              className="form-control"
              id="tag"
               name="tag"
                value={note.tag}
              onChange={onChange} minLength={3} required
            />
          </div>
      
          <button disabled={note.title.length<5 ||note.description.length<5} type="submit" className="btn btn-primary" onClick={handleclick}>
            Add Note
          </button>
        </form>
      </div>
        </div>
        </div>
    )
}
export default Addnote;