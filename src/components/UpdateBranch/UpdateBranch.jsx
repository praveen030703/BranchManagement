import React from "react";
import { useParams } from "react-router-dom";
import BranchCreateForm from "../BranchCreateForm/BranchCreateForm";

const UpdateBranch = () => {
  const { id } = useParams(); // get the branch id from the URL

  return (
    <div>
      <BranchCreateForm branchId={id} />
    </div>
  );
};

export default UpdateBranch;
