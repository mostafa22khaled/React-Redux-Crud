import {memo} from "react";
import { Table } from "react-bootstrap";
import PostListItem from "./PostListItem";
const Post = ({ data, onDelete }) => {
  return (
    <Table striped bordered hover>
      <thead>
        <tr>
          <th>#</th>
          <th style={{ width: "70%" }}>Title</th>
          <th style={{ width: "10%" }}>Actions</th>
        </tr>
      </thead>
      <tbody>
        <PostListItem data={data} onDelete={onDelete} />
      </tbody>
    </Table>
  );
};

export default memo(Post);
