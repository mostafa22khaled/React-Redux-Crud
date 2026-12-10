import React, { useState } from "react";
 import { useDispatch,useSelector } from "react-redux";
 import { insertPost } from "../state/postSlice";
 import {useNavigate} from "react-router-dom";
import Loading from "../components/Loading";
const AddPost = () => {
  const navigate = useNavigate();
  const[title, setTitle] = useState("");
const[body, setBody] = useState(""); 
const dispatch = useDispatch();
const {inserting, error} = useSelector((state) => state.posts);
const formhandler = (e) => {
  e.preventDefault();
  const id=Math.floor(Math.random() * 1000) + 1;
  dispatch(insertPost({ id, title, body })).unwrap().then(() => {
    navigate("/");
  });
}
  return <div><form onSubmit={formhandler}>
    <div className="post-form-card">
      <div className="post-form-heading">
        <span className="post-form-eyebrow">NEW POST</span>
        <h2>Create a post</h2>
        <p>Write something worth sharing.</p>
      </div>

      <div className="mb-4">
        <label className="form-label" htmlFor="title">Post title</label>
        <input
          className="form-control"
          type="text"
          id="title"
          name="title"
          placeholder="Give your post a clear title"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div className="mb-4">
        <label className="form-label" htmlFor="body">Post content</label>
        <textarea
          className="form-control post-form-body"
          id="body"
          name="body"
          placeholder="Start writing your post here..."
          rows="7"
          required
          value={body}
          onChange={(e) => setBody(e.target.value)}
        />
      </div>

      <div className="post-form-footer">
        <span className="post-form-note">Fields marked above are required.</span>
        <Loading loading={inserting} error={error} >
        <button className="btn btn-primary post-form-submit" type="submit">
          Publish post
        </button>
        </Loading>
      </div>
    </div>
  </form></div>;
};

export default AddPost;
