import React from "react";
import { Button, ButtonGroup } from "react-bootstrap";
const PostListItem = ({ data, onDelete }) => {
 const deletehandler = (item) => {
   if(window.confirm("Are you sure you want to delete this post?")) {
     onDelete(item.id);
   }
 } 
  const records = data.map((record, index) => (
    <tr key={record.id}>
      <td>{index + 1}</td>
      <td>{record.title}</td>
      <td>
        <ButtonGroup aria-label="Basic example">
          <Button variant="success">Edit</Button>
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
