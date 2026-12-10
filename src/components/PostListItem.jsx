import React from "react";
import { Button, ButtonGroup } from "react-bootstrap";
import {Link,useNavigate} from "react-router-dom";
const PostListItem = ({ data, onDelete }) => {
  const navigate = useNavigate();
 const deletehandler = (item) => {
   if(window.confirm("Are you sure you want to delete this post?")) {
     onDelete(item.id);
   }
 } 
  const records = data.map((record, index) => (
    <tr key={record.id}>
      <td>{index + 1}</td>
      <td><Link to={`/post/${record.id}`}>{record.title}</Link></td>
      <td>
        <ButtonGroup aria-label="Basic example">
          <Button variant="success" onClick={() => navigate(`/post/${record.id}/edit`)}>
            Edit
          </Button>
          <Button variant="danger" onClick={() => deletehandler(record)}>
            Delete
          </Button>
        </ButtonGroup>
      </td>
    </tr>
  ));
  return <>{records}</>;
};

export default PostListItem;
