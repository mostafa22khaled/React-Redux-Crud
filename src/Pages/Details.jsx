import Loading from "../components/Loading";
import UsePostDetails from "../hooks/use-post-details";

const Details = () => {

const {loading, error, records} = UsePostDetails();

  return <div>
    <div className="post-form-card">
      <div className="post-form-heading">
       <Loading loading={loading} error={error}>
        <span className="post-form-eyebrow">POST DETAILS</span>

        <h2>{records?.title}</h2>
        <p>{records?.body}</p>
        </Loading>
      </div>
    </div>
  </div>;
};

export default Details;
