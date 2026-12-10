import { useEffect } from "react";
import {useDispatch,useSelector} from "react-redux";
import {fetchPost} from "../state/postSlice";
import {useParams} from "react-router-dom";

const UsePostDetails = () => {
      const dispatch = useDispatch();
      const { id } = useParams();
      const { loading, error, currentPost } = useSelector((state) => state.posts);

  useEffect(() => {
    dispatch(fetchPost(id));
  }, [dispatch, id]);   
return { loading, error, currentPost };
}
export default UsePostDetails;