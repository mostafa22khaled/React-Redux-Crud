import { useFormik } from "formik";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import Loading from "../components/Loading";
import UsePostDetails from "../hooks/use-post-details";
import { updatePost } from "../state/postSlice";

const EditPost = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const {
    loading: dataLoading,
    error: dataError,
    currentPost,
  } = UsePostDetails();

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      title: currentPost?.title || "",
      body: currentPost?.body || "",
    },
    validate: (values) => {
      const errors = {};
      if (!values.title.trim()) errors.title = "Post title is required";
      if (!values.body.trim()) errors.body = "Post content is required";
      return errors;
    },
    onSubmit: async (values) => {
      await dispatch(updatePost({ id: currentPost.id, ...values })).unwrap();
      navigate("/");
    },
  });

  return (
    <div>
      <Loading loading={dataLoading} error={dataError}>
        <form onSubmit={formik.handleSubmit}>
          <div className="post-form-card">
            <div className="post-form-heading">
              <span className="post-form-eyebrow">EDIT POST</span>
              <h2>Edit post</h2>
              <p>Update your post details.</p>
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
              <button
                className="btn btn-primary post-form-submit"
                type="submit"
                disabled={formik.isSubmitting}
              >
                {formik.isSubmitting ? "Saving..." : "Save changes"}
              </button>
            </div>
          </div>
        </form>
      </Loading>
    </div>
  );
};

export default EditPost;
