import React, { useState, useEffect } from "react";
import {
  FaPlus,
  FaEdit,
  FaTrash,
  FaEye,
  FaArrowUp,
  FaTable,
} from "react-icons/fa";
import "jspdf-autotable";
import "./BranchList.css";
import axios from "axios";
import { Link } from "react-router-dom";
import BranchCardView from "../BranchCardView/BranchCardView";

import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

const BranchList = () => {
  const [data, setData] = useState([]);
  const [searchData, setSearchData] = useState("");
  const [rowsCount, setRowsCount] = useState(5);
  const [selectedBranch, setSelectedBranch] = useState(null);

  //Export to excel

  const exportToExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Branches");

    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });
    const file = new Blob([excelBuffer], { type: "application/octet-stream" });
    saveAs(file, "BranchData.xlsx");
  };

  //Data Search

  const Data = React.useMemo(() => {
    let Data = [...data];
    return Data.filter((item) =>
      Object.values(item).some((val) =>
        val?.toString().toLowerCase().includes(searchData.toLowerCase())
      )
    );
  }, [data, searchData]);

  //get data from DB
  useEffect(() => {
    axios
      .get("http://localhost:8080/api/branch")
      .then((res) => setData(res.data))
      .catch((err) => console.error("Error fetching data:", err));
  }, []);

  // Delete Branch

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this branch?")) {
      try {
        await axios.delete(`http://localhost:8080/api/branch/${id}`);
        setData((prev) => prev.filter((branch) => branch.id !== id));
      } catch (err) {
        console.error("Delete failed:", err);
      }
    }
  };

  return (
    <div className="container-fluid mt-4 card">
      <div className="  mb-3 text-center">
        <h4>BRANCH MANAGEMENT</h4>
      </div>

      <div className="d-flex gap-2 mb-3" style={{ width: "30rem" }}>
        <Link to={`/manage`}>
          <button className="btn btn-primary">
            <FaPlus className="me-2 addbranch-button" />
          </button>
        </Link>

        <input
          type="text"
          className="form-control"
          placeholder="Search"
          onChange={(e) => setSearchData(e.target.value)}
        ></input>
        <FaArrowUp className="mt-2" />
        <FaTable className="mt-2 excel" onClick={exportToExcel} role="button" />
      </div>
      <div className="table-responsive">
        <table
          className="table table-bordered table-hover text-center"
          id="branchTable"
        >
          <thead className="table-light">
            <tr>
              <th>#</th>
              <th>Branch Name</th>
              <th>Branch Code</th>
              <th>Branch Short Name</th>
              <th>Locality</th>
              <th>City</th>
              <th>State</th>
              <th>Contact Person</th>
              <th>Contact Person Phone</th>
              <th>PAN</th>
              <th>GSTIN</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {Data.length > 0 ? (
              Data.slice(0, rowsCount).map((branch, idx) => (
                <tr key={idx}>
                  <td>{branch.id}</td>
                  <td>{branch.branchName}</td>
                  <td>{branch.branchCode}</td>
                  <td>{branch.branchShortName}</td>
                  <td>{branch.locality}</td>
                  <td>{branch.city}</td>
                  <td>{branch.state}</td>
                  <td>{branch.contactPersonName}</td>
                  <td>{branch.contactPersonphone}</td>
                  <td>{branch.panNo}</td>
                  <td>{branch.gstin}</td>
                  <td>
                    <span
                      className={`badge ${
                        branch.status ? "success" : "danger "
                      }`}
                    >
                      {branch.status ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td>
                    <Link to={`/update/${branch.id}`}>
                      <button className="btn btn-sm action-btn">
                        <FaEdit />
                      </button>
                    </Link>
                    <button
                      className="btn btn-sm action-btn"
                      onClick={() => setSelectedBranch(branch)}
                    >
                      <FaEye />
                    </button>
                    <button className="btn btn-sm action-btn">
                      <FaTrash onClick={() => handleDelete(branch.id)} />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="12" className="text-center no-record">
                  No records found
                </td>
              </tr>
            )}
          </tbody>
          {Data.length > 0 ? (
            <tfoot>
              <tr>
                <td colSpan="13" className="text-center">
                  Rows per page:
                  <select
                    className="ms-2"
                    value={rowsCount}
                    onChange={(e) => {
                      setRowsCount(Number(e.target.value));
                    }}
                  >
                    {[5, 10, 15, 20, 25, 30, 50, 100].map((num) => (
                      <option key={num} value={num}>
                        {num}
                      </option>
                    ))}
                  </select>
                </td>
              </tr>
            </tfoot>
          ) : (
            ""
          )}
        </table>
      </div>
      {selectedBranch && (
        <BranchCardView
          branch={selectedBranch}
          onClose={() => setSelectedBranch(null)}
        />
      )}
    </div>
  );
};

export default BranchList;
