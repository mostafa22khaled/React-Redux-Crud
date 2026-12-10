import React, { useCallback, useEffect } from "react";
import Post from "../components/Post";
import { useDispatch, useSelector } from "react-redux";
import { fetchPosts,deletePost } from "../state/postSlice";
import Loading from "../components/Loading";

const Index = () => {
  const dispatch = useDispatch();
  const { records, loading, error } = useSelector((state) => state.posts);

  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);
  
  const handleDeletePost = useCallback((id) => {
    dispatch(deletePost(id));
  }, [dispatch]);

  return (
    <Loading loading={loading} error={error}>
      <Post data={records} onDelete={handleDeletePost} />
    </Loading>
  );
};

export default Index;
