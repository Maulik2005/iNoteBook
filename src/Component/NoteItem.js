import noteContext from "../Context/Notes/NoteContext";
import { useContext } from "react";
import bg from "../images/about-bg.jpg";

export const NoteItem = (props) => {
  const context = useContext(noteContext);
  const { deleteNote } = context;
  const { note, updateNote } = props;

  return (
    <div className="col-lg-3 col-md-4 col-sm-6">
      <div
        className="card my-3 text-white"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${bg})`,
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      >
        <div className="card-body">
          
          <div className="d-flex justify-content-between align-items-center">
            <h5 className="card-title">{note.title}</h5>

            <div>
              <i
                className="fa-solid fa-anchor-circle-xmark mx-2"
                onClick={() => {
                  deleteNote(note._id);
                  props.showAlert("Deleted Successfully", "success");
                }}
              ></i>

              <i
                className="fa-solid fa-pen-to-square mx-2"
                onClick={() => {
                  updateNote(note);
                }}
              ></i>
            </div>
          </div>

          <p className="card-text mt-2">{note.description}</p>

        </div>
      </div>
    </div>
  );
};

export default NoteItem;