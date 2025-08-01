import React from "react";
import "./BranchCardView.css";
const BranchCardView = ({ branch, onClose }) => {
  if (!branch) return null;

  return (
    <div className="branch-view-card p-4 my-4 shadow">
      <h5 className="mb-4 text-center">Branch View</h5>
      <div className="row container">
        <p className="mb-4">
          <strong>1.Branch Details</strong>
        </p>
        <div className="col-md-6 container2">
          <p>
            <strong>Branch Name:</strong> {branch.branchName}
          </p>

          <p>
            <strong>Short Name:</strong> {branch.branchShortName}
          </p>

          <p>
            <strong>Street:</strong> {branch.street}
          </p>

          <p>
            <strong>City:</strong> {branch.city}
          </p>

          <p>
            <strong>Pincode:</strong> {branch.pincode}
          </p>
          <p>
            <strong>GSTIN:</strong> {branch.gstin}
          </p>
        </div>
        <div className="col-md-6 container2">
          <p>
            <strong>Branch Code:</strong> {branch.branchCode}
          </p>
          <p>
            <strong>Door No:</strong> {branch.doorno}
          </p>
          <p>
            <strong>Locality:</strong> {branch.locality}
          </p>
          <p>
            <strong>State:</strong> {branch.state}
          </p>
          <p>
            <strong>PAN No:</strong> {branch.panNo}
          </p>
          <p>
            <strong>Branch Type:</strong> {branch.branchType}
          </p>
        </div>
        <hr></hr>
      </div>
      <div className="row container">
        <p className="mb-4">
          <strong>2.Branch Contact Details</strong>
        </p>
        <div className="col-md-6 container2">
          <p>
            <strong>Contact No:</strong> {branch.branchContact}
          </p>

          <p>
            <strong>Whatsapp No:</strong> {branch.branchWhatsapp}
          </p>
        </div>
        <div className="col-md-6 container2">
          <p>
            <strong>Alternate No:</strong> {branch.branchAlternateContact}
          </p>
          <p>
            <strong>Email id:</strong> {branch.branchEmail}
          </p>
        </div>
        <hr></hr>
      </div>
      <div className="row container">
        <p className="mb-4">
          <strong>3.Branch Incharge Details</strong>
        </p>
        <div className="col-md-6 container2">
          <p>
            <strong>Incharge Name:</strong> {branch.inchargeName}
          </p>

          <p>
            <strong>Alternate No:</strong> {branch.inchargeAlternateContact}
          </p>
          <p>
            <strong>Email id:</strong> {branch.inchargeEmail}
          </p>
        </div>
        <div className="col-md-6 container2">
          <p>
            <strong>Contact No:</strong> {branch.inchargeContact}
          </p>
          <p>
            <strong>Whatsapp No:</strong> {branch.inchargeWhatsapp}
          </p>
        </div>
        <hr></hr>
      </div>

      <div className="row container">
        <p className="mb-4">
          <strong>4.Contact person Details</strong>
        </p>
        <div className="col-md-6 container2">
          <p>
            <strong>Contact person Name:</strong> {branch.contactPersonName}
          </p>

          <p>
            <strong>Alternate No:</strong> {branch.contactPersonAlternatePhone}
          </p>
          <p>
            <strong>Email id:</strong> {branch.contactPersonEmail}
          </p>
        </div>
        <div className="col-md-6 container2">
          <p>
            <strong>Contact No:</strong> {branch.contactPersonphone}
          </p>
          <p>
            <strong>Whatsapp No:</strong> {branch.contactPersonWhatsapp}
          </p>
        </div>
        <hr></hr>
      </div>
      <div className="row container">
        <p className="mb-4">
          <strong>5.Opening Details</strong>
        </p>
        <div className="col-md-6 container2">
          <p>
            <strong>Date:</strong> {branch.openingDate}
          </p>
        </div>
        <div className="col-md-6 container2">
          <p>
            <strong>Amount:</strong> {branch.openingBalance}
          </p>
        </div>
        <hr></hr>
      </div>
      <div className="row container">
        <p className="mb-4">
          <strong>6.Advance Request Details</strong>
        </p>
        <div className="col-md-6 container2">
          <p>
            <strong>Minimum Amount:</strong> {branch.minAmount}
          </p>
          <p>
            <strong>Monthly Maximum Amount:</strong> {branch.monthlyMaxAmount}
          </p>
          <p>
            <strong>Effective Date:</strong> {branch.advanceEffectiveDate}
          </p>
        </div>
        <div className="col-md-6 container2">
          <p>
            <strong>Maximum Amount:</strong> {branch.maxAmount}
          </p>
          <p>
            <strong>Maximum UnAllocated Amount:</strong>{" "}
            {branch.maxUnallocatedAmount}
          </p>
        </div>
        <hr></hr>
      </div>
      <div className="row container">
        <p className="mb-4">
          <strong>7.Bank Accounts</strong>
        </p>
        <div className="col-md-2 container3">
          <p>
            <strong>ACCOUNT NO</strong>
          </p>
          <hr></hr>
          <p>{branch.accountNo}</p>
        </div>
        <div className="col-md-3 container3">
          <p>
            <strong>ACCOUNT HOLDER NAME</strong>
          </p>
          <hr></hr>
          <p>{branch.accountHolderName}</p>
        </div>
        <div className="col-md-2 container3">
          <p>
            <strong>IFSC CODE</strong>
          </p>
          <hr></hr>
          <p>{branch.ifscCode}</p>
        </div>
        <div className="col-md-2 container3">
          <p>
            <strong>BANK NAME</strong>
          </p>
          <hr></hr>
          <p>{branch.bankName}</p>
        </div>
        <div className="col-md-3 container3">
          <p>
            <strong>BRANCH NAME</strong>
          </p>
          <hr></hr>
          <p>{branch.bankBranchName}</p>
        </div>
      </div>

      <div className="text-end">
        <button className="btn btn-secondary" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
};

export default BranchCardView;
