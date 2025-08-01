import React from "react";
import "./BranchCreateForm.css";
import { useState, useEffect } from "react";
import axios from "axios";
import Input from "./Input.jsx";
import { Link, useNavigate } from "react-router-dom";
import initialFormData from "./IntialFormData";

const BranchCreateForm = ({ branchId }) => {
  const [formData, setFormData] = useState(initialFormData);
  const navigate = useNavigate();

  // prefill form  to update the data
  useEffect(() => {
    if (branchId) {
      axios
        .get(`http://localhost:8080/api/branch/${branchId}`)
        .then((res) => {
          setFormData(res.data);
        })
        .catch((err) => {
          console.error("Failed to fetch branch data", err);
        });
    }
  }, [branchId]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (branchId) {
      // Update branch
      axios
        .put(`http://localhost:8080/api/branch/${branchId}`, formData)
        .then(() => {
          alert("Branch updated successfully!");
          navigate("/");
        })
        .catch((err) => console.error("Update failed:", err));
    } else {
      // Create new branch
      axios
        .post("http://localhost:8080/api/branch", formData)
        .then(() => {
          alert("Branch created successfully!");
          navigate("/");
        })
        .catch((err) => console.error("Creation failed:", err));
    }
  };

  return (
    <div className="container py-4">
      <h3 className="mb-4">Manage Branch</h3>
      <form onSubmit={handleSubmit}>
        {/* 1. Branch Details */}
        <h5 className="mt-4 mb-3">1. Branch Details</h5>
        <div className="row">
          <Input
            id="branchCode"
            label="Branch Code *"
            required
            value={formData.branchCode}
            onChange={handleChange}
          />
          <Input
            id="branchName"
            label="Branch Name *"
            required
            value={formData.branchName}
            onChange={handleChange}
          />
          <Input
            id="branchShortName"
            label="Branch Short Name *"
            required
            value={formData.branchShortName}
            onChange={handleChange}
          />
          <Input
            id="doorno"
            label="Door/Flat/House No"
            value={formData.doorno}
            onChange={handleChange}
          />
          <Input
            id="street"
            label="Street"
            value={formData.street}
            onChange={handleChange}
          />
          <div className="col-md-4 form-floating mb-3">
            <select
              className="form-control"
              id="pincode"
              required
              value={formData.pincode ?? ""}
              onChange={handleChange}
              name="pincode"
            >
              <option value="">Select Pincode</option>
              <option value="600001">600001</option>
              <option value="600002">600002</option>
              <option value="600003">600003</option>
              <option value="600004">600004</option>
              <option value="600005">600005</option>
            </select>
            <label htmlFor="pincode">Pincode *</label>
          </div>
          <Input
            id="locality"
            label="Locality *"
            value={formData.locality}
            onChange={handleChange}
          />
          <div className="col-md-4 form-floating mb-3">
            <select
              className="form-select"
              id="city"
              required
              value={formData.city ?? ""}
              onChange={handleChange}
              name="city"
            >
              <option value="">Select City</option>
              <option value="CHENNAI">CHENNAI</option>
              <option value="KOCHI">KOCHI</option>
              <option value="CHENGALPATTU">CHENGALPATTU</option>
              <option value="MUMBAI">MUMBAI</option>
              <option value="KADAPPA">KADAPPA</option>
            </select>
            <label htmlFor="city">city *</label>
          </div>
          <div className="col-md-4 form-floating mb-3">
            <select
              className="form-control"
              id="state"
              required
              value={formData.state ?? ""}
              onChange={handleChange}
              name="state"
            >
              <option value="">Select State</option>
              <option value="TAMILNADU">TAMILNADU</option>
              <option value="KERALA">KERALA</option>
              <option value="KARNATAKA">KARNATAKA</option>
              <option value="ANDHRA PRADESH">ANDHRA PRADESH</option>
              <option value="MAHARASHTRA">MAHARASHTRA</option>
            </select>
            <label htmlFor="state">state *</label>
          </div>
          <Input
            id="panNo"
            label="PAN No"
            value={formData.panNo}
            onChange={handleChange}
          />
          <Input
            id="gstin"
            label="GSTIN"
            value={formData.gstin}
            onChange={handleChange}
          />
          <div className="col-md-4 form-floating mb-3">
            <select
              className="form-select"
              id="branchType"
              required
              value={formData.branchType ?? ""}
              onChange={handleChange}
              name="branchType"
            >
              <option value="">Select Branch Type</option>
              <option value="Head Quaters">Head Quaters</option>
              <option value="Corporate Office">Corporate Office</option>
              <option value="Branch">Branch</option>
            </select>
            <label htmlFor="branchType">Branch Type *</label>
          </div>
          <div className="col-md-4 form-floating mb-3">
            <select
              className="form-select"
              id="vehicleType"
              required
              value={formData.vehicleType ?? ""}
              onChange={handleChange}
              name="vehicleType"
            >
              <option value="">Select vehicle</option>
              <option value="Truck">Truck</option>
              <option value="car">car</option>
              <option value="Convoy">Convoy</option>
            </select>
            <label htmlFor="vehicleType">Vehicle Type *</label>
          </div>
        </div>

        {/* 2. Branch Contact Details */}
        <h5 className="mt-4 mb-3">2. Branch Contact Details</h5>
        <div className="row">
          <Input
            id="branchContact"
            label="Contact No"
            value={formData.branchContact}
            onChange={handleChange}
          />
          <Input
            id="branchAlternateContact"
            label="Alternate Contact No"
            value={formData.branchAlternateContact}
            onChange={handleChange}
          />
          <Input
            id="branchWhatsapp"
            label="Whatsapp Number"
            value={formData.branchWhatsapp}
            onChange={handleChange}
          />
          <Input
            id="branchEmail"
            label="Email ID"
            value={formData.branchEmail}
            onChange={handleChange}
          />
        </div>

        {/* 3. Branch Incharge Details */}
        <h5 className="mt-4 mb-3">3. Branch Incharge Details</h5>
        <div className="row">
          <Input
            id="inchargeName"
            label="Branch Incharge Name"
            value={formData.inchargeName}
            onChange={handleChange}
          />
          <Input
            id="inchargeContact"
            label="Contact No"
            value={formData.inchargeContact}
            onChange={handleChange}
          />
          <Input
            id="inchargeAlternateContact"
            label="Alternate Contact No"
            value={formData.inchargeAlternateContact}
            onChange={handleChange}
          />
          <Input
            id="inchargeWhatsapp"
            label="Whatsapp Number"
            value={formData.inchargeWhatsapp}
            onChange={handleChange}
          />
          <Input
            id="inchargeEmail"
            label="Email ID"
            value={formData.inchargeEmail}
            onChange={handleChange}
          />
        </div>

        {/* 4. Contact Person Details */}
        <h5 className="mt-4 mb-3">4. Contact Person Details</h5>
        <div className="row">
          <Input
            id="contactPersonName"
            label="Contact Person Name"
            value={formData.contactPersonName}
            onChange={handleChange}
          />
          <Input
            id="contactPersonphone"
            label="Contact No"
            value={formData.contactPersonphone}
            onChange={handleChange}
          />
          <Input
            id="contactPersonAlternatePhone"
            label="Alternate Contact No"
            value={formData.contactPersonAlternatePhone}
            onChange={handleChange}
          />
          <Input
            id="contactPersonWhatsapp"
            label="Whatsapp Number"
            value={formData.contactPersonWhatsapp}
            onChange={handleChange}
          />
          <Input
            id="contactPersonEmail"
            label="Email ID"
            value={formData.contactPersonEmail}
            onChange={handleChange}
          />
        </div>

        {/* 5. Opening Details */}
        <h5 className="mt-4 mb-3">5. Opening Details</h5>
        <div className="row">
          <Input
            id="openingBalance"
            label="Opening Balance"
            type="number"
            value={formData.openingBalance}
            onChange={handleChange}
          />
          <Input
            id="openingDate"
            label="Opening Date"
            type="date"
            value={formData.openingDate}
            onChange={handleChange}
          />
        </div>

        {/* 6. Advance Request Details */}
        <h5 className="mt-4 mb-3">6. Advance Request Details</h5>
        <div className="row">
          <Input
            id="minAmount"
            label="Minimum Amount"
            type="number"
            value={formData.minAmount}
            onChange={handleChange}
          />
          <Input
            id="maxAmount"
            label="Maximum Amount"
            type="number"
            value={formData.maxAmount}
            onChange={handleChange}
          />
          <Input
            id="monthlyMaxAmount"
            label="Monthly Maximum Amount"
            type="number"
            value={formData.monthlyMaxAmount}
            onChange={handleChange}
          />
          <Input
            id="maxUnallocatedAmount"
            label="Maximum Unallocated Amount"
            type="number"
            value={formData.maxUnallocatedAmount}
            onChange={handleChange}
          />
          <Input
            id="advanceEffectiveDate"
            label="Effective Date"
            type="date"
            value={formData.advanceEffectiveDate}
            onChange={handleChange}
          />
        </div>

        {/* 7. Bank Details */}
        <h5 className="mt-4 mb-3">7. Bank Details</h5>
        <div className="row">
          <Input
            id="accountNo"
            label="Account Number"
            value={formData.accountNo}
            onChange={handleChange}
          />
          <Input
            id="accountHolderName"
            label="Account Holder Name"
            value={formData.accountHolderName}
            onChange={handleChange}
          />
          <Input
            id="ifscCode"
            label="IFSC Code"
            value={formData.ifscCode}
            onChange={handleChange}
          />
          <Input
            id="bankName"
            label="Bank Name"
            value={formData.bankName}
            onChange={handleChange}
          />
          <Input
            id="bankBranchName"
            label="Branch Name"
            value={formData.bankBranchName}
            onChange={handleChange}
          />
        </div>

        {/* Status toggle and buttons */}
        <div className="d-flex align-items-center justify-content-between mt-4">
          <div className="form-check form-switch">
            <input
              className="form-check-input"
              type="checkbox"
              id="statusSwitch"
              checked={formData.status}
              onChange={handleChange}
              name="status"
            />
            <label className="form-check-label" htmlFor="statusSwitch">
              Status
            </label>
          </div>

          <div>
            <Link to={`/`}>
              <button type="button" className="btn discard me-2">
                Discard
              </button>
            </Link>

            <a href="/">
              <button type="submit" className="btn submit">
                Submit
              </button>
            </a>
          </div>
        </div>
      </form>
    </div>
  );
};

export default BranchCreateForm;
