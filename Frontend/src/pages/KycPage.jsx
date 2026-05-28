import { useEffect, useMemo, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { BadgeCheck } from "lucide-react";
import KycStepper from "../components/KycStepper.jsx";
import { marketplaceApi } from "../lib/api.js";
import { useAuthStore } from "../store/useAuthStore.js";

const emptyKycForm = {
  fullName: "",
  phone: "",
  address: "",
  city: "",
  state: "",
  pincode: "",
  shopName: "",
  category: "",
  experience: "",
  story: "",
  accountName: "",
  bankName: "",
  accountNumber: "",
  ifsc: ""
};

function normalizeKycDetails(details = {}) {
  return {
    fullName: details.fullName || details.userId?.name || "",
    phone: details.phone || details.userId?.phone || "",
    address: details.address || details.userId?.address?.street || "",
    city: details.city || details.userId?.address?.city || "",
    state: details.state || details.userId?.address?.state || "",
    pincode: details.pincode || details.userId?.address?.pincode || "",
    shopName: details.shopName || "",
    category: details.category || "",
    experience: details.experience || "",
    story: details.story || details.bio || "",
    accountName: details.bankDetails?.accountName || details.accountName || "",
    bankName: details.bankDetails?.bankName || details.bankName || "",
    accountNumber: details.bankDetails?.accountNumber || details.accountNumber || "",
    ifsc: details.bankDetails?.ifsc || details.ifsc || "",
    kycStatus: details.kycStatus || "pending"
  };
}

export default function KycPage() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(emptyKycForm);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const user = useAuthStore((state) => state.user);
  const updateUser = useAuthStore((state) => state.updateUser);
  const navigate = useNavigate();
  const savedKycDetails = useMemo(() => normalizeKycDetails(user?.kycDetails || {}), [user?.kycDetails]);
  const hasCompletedKyc = user?.role === "artisan" && ["pending", "approved"].includes(user?.kycStatus) && Boolean(user?.kycDetails);

  useEffect(() => {
    if (user?.role !== "artisan") return;

    async function loadKycProfile() {
      setLoading(true);
      try {
        const data = await marketplaceApi.kycProfile();
        const details = normalizeKycDetails(data.artisan);
        updateUser({ kycStatus: details.kycStatus, kycDetails: details });
      } catch {
        if (user?.kycDetails) {
          setForm((current) => ({ ...current, ...savedKycDetails }));
        }
      } finally {
        setLoading(false);
      }
    }

    loadKycProfile();
  }, []);

  if (user?.role !== "artisan") {
    return <Navigate to="/dashboard" replace />;
  }

  function update(key, value) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  const requiredByStep = [
    ["fullName", "phone", "city", "state", "pincode"],
    ["shopName", "category", "experience", "story"],
    ["aadharImage"],
    ["accountName", "bankName", "accountNumber", "ifsc"],
    []
  ];

  function canContinue() {
    return requiredByStep[step].every((field) => Boolean(form[field]));
  }

  async function submit() {
    const body = new FormData();
    ["fullName", "phone", "address", "city", "state", "pincode", "category", "experience", "story", "accountName", "bankName", "accountNumber", "ifsc"].forEach((key) => body.append(key, form[key] || ""));
    body.append("shopName", form.shopName || `${form.fullName || "Artisan"} Studio`);
    body.append("bio", form.story || "");
    body.append("location", [form.city, form.state].filter(Boolean).join(", "));
    if (form.aadharImage) body.append("aadharImage", form.aadharImage);
    if (form.panImage) body.append("panImage", form.panImage);

    try {
      const data = await marketplaceApi.submitKyc(body);
      const details = normalizeKycDetails(data.artisan);
      updateUser({ kycStatus: details.kycStatus, kycDetails: details });
      setMessage("KYC Under Verification");
    } catch {
      const details = normalizeKycDetails({ ...form, shopName: form.shopName || `${form.fullName || "Artisan"} Studio`, bio: form.story, kycStatus: "pending" });
      updateUser({ kycStatus: "pending", kycDetails: details });
      setMessage("KYC Under Verification");
    }
    setTimeout(() => navigate("/dashboard"), 900);
  }

  if (hasCompletedKyc) {
    const approved = user?.kycStatus === "approved";

    return (
      <section className="section">
        <div className="section-heading text-left">
          <span className="eyebrow">KYC Details</span>
          <h1>Your artisan verification profile</h1>
          <p>Your submitted KYC information is saved here, so you do not need to fill the empty form again.</p>
        </div>

        <div className="dashboard-panel mt-8">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h2>{savedKycDetails.shopName || `${user?.name || "Artisan"} Studio`}</h2>
            <span className={`status-pill ${approved ? "status-approved" : "status-pending"}`}>
              <BadgeCheck size={15} /> {approved ? "KYC Verified" : "KYC Under Verification"}
            </span>
          </div>
          {loading && <p className="mb-4 text-sm text-smoke">Refreshing KYC details...</p>}
          <div className="grid gap-4 md:grid-cols-2">
            <p><strong>Full Name:</strong> {savedKycDetails.fullName || user?.name}</p>
            <p><strong>Phone:</strong> {savedKycDetails.phone || "Not provided"}</p>
            <p><strong>Address:</strong> {[savedKycDetails.address, savedKycDetails.city, savedKycDetails.state, savedKycDetails.pincode].filter(Boolean).join(", ") || "Not provided"}</p>
            <p><strong>Craft Category:</strong> {savedKycDetails.category || "Not provided"}</p>
            <p><strong>Experience:</strong> {savedKycDetails.experience || "Not provided"}</p>
            <p><strong>Bank:</strong> {savedKycDetails.bankName || "Not provided"}</p>
            <p><strong>Account Holder:</strong> {savedKycDetails.accountName || "Not provided"}</p>
            <p><strong>IFSC:</strong> {savedKycDetails.ifsc || "Not provided"}</p>
          </div>
          <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <h3 className="font-semibold">Craft Story</h3>
            <p className="mt-2 text-sm leading-6 text-smoke">{savedKycDetails.story || "No story provided."}</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="section-heading text-left">
        <span className="eyebrow">KYC Onboarding</span>
        <h1>Become a verified artisan</h1>
        <p>Complete identity, documents, craft background, and final review in a guided multi-step flow.</p>
      </div>
      <KycStepper step={step} />
      <div className="mt-8 rounded-3xl border border-white/10 bg-panel p-6 shadow-soft">
        {step === 0 && (
          <div className="form-grid">
            {["fullName", "phone", "address", "city", "state", "pincode"].map((field) => (
              <label key={field}>
                {field.replace(/([A-Z])/g, " $1")} {requiredByStep[0].includes(field) ? "*" : "(optional)"}
                <input required={requiredByStep[0].includes(field)} value={form[field] || ""} onChange={(event) => update(field, event.target.value)} />
              </label>
            ))}
          </div>
        )}
        {step === 1 && (
          <div className="form-grid">
            <label>Shop Name *<input required value={form.shopName} onChange={(event) => update("shopName", event.target.value)} placeholder="Lakshmi Mithila Studio" /></label>
            <label>Artisan Category *<input required value={form.category} onChange={(event) => update("category", event.target.value)} placeholder="Madhubani, Warli, Kalamkari" /></label>
            <label>Experience *<input required value={form.experience} onChange={(event) => update("experience", event.target.value)} placeholder="8 years" /></label>
            <label className="md:col-span-2">Story Behind Craft *<textarea required value={form.story} onChange={(event) => update("story", event.target.value)} /></label>
          </div>
        )}
        {step === 2 && (
          <div className="form-grid">
            <label>Aadhaar Upload *<input required type="file" onChange={(event) => update("aadharImage", event.target.files[0])} /></label>
            <label>PAN Upload (optional)<input type="file" onChange={(event) => update("panImage", event.target.files[0])} /></label>
            <label>Selfie Upload (optional)<input type="file" onChange={(event) => update("selfie", event.target.files[0])} /></label>
            <label>Portfolio Images (optional)<input type="file" multiple onChange={(event) => update("portfolio", event.target.files)} /></label>
          </div>
        )}
        {step === 3 && (
          <div className="form-grid">
            <label>Account Holder Name *<input required value={form.accountName} onChange={(event) => update("accountName", event.target.value)} /></label>
            <label>Bank Name *<input required value={form.bankName} onChange={(event) => update("bankName", event.target.value)} /></label>
            <label>Account Number *<input required value={form.accountNumber} onChange={(event) => update("accountNumber", event.target.value)} /></label>
            <label>IFSC Code *<input required value={form.ifsc} onChange={(event) => update("ifsc", event.target.value)} /></label>
          </div>
        )}
        {step === 4 && (
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5">
            <h2 className="mb-3 text-xl font-semibold">Review & Submit</h2>
            <p className="text-sm leading-6 text-smoke">Name: {form.fullName || "Not provided"}<br />Shop: {form.shopName || "Not provided"}<br />Location: {[form.city, form.state].filter(Boolean).join(", ") || "Not provided"}<br />Category: {form.category || "Not provided"}<br />Bank: {form.bankName || "Not provided"}</p>
            {message && <p className="mt-4 text-gold">{message}</p>}
          </div>
        )}
        <div className="mt-6 flex justify-between">
          <button className="secondary-button" disabled={step === 0} onClick={() => setStep((value) => Math.max(0, value - 1))}>Back</button>
          {step < 4 ? (
            <button className="primary-button" disabled={!canContinue()} onClick={() => setStep((value) => value + 1)}>Continue</button>
          ) : (
            <button className="primary-button" onClick={submit}>Submit KYC</button>
          )}
        </div>
      </div>
    </section>
  );
}
