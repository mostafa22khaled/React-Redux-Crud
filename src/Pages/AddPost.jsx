import { useFormik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import Loading from "../components/Loading";
import { insertPost } from "../state/postSlice";

const AddPost = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { inserting, error } = useSelector((state) => state.posts);
  const formik = useFormik({
    initialValues: { title: "", body: "" },
    validate: (values) => {
      const errors = {};
      if (!values.title.trim()) errors.title = "Post title is required";
      if (!values.body.trim()) errors.body = "Post content is required";
      return errors;
    },
    onSubmit: async (values) => {
      const id = Math.floor(Math.random() * 1000) + 1;
      await dispatch(insertPost({ id, ...values })).unwrap();
      navigate("/");
    },
  });

  return (
    <div>
      <form onSubmit={formik.handleSubmit}>
        <div className="post-form-card">
          <div className="post-form-heading">
            <span className="post-form-eyebrow">NEW POST</span>
            <h2>Create a post</h2>
            <p>Write something worth sharing.</p>
          </div>

          <div className="mb-4">
            <label className="form-label" htmlFor="title">Post title</label>
            <input
              className={`form-control${formik.touched.title && formik.errors.title ? " is-invalid" : ""}`}
              type="text"
              id="title"
              name="title"
              placeholder="Give your post a clear title"
              value={formik.values.title}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {formik.touched.title && formik.errors.title && (
              <div className="invalid-feedback d-block">{formik.errors.title}</div>
            )}
          </div>

          <div className="mb-4">
            <label className="form-label" htmlFor="body">Post content</label>
            <textarea
              className={`form-control post-form-body${formik.touched.body && formik.errors.body ? " is-invalid" : ""}`}
              id="body"
              name="body"
              placeholder="Start writing your post here..."
              rows="7"
              value={formik.values.body}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {formik.touched.body && formik.errors.body && (
              <div className="invalid-feedback d-block">{formik.errors.body}</div>
            )}
          </div>

          <div className="post-form-footer">
            <span className="post-form-note">Fields marked above are required.</span>
            <Loading loading={formik.isSubmitting || inserting} error={error}>
              <button className="btn btn-primary post-form-submit" type="submit">
                Publish post
              </button>
            </Loading>
          </div>
        </div>
      </form>
    </div>
  );
};

export default AddPost;
