import React, { useEffect } from "react";
import Loading from "../components/Loading";
import UsePostDetails from "../hooks/use-post-details";
import {useDispatch} from "react-redux";
import {updatePost} from "../state/postSlice";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
const EditPost = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading:dataLoading, error:dataError, currentPost:dataCurrentPost } = UsePostDetails();
  const [title, setTitle] = useState(dataCurrentPost?.title || "");
  const [body, setBody] = useState(dataCurrentPost?.body || "");
  useEffect(() => {
    setTitle(dataCurrentPost?.title || "");
    setBody(dataCurrentPost?.body || "");
  }, [dataCurrentPost]);
  const formhandler = (e) => {
    e.preventDefault();
    dispatch(updatePost({ id: dataCurrentPost.id, title, body }))
      .unwrap()
      .then(() => navigate("/"));
  };
  return (
    <div>
      <Loading loading={dataLoading} error={dataError}>
        <form onSubmit={formhandler}>
    <div className="post-form-card">
      <div className="post-form-heading">
        <span className="post-form-eyebrow">EDIT POST</span>
        <h2>Edit post</h2>
        <p>Update your post details.</p>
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
        {/* <Loading loading={inserting} error={error} > */}
        <button className="btn btn-primary post-form-submit" type="submit">
          Save changes
        </button>
        {/* </Loading> */}
      </div>
    </div>
  </form>
      </Loading>
    </div>
  );
};

export default EditPost;
